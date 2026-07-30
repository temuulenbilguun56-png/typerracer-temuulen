import React, { useState, useEffect, useRef } from 'react';
import {
  collection,
  doc,
  addDoc,
  getDocs,
  query,
  where,
  onSnapshot,
  updateDoc,
  serverTimestamp
} from 'firebase/firestore';
import confetti from 'canvas-confetti';
import { Users, Play, Copy, Check, ArrowLeft, RefreshCw, Trophy, Zap, AlertTriangle, ShieldCheck } from 'lucide-react';
import { db } from '../lib/firebase';
import { MultiplayerRoom, VehicleType, PlayerProgress } from '../types';
import { getRandomQuote } from '../data/quotes';
import { TrackVisualizer } from './TrackVisualizer';
import { VehicleSelector } from './VehicleSelector';

interface TyperacerMultiplayerProps {
  onBackToSingleplayer?: () => void;
  onViewLeaderboard?: () => void;
}

export const TyperacerMultiplayer: React.FC<TyperacerMultiplayerProps> = ({
  onBackToSingleplayer,
  onViewLeaderboard
}) => {
  // Generate random playerId for this session
  const [myPlayerId] = useState(() => {
    return 'p_' + Math.random().toString(36).substring(2, 9);
  });

  const [playerName, setPlayerName] = useState(() => {
    return localStorage.getItem('typeracer_player_name') || 'Temuulen';
  });

  const [vehicle, setVehicle] = useState<VehicleType>('car');
  const [createLength, setCreateLength] = useState<'all' | 'short' | 'medium' | 'long' | 'xlong'>('all');
  const [joinCodeInput, setJoinCodeInput] = useState('');
  const [currentRoom, setCurrentRoom] = useState<MultiplayerRoom | null>(null);
  const [roomId, setRoomId] = useState<string | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [isJoining, setIsJoining] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [copied, setCopied] = useState(false);

  // Typing State
  const [userInput, setUserInput] = useState('');
  const [startTime, setStartTime] = useState<number | null>(null);
  const [endTime, setEndTime] = useState<number | null>(null);
  const [errorCount, setErrorCount] = useState(0);
  const [typedCharsCount, setTypedCharsCount] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const [countdown, setCountdown] = useState<number | null>(null);

  const inputRef = useRef<HTMLInputElement>(null);

  // Sync with localStorage
  useEffect(() => {
    if (playerName) {
      localStorage.setItem('typeracer_player_name', playerName);
    }
  }, [playerName]);

  // Firestore real-time listener for current room
  useEffect(() => {
    if (!roomId) return;

    const unsub = onSnapshot(
      doc(db, 'typeracer_rooms', roomId),
      (docSnap) => {
        if (docSnap.exists()) {
          const roomData = docSnap.data() as MultiplayerRoom;
          roomData.id = docSnap.id;
          setCurrentRoom(roomData);

          // Handle sync countdown if room status is 'countdown'
          if (roomData.status === 'countdown' && roomData.countdownStart) {
            const now = Date.now();
            const elapsedSeconds = Math.floor((now - roomData.countdownStart) / 1000);
            const remaining = Math.max(0, 3 - elapsedSeconds);
            setCountdown(remaining);

            if (remaining === 0 && roomData.players[myPlayerId]?.isHost) {
              // Host updates room status to 'racing'
              updateDoc(doc(db, 'typeracer_rooms', roomId), {
                status: 'racing'
              }).catch(console.error);
            }
          } else if (roomData.status === 'racing') {
            setCountdown(0);
            if (!startTime) {
              setStartTime(Date.now());
            }
          }
        } else {
          setErrorMsg('Өрөө олдсонгүй эсвэл хаагдсан байна.');
          setCurrentRoom(null);
          setRoomId(null);
        }
      },
      (err) => {
        console.error('Room listener error:', err);
      }
    );

    return () => unsub();
  }, [roomId, myPlayerId, startTime]);

  // Focus input when race starts
  useEffect(() => {
    if (currentRoom?.status === 'racing' && inputRef.current) {
      inputRef.current.focus();
    }
  }, [currentRoom?.status]);

  // Countdown timer local effect
  useEffect(() => {
    if (countdown !== null && countdown > 0) {
      const timer = setTimeout(() => {
        setCountdown((prev) => (prev !== null && prev > 0 ? prev - 1 : 0));
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [countdown]);

  // Create Room
  const handleCreateRoom = async () => {
    setIsCreating(true);
    setErrorMsg('');

    const randomCode = Math.random().toString(36).substring(2, 8).toUpperCase();
    const selectedQuote = getRandomQuote(createLength);

    const initialPlayer: PlayerProgress = {
      id: myPlayerId,
      name: playerName.trim() || 'Host',
      vehicle,
      progress: 0,
      wpm: 0,
      errors: 0,
      accuracy: 100,
      isHost: true,
      isReady: true,
      finished: false
    };

    try {
      const docRef = await addDoc(collection(db, 'typeracer_rooms'), {
        code: randomCode,
        hostId: myPlayerId,
        hostName: playerName.trim() || 'Host',
        status: 'waiting',
        quote: selectedQuote.text,
        quoteTitle: selectedQuote.author,
        createdAt: serverTimestamp(),
        players: {
          [myPlayerId]: initialPlayer
        }
      });

      setRoomId(docRef.id);
    } catch (err: any) {
      console.error('Create room error:', err);
      setErrorMsg('Өрөө үүсгэхэд алдаа гарлаа.');
    } finally {
      setIsCreating(false);
    }
  };

  // Join Room
  const handleJoinRoom = async () => {
    const cleanCode = joinCodeInput.trim().toUpperCase();
    if (!cleanCode) {
      setErrorMsg('Өрөөний кодыг оруулна уу.');
      return;
    }

    setIsJoining(true);
    setErrorMsg('');

    try {
      const q = query(collection(db, 'typeracer_rooms'), where('code', '==', cleanCode));
      const querySnap = await getDocs(q);

      if (querySnap.empty) {
        setErrorMsg('Ийм кодтой өрөө олдсонгүй.');
        setIsJoining(false);
        return;
      }

      const roomDoc = querySnap.docs[0];
      const roomData = roomDoc.data() as MultiplayerRoom;

      if (roomData.status !== 'waiting') {
        setErrorMsg('Уг өрөөний уралдаан хэдийн эхэлсэн эсвэл дууссан байна.');
        setIsJoining(false);
        return;
      }

      // Add self to players map
      const myPlayerData: PlayerProgress = {
        id: myPlayerId,
        name: playerName.trim() || 'Guest Player',
        vehicle,
        progress: 0,
        wpm: 0,
        errors: 0,
        accuracy: 100,
        isHost: false,
        isReady: true,
        finished: false
      };

      await updateDoc(doc(db, 'typeracer_rooms', roomDoc.id), {
        [`players.${myPlayerId}`]: myPlayerData
      });

      setRoomId(roomDoc.id);
    } catch (err: any) {
      console.error('Join room error:', err);
      setErrorMsg('Өрөөнд ороход алдаа гарлаа.');
    } finally {
      setIsJoining(false);
    }
  };

  // Start Race (Host only)
  const handleStartRace = async () => {
    if (!roomId || !currentRoom) return;

    try {
      await updateDoc(doc(db, 'typeracer_rooms', roomId), {
        status: 'countdown',
        countdownStart: Date.now()
      });
    } catch (err) {
      console.error('Start race error:', err);
    }
  };

  // Copy Room Code
  const handleCopyCode = () => {
    if (currentRoom?.code) {
      navigator.clipboard.writeText(currentRoom.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  // Typing Input Handling
  const handleInputChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!currentRoom || currentRoom.status !== 'racing' || isFinished) return;

    const value = e.target.value;
    const now = Date.now();

    if (!startTime) {
      setStartTime(now);
    }

    // Errors
    if (value.length > userInput.length) {
      const charIndex = value.length - 1;
      setTypedCharsCount((prev) => prev + 1);
      if (value[charIndex] !== currentRoom.quote[charIndex]) {
        setErrorCount((prev) => prev + 1);
      }
    }

    setUserInput(value);

    // Calculate metrics
    const elapsedMs = now - (startTime || now);
    const elapsedMinutes = elapsedMs / 1000 / 60;
    const wordsTyped = value.length / 5;
    const currentWpm = elapsedMinutes > 0 ? Math.round(wordsTyped / elapsedMinutes) : 0;
    const currentProgress = Math.min(100, Math.round((value.length / currentRoom.quote.length) * 100));

    const checkFinished = value === currentRoom.quote;

    if (checkFinished && !isFinished) {
      setEndTime(now);
      setIsFinished(true);

      // Trigger Confetti
      try {
        confetti({ particleCount: 120, spread: 80, origin: { y: 0.6 } });
      } catch (err) {}
    }

    // Determine place if finished
    let myPlace = undefined;
    if (checkFinished) {
      const existingFinishedCount = (Object.values(currentRoom.players) as PlayerProgress[]).filter((p) => p.finished).length;
      myPlace = existingFinishedCount + 1;
    }

    // Real-time sync update to Firestore
    if (roomId) {
      const correctChars = Math.max(0, typedCharsCount - errorCount);
      const accuracy = typedCharsCount > 0 ? Math.round((correctChars / typedCharsCount) * 100) : 100;

      updateDoc(doc(db, 'typeracer_rooms', roomId), {
        [`players.${myPlayerId}.progress`]: currentProgress,
        [`players.${myPlayerId}.wpm`]: currentWpm,
        [`players.${myPlayerId}.errors`]: errorCount,
        [`players.${myPlayerId}.accuracy`]: accuracy,
        [`players.${myPlayerId}.finished`]: checkFinished,
        ...(checkFinished ? { [`players.${myPlayerId}.place`]: myPlace } : {})
      }).catch(console.error);
    }
  };

  // Render Quote
  const renderTextWithFeedback = () => {
    if (!currentRoom) return null;
    return currentRoom.quote.split('').map((char, index) => {
      let colorClass = 'text-slate-400';
      let bgClass = '';
      let isCurrent = index === userInput.length;
      const isSpace = char === ' ';

      if (index < userInput.length) {
        if (userInput[index] === char) {
          colorClass = 'text-emerald-400 font-bold';
        } else {
          colorClass = 'text-red-400 font-bold underline decoration-red-500';
          bgClass = 'bg-red-500/20 rounded px-0.5';
        }
      }

      return (
        <span
          key={index}
          className={`text-lg sm:text-xl font-mono transition-all inline-block ${
            isSpace ? 'min-w-[0.55em] text-center' : ''
          } ${colorClass} ${bgClass} ${
            isCurrent ? 'border-b-2 border-emerald-400 bg-emerald-400/20 text-slate-100 animate-pulse' : ''
          }`}
        >
          {isSpace ? '\u00A0' : char}
        </span>
      );
    });
  };

  // If not currently in a room lobby/race, show Join/Create UI
  if (!currentRoom) {
    return (
      <div className="max-w-3xl mx-auto space-y-6">
        {/* Header */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-2xl backdrop-blur-md flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h2 className="text-2xl font-black text-slate-100 flex items-center gap-2">
              <Users className="w-6 h-6 text-indigo-400" />
              <span>⚔️ Real-Time Multiplayer Typeracer</span>
            </h2>
            <p className="text-xs text-slate-400 mt-1 font-mono">
              Найзуудтайгаа эсвэл бусадтай 1v1 ба олуулаа шууд өрсөлдөөрэй!
            </p>
          </div>

          <div className="flex items-center gap-2">
            {onBackToSingleplayer && (
              <button
                onClick={onBackToSingleplayer}
                className="bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold text-xs sm:text-sm px-3.5 py-2 rounded-xl transition-all flex items-center gap-1.5"
              >
                <ArrowLeft className="w-4 h-4 text-emerald-400" />
                <span>Ганцаарчилсан</span>
              </button>
            )}
          </div>
        </div>

        {/* Player Info & Vehicle Setup */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-2xl space-y-4 backdrop-blur-md">
          <h3 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider">ТОГЛОГЧИЙН ТОХИРГОО</h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-mono font-semibold text-slate-400 mb-1">Тоглогчийн нэр:</label>
              <input
                type="text"
                value={playerName}
                onChange={(e) => setPlayerName(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 text-slate-200 text-sm font-mono rounded-xl px-3.5 py-2.5 focus:outline-none focus:border-indigo-500"
                placeholder="Таны нэр..."
              />
            </div>
            <div>
              <VehicleSelector selectedVehicle={vehicle} onSelect={setVehicle} />
            </div>
          </div>
        </div>

        {/* Join or Create Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Create Room Card */}
          <div className="bg-slate-900/90 border border-indigo-500/30 rounded-2xl p-6 shadow-2xl space-y-4 flex flex-col justify-between backdrop-blur-md">
            <div>
              <div className="p-3 bg-indigo-500/10 border border-indigo-500/30 rounded-2xl w-fit text-indigo-400 mb-3 shadow-[0_0_12px_rgba(99,102,241,0.2)]">
                <Play className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-extrabold text-slate-100">Шинэ Өрөө Үүсгэх</h3>
              <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                Шинэ өрөө үүсгэж 6 оронтой код аван найзуудаа урин тэмцээн эхлүүлээрэй.
              </p>

              {/* Length selection */}
              <div className="mt-4 pt-3 border-t border-slate-800 space-y-1.5">
                <label className="block text-[11px] font-mono font-bold text-slate-300">
                  ӨГҮҮЛБЭРИЙН УРТ ХЭМЖЭЭ:
                </label>
                <div className="grid grid-cols-2 gap-1.5">
                  {[
                    { key: 'all', label: 'Холимог' },
                    { key: 'short', label: 'Богино (~80)' },
                    { key: 'medium', label: 'Дунд (~180)' },
                    { key: 'long', label: 'Урт (~350)' },
                    { key: 'xlong', label: '🔥 Маш урт (~500+)' }
                  ].map((item) => (
                    <button
                      key={item.key}
                      type="button"
                      onClick={() => setCreateLength(item.key as any)}
                      className={`px-2.5 py-1.5 rounded-lg text-xs font-mono font-bold transition-all text-left ${
                        createLength === item.key
                          ? 'bg-indigo-600 text-white border border-indigo-400 shadow-[0_0_10px_rgba(99,102,241,0.3)]'
                          : 'bg-slate-950 text-slate-400 border border-slate-800 hover:text-slate-200'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <button
              onClick={handleCreateRoom}
              disabled={isCreating}
              className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-extrabold py-3 rounded-xl shadow-[0_0_20px_rgba(99,102,241,0.3)] transition-all flex items-center justify-center gap-2 mt-4"
            >
              {isCreating ? <RefreshCw className="w-5 h-5 animate-spin" /> : <Play className="w-5 h-5" />}
              <span>Өрөө Үүсгэх</span>
            </button>
          </div>

          {/* Join Room Card */}
          <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-2xl space-y-4 flex flex-col justify-between backdrop-blur-md">
            <div>
              <div className="p-3 bg-amber-500/10 border border-amber-500/30 rounded-2xl w-fit text-amber-400 mb-3 shadow-[0_0_12px_rgba(245,158,11,0.2)]">
                <Users className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-extrabold text-slate-100">Өрөөнд Нэгдэх</h3>
              <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                Найзынхаа өгсөн 6 оронтой өрөөний кодоор шууд тэмцээнд нэгдээрэй.
              </p>

              <input
                type="text"
                value={joinCodeInput}
                onChange={(e) => setJoinCodeInput(e.target.value.toUpperCase())}
                placeholder="Өрөөний код (ж.нь: A1B2C3)"
                className="w-full bg-slate-950 border border-slate-800 text-amber-300 font-mono text-center tracking-widest text-lg font-black rounded-xl p-3 mt-4 focus:outline-none focus:border-amber-500"
              />
            </div>

            <button
              onClick={handleJoinRoom}
              disabled={isJoining}
              className="w-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black py-3 rounded-xl shadow-[0_0_20px_rgba(16,185,129,0.3)] transition-all flex items-center justify-center gap-2 mt-4"
            >
              {isJoining ? <RefreshCw className="w-5 h-5 animate-spin" /> : <ShieldCheck className="w-5 h-5" />}
              <span>Өрөөнд Орно</span>
            </button>
          </div>
        </div>

        {errorMsg && (
          <div className="p-4 bg-red-500/10 border border-red-500/30 rounded-xl text-red-400 text-xs font-mono font-semibold text-center">
            {errorMsg}
          </div>
        )}
      </div>
    );
  }

  // Active Multiplayer Room View
  const playerList = Object.values(currentRoom.players) as PlayerProgress[];
  const isHost = currentRoom.players[myPlayerId]?.isHost;

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Room Top Bar */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 sm:p-6 shadow-2xl backdrop-blur-md flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono font-bold text-indigo-400 uppercase tracking-wider bg-indigo-500/10 px-2.5 py-0.5 rounded-full border border-indigo-500/20">
              Өрөөний Код
            </span>
            <span className="text-2xl font-black font-mono text-amber-400 tracking-wider">
              {currentRoom.code}
            </span>
            <button
              onClick={handleCopyCode}
              className="p-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg transition-colors text-xs flex items-center gap-1 ml-1"
              title="Код хуулах"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4 text-slate-400" />}
              <span>{copied ? 'Хууллаа!' : 'Хуулах'}</span>
            </button>
          </div>
          <p className="text-xs text-slate-400 mt-1 font-mono">
            Үүсгэгч: <strong className="text-slate-200">{currentRoom.hostName}</strong> • Оролцогчид: {playerList.length}
          </p>
        </div>

        <div className="flex items-center gap-2">
          {currentRoom.status === 'waiting' && isHost && (
            <button
              onClick={handleStartRace}
              className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black px-5 py-2.5 rounded-xl transition-all shadow-[0_0_20px_rgba(16,185,129,0.3)] flex items-center gap-2 text-sm"
            >
              <Play className="w-4 h-4 fill-slate-950" />
              <span>Тэмцээн Эхлүүлэх</span>
            </button>
          )}

          <button
            onClick={() => {
              setCurrentRoom(null);
              setRoomId(null);
            }}
            className="bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-slate-200 text-xs font-semibold px-3.5 py-2.5 rounded-xl transition-all"
          >
            Өрөөнөөс Гарах
          </button>
        </div>
      </div>

      {/* Racetrack Visualizer */}
      <TrackVisualizer
        players={playerList.map((p) => ({
          id: p.id,
          name: p.name,
          vehicle: p.vehicle,
          progress: p.progress,
          wpm: p.wpm,
          isCurrentPlayer: p.id === myPlayerId,
          place: p.place
        }))}
      />

      {/* Countdown overlay */}
      {countdown !== null && countdown > 0 && (
        <div className="bg-slate-900/90 border-2 border-emerald-500/60 rounded-2xl p-8 text-center shadow-[0_0_30px_rgba(16,185,129,0.2)] animate-pulse backdrop-blur-md">
          <div className="text-xs font-mono font-bold text-emerald-400 uppercase tracking-widest mb-1">БЭЛДЭЭРЭЙ!</div>
          <div className="text-6xl font-black font-mono text-slate-100">{countdown}</div>
        </div>
      )}

      {/* Typing Race Box */}
      {currentRoom.status === 'racing' && (
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-2xl space-y-6 backdrop-blur-md">
          <div className="bg-slate-950 border border-slate-800 rounded-2xl p-5 min-h-[100px] flex flex-wrap items-center gap-[2px] leading-relaxed shadow-inner">
            {renderTextWithFeedback()}
          </div>

          <div>
            <input
              ref={inputRef}
              type="text"
              value={userInput}
              onChange={handleInputChange}
              disabled={isFinished}
              placeholder={isFinished ? 'Та барианд орлоо!' : 'Энд хурдан бичиж эхэлнэ үү...'}
              className="w-full bg-slate-950 border-2 border-slate-800 focus:border-emerald-400 text-slate-100 text-lg font-mono rounded-xl px-4 py-3 focus:outline-none transition-all shadow-lg disabled:opacity-60 focus:shadow-[0_0_20px_rgba(16,185,129,0.2)]"
            />
          </div>
        </div>
      )}

      {/* Waiting Status Card */}
      {currentRoom.status === 'waiting' && (
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-8 text-center space-y-4 backdrop-blur-md">
          <div className="inline-flex p-4 bg-indigo-500/10 rounded-full border border-indigo-500/30 text-indigo-400 shadow-[0_0_15px_rgba(99,102,241,0.2)]">
            <Users className="w-8 h-8 animate-bounce" />
          </div>
          <h3 className="text-xl font-black text-slate-100">Бусад тоглогчдыг хүлээж байна...</h3>
          <p className="text-xs text-slate-400 max-w-md mx-auto">
            Найздаа <strong className="text-amber-400 font-mono">{currentRoom.code}</strong> кодыг илгээн нэгдүүлнэ үү. Өрөөний эзэн "Тэмцээн Эхлүүлэх" товчийг дарахад уралдаан эхэлнэ.
          </p>
        </div>
      )}

      {/* Ranking Results */}
      {currentRoom.status === 'finished' || (isFinished && playerList.every((p) => p.finished)) ? (
        <div className="bg-gradient-to-r from-slate-900 via-emerald-950/60 to-slate-900 border-2 border-emerald-500/40 rounded-2xl p-6 shadow-2xl text-center space-y-4 backdrop-blur-md">
          <Trophy className="w-10 h-10 text-emerald-400 mx-auto" />
          <h3 className="text-2xl font-black text-slate-100">🏁 ӨРСӨЛДӨӨН ДУУСЛАА!</h3>

          <div className="max-w-md mx-auto space-y-2 py-2">
            {playerList
              .sort((a, b) => (a.place || 99) - (b.place || 99))
              .map((p, idx) => (
                <div
                  key={p.id}
                  className={`p-3 rounded-xl border flex justify-between items-center ${
                    p.id === myPlayerId
                      ? 'bg-emerald-500/20 border-emerald-500 text-emerald-200'
                      : 'bg-slate-950/60 border-slate-800 text-slate-300'
                  }`}
                >
                  <div className="flex items-center gap-2 font-bold font-mono">
                    <span>#{idx + 1}</span>
                    <span className="font-sans">{p.name}</span>
                  </div>
                  <div className="font-mono text-emerald-400 font-extrabold">{p.wpm} WPM</div>
                </div>
              ))}
          </div>

          {onViewLeaderboard && (
            <button
              onClick={onViewLeaderboard}
              className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black px-6 py-2.5 rounded-xl transition-all shadow-[0_0_15px_rgba(16,185,129,0.3)]"
            >
              Шилдэг 10 Leaderboard харах
            </button>
          )}
        </div>
      ) : null}
    </div>
  );
};
