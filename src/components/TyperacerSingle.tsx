import React, { useState, useEffect, useRef } from 'react';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import confetti from 'canvas-confetti';
import { RefreshCw, Trophy, Zap, AlertTriangle, CheckCircle2, Flame, RotateCcw } from 'lucide-react';
import { db } from '../lib/firebase';
import { VehicleType, Quote } from '../types';
import { getRandomQuote, SAMPLE_QUOTES } from '../data/quotes';
import { TrackVisualizer } from './TrackVisualizer';
import { VehicleSelector } from './VehicleSelector';

interface TyperacerSingleProps {
  onViewLeaderboard?: () => void;
  onOpenMultiplayer?: () => void;
}

export const TyperacerSingle: React.FC<TyperacerSingleProps> = ({
  onViewLeaderboard,
  onOpenMultiplayer
}) => {
  const [lengthFilter, setLengthFilter] = useState<'all' | 'short' | 'medium' | 'long' | 'xlong'>('all');
  const [quote, setQuote] = useState<Quote>(() => getRandomQuote('all'));
  const [userInput, setUserInput] = useState('');
  const [vehicle, setVehicle] = useState<VehicleType>('car');
  const [playerName, setPlayerName] = useState(() => {
    return localStorage.getItem('typeracer_player_name') || 'Temuulen';
  });

  const [customInputText, setCustomInputText] = useState('');
  const [showCustomInput, setShowCustomInput] = useState(false);

  // Sync playerName to localStorage
  useEffect(() => {
    if (playerName) {
      localStorage.setItem('typeracer_player_name', playerName);
    }
  }, [playerName]);

  const handleTypeMyName = () => {
    const nameToType = (playerName.trim() || 'Temuulen');
    const newQuote: Quote = {
      id: 'custom-name-' + Date.now(),
      text: `My name is ${nameToType}`,
      author: nameToType,
      category: 'name',
      difficulty: 'Easy'
    };
    setQuote(newQuote);
    setUserInput('');
    setStartTime(null);
    setEndTime(null);
    setErrorCount(0);
    setTypedCharsCount(0);
    setIsFinished(false);
    setScoreSaved(false);
    setSaveError('');
    if (inputRef.current) inputRef.current.focus();
  };

  const handleApplyCustomText = () => {
    if (!customInputText.trim()) return;
    // Clean to ensure standard characters
    const cleanText = customInputText.trim();
    const newQuote: Quote = {
      id: 'custom-' + Date.now(),
      text: cleanText,
      author: playerName || 'You',
      category: 'custom',
      difficulty: 'Easy'
    };
    setQuote(newQuote);
    setUserInput('');
    setStartTime(null);
    setEndTime(null);
    setErrorCount(0);
    setTypedCharsCount(0);
    setIsFinished(false);
    setScoreSaved(false);
    setSaveError('');
    setShowCustomInput(false);
    if (inputRef.current) inputRef.current.focus();
  };

  const [startTime, setStartTime] = useState<number | null>(null);
  const [endTime, setEndTime] = useState<number | null>(null);
  const [errorCount, setErrorCount] = useState(0);
  const [typedCharsCount, setTypedCharsCount] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const [isSavingScore, setIsSavingScore] = useState(false);
  const [scoreSaved, setScoreSaved] = useState(false);
  const [saveError, setSaveError] = useState('');

  const inputRef = useRef<HTMLInputElement>(null);

  // Focus input on initial mount or quote change
  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, [quote]);

  // Handle typing logic
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (isFinished) return;

    const value = e.target.value;

    // Start timer on first keystroke
    if (!startTime && value.length > 0) {
      setStartTime(Date.now());
    }

    // Calculate error on new typed character
    if (value.length > userInput.length) {
      const charIndex = value.length - 1;
      setTypedCharsCount((prev) => prev + 1);
      if (value[charIndex] !== quote.text[charIndex]) {
        setErrorCount((prev) => prev + 1);
      }
    }

    setUserInput(value);

    // Check completion
    if (value === quote.text) {
      const now = Date.now();
      setEndTime(now);
      setIsFinished(true);

      // Trigger Confetti!
      try {
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 }
        });
      } catch (err) {
        console.error('Confetti error', err);
      }

      // Auto save score to Firestore if player name is present
      saveScoreToFirestore(value, now);
    }
  };

  // Calculate live or final metrics
  const calculateMetrics = () => {
    const elapsedMs = isFinished
      ? (endTime || Date.now()) - (startTime || Date.now())
      : startTime
      ? Date.now() - startTime
      : 0;

    const elapsedMinutes = elapsedMs / 1000 / 60;
    
    // Calculate accuracy
    const correctChars = Math.max(0, typedCharsCount - errorCount);
    const accuracy = typedCharsCount > 0
      ? Math.round((correctChars / typedCharsCount) * 100)
      : 100;

    // Standard WPM: (characters typed / 5) / minutes elapsed
    const wordsTyped = userInput.length / 5;
    const wpm = elapsedMinutes > 0 ? Math.round(wordsTyped / elapsedMinutes) : 0;

    // Progress percentage
    const progress = Math.min(100, Math.round((userInput.length / quote.text.length) * 100));

    return { wpm, accuracy, progress, elapsedSeconds: Math.round(elapsedMs / 1000) };
  };

  const { wpm, accuracy, progress, elapsedSeconds } = calculateMetrics();

  // Save score to Firestore typeracer_scores
  const saveScoreToFirestore = async (finalInput: string, nowTime: number) => {
    if (scoreSaved || isSavingScore) return;

    const nameToUse = playerName.trim() || 'Anonymous';
    localStorage.setItem('typeracer_player_name', nameToUse);

    setIsSavingScore(true);
    setSaveError('');

    const elapsedMs = nowTime - (startTime || nowTime);
    const elapsedMinutes = elapsedMs / 1000 / 60;
    const wordsTyped = finalInput.length / 5;
    const finalWpm = elapsedMinutes > 0 ? Math.round(wordsTyped / elapsedMinutes) : 0;
    const correctChars = Math.max(0, typedCharsCount - errorCount);
    const finalAccuracy = typedCharsCount > 0 ? Math.round((correctChars / typedCharsCount) * 100) : 100;

    try {
      await addDoc(collection(db, 'typeracer_scores'), {
        name: nameToUse,
        wpm: finalWpm,
        accuracy: finalAccuracy,
        errors: errorCount,
        vehicle,
        quoteId: quote.id,
        createdAt: serverTimestamp()
      });
      setScoreSaved(true);
    } catch (err: any) {
      console.error('Error saving score to Firestore:', err);
      setSaveError('Оноо хадгалахад алдаа гарлаа. Дахин оролдоно уу.');
    } finally {
      setIsSavingScore(false);
    }
  };

  // Restart Game / "Дахин тоглох"
  const handleRestart = (overrideFilter?: 'all' | 'short' | 'medium' | 'long' | 'xlong') => {
    const activeFilter = overrideFilter || lengthFilter;
    setQuote(getRandomQuote(activeFilter));
    setUserInput('');
    setStartTime(null);
    setEndTime(null);
    setErrorCount(0);
    setTypedCharsCount(0);
    setIsFinished(false);
    setScoreSaved(false);
    setSaveError('');

    setTimeout(() => {
      if (inputRef.current) {
        inputRef.current.focus();
      }
    }, 50);
  };

  // Render individual letters with colored feedback
  const renderTextWithFeedback = () => {
    return quote.text.split('').map((char, index) => {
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
          className={`relative text-lg sm:text-xl md:text-2xl font-mono transition-all inline-block ${
            isSpace ? 'min-w-[0.55em] text-center' : ''
          } ${colorClass} ${bgClass} ${
            isCurrent
              ? 'border-b-2 border-emerald-400 bg-emerald-400/20 text-slate-100 animate-pulse rounded-t'
              : ''
          }`}
        >
          {isSpace ? '\u00A0' : char}
        </span>
      );
    });
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Top Header & Settings */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 sm:p-6 shadow-2xl backdrop-blur-md">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-800">
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-slate-100 flex items-center gap-2">
              <span className="text-emerald-400">⌨️</span>
              <span>Typeracer Singleplayer</span>
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              Өгүүлбэрийг хурдан бөгөөд алдаагүй бичиж WPM болон Leaderboard дээд амжилтаа ахиулаарай!
            </p>
          </div>

          <div className="flex items-center gap-2">
            {onOpenMultiplayer && (
              <button
                onClick={onOpenMultiplayer}
                className="bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs sm:text-sm px-3.5 py-2 rounded-xl transition-all shadow-[0_0_15px_rgba(99,102,241,0.3)] flex items-center gap-1.5"
              >
                <span>⚔️ Multiplayer</span>
              </button>
            )}
            {onViewLeaderboard && (
              <button
                onClick={onViewLeaderboard}
                className="bg-slate-800 hover:bg-slate-700 text-amber-300 border border-amber-500/40 font-semibold text-xs sm:text-sm px-3.5 py-2 rounded-xl transition-all flex items-center gap-1.5 shadow-[0_0_12px_rgba(245,158,11,0.15)]"
              >
                <Trophy className="w-4 h-4 text-amber-400" />
                <span>Leaderboard</span>
              </button>
            )}
          </div>
        </div>

        {/* Vehicle Selection & Player Name */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
          <div>
            <label className="block text-xs font-mono font-semibold text-slate-400 mb-1 flex justify-between items-center">
              <span>PLAYER NAME / ТАНИХ НЭР:</span>
              <span className="text-[10px] text-emerald-400 font-sans">English & spaces</span>
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={playerName}
                onChange={(e) => setPlayerName(e.target.value)}
                placeholder="Enter your name..."
                className="flex-1 bg-slate-950 border border-slate-800 text-slate-200 text-sm rounded-xl px-3.5 py-2 focus:outline-none focus:border-emerald-500 transition-colors font-mono"
              />
              <button
                type="button"
                onClick={handleTypeMyName}
                className="bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/40 text-xs font-bold px-3 py-2 rounded-xl transition-all whitespace-nowrap"
                title="Type 'My name is [Your Name]' as the quote!"
              >
                Type My Name ✍️
              </button>
            </div>
          </div>
          <div>
            <VehicleSelector selectedVehicle={vehicle} onSelect={setVehicle} />
          </div>
        </div>

        {/* Custom Text Mode Option */}
        <div className="mt-3 pt-3 border-t border-slate-800/60 flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="text-slate-400 font-mono flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
            <span>Only English characters & spaces between words.</span>
          </div>

          <button
            type="button"
            onClick={() => setShowCustomInput(!showCustomInput)}
            className="text-indigo-400 hover:text-indigo-300 font-mono font-semibold underline underline-offset-4 flex items-center gap-1"
          >
            {showCustomInput ? 'Close Custom Text' : '✍️ Type Custom English Sentence'}
          </button>
        </div>

        {/* Text Length Selector Toolbar */}
        <div className="mt-3 pt-3 border-t border-slate-800/80 flex flex-wrap items-center gap-2">
          <span className="text-xs font-mono font-bold text-slate-300 mr-1 flex items-center gap-1">
            <span>📏 ТЕКСТИЙН УРТ:</span>
          </span>
          {[
            { key: 'all', label: 'Холимог' },
            { key: 'short', label: 'Богино (~80)' },
            { key: 'medium', label: 'Дунд (~180)' },
            { key: 'long', label: 'Урт өгүүлбэр (~350)' },
            { key: 'xlong', label: '🔥 Маш урт параграф (~500+)' }
          ].map((item) => (
            <button
              key={item.key}
              type="button"
              onClick={() => {
                const filterKey = item.key as any;
                setLengthFilter(filterKey);
                handleRestart(filterKey);
              }}
              className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold transition-all ${
                lengthFilter === item.key
                  ? 'bg-emerald-500 text-slate-950 shadow-[0_0_12px_rgba(16,185,129,0.3)]'
                  : 'bg-slate-950 text-slate-400 hover:text-slate-200 border border-slate-800'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Expandable Custom Text Input */}
        {showCustomInput && (
          <div className="mt-3 bg-slate-950 border border-indigo-500/30 rounded-xl p-3 space-y-2 animate-in fade-in duration-200">
            <label className="block text-xs font-mono font-semibold text-indigo-300">
              Enter custom English text or sentence to practice:
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={customInputText}
                onChange={(e) => setCustomInputText(e.target.value)}
                placeholder="e.g. My name is Temuulen and I like basketball"
                className="flex-1 bg-slate-900 border border-slate-800 text-slate-200 text-xs rounded-lg px-3 py-2 font-mono focus:outline-none focus:border-indigo-400"
              />
              <button
                type="button"
                onClick={handleApplyCustomText}
                className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs px-4 py-2 rounded-lg transition-all"
              >
                Apply Text
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Racetrack Visualizer */}
      <TrackVisualizer
        players={[
          {
            id: 'player-1',
            name: playerName || 'Тоглогч',
            vehicle,
            progress,
            wpm,
            isCurrentPlayer: true
          }
        ]}
      />

      {/* Typing Race Card */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 sm:p-8 shadow-2xl space-y-6 relative backdrop-blur-md">
        {/* Category & Difficulty Tag */}
        <div className="flex flex-wrap justify-between items-center gap-2 text-xs">
          <div className="flex flex-wrap items-center gap-2">
            <span className="bg-slate-950 text-slate-300 px-3 py-1 rounded-lg font-mono border border-slate-800">
              СЭДЭВ: <strong className="text-emerald-400 capitalize">{quote.category}</strong> ({quote.author})
            </span>
            <span className="bg-slate-950 text-indigo-300 px-2.5 py-1 rounded-lg font-mono border border-slate-800">
              {quote.text.length} үсэг ({quote.text.split(' ').length} үг)
            </span>
          </div>
          <div className="flex items-center gap-3 font-mono text-slate-400">
            <span className="flex items-center gap-1">
              <Zap className="w-4 h-4 text-emerald-400" />
              <strong className="text-slate-100">{wpm}</strong> WPM
            </span>
            <span className="flex items-center gap-1">
              <AlertTriangle className="w-4 h-4 text-red-400" />
              <strong className="text-slate-100">{errorCount}</strong> Алдаа
            </span>
          </div>
        </div>

        {/* Sentence Display Area */}
        <div className="bg-slate-950 border border-slate-800/90 rounded-2xl p-5 sm:p-6 min-h-[120px] flex flex-wrap items-center gap-[2px] leading-relaxed shadow-inner">
          {renderTextWithFeedback()}
        </div>

        {/* Input Field */}
        <div>
          <label className="block text-xs font-mono font-semibold text-slate-400 mb-2">
            ДООРХ ТАЛБАРТ ЯГ АДИЛХАН БИЧНЭ ҮҮ:
          </label>
          <div className="relative">
            <input
              ref={inputRef}
              type="text"
              value={userInput}
              onChange={handleInputChange}
              disabled={isFinished}
              placeholder={isFinished ? 'Тэмцээн дууслаа! "Дахин тоглох" дээр дарна уу.' : 'Энд бичиж эхэлнэ үү...'}
              className="w-full bg-slate-950 border-2 border-slate-800 focus:border-emerald-400 text-slate-100 text-base sm:text-lg font-mono rounded-xl px-4 py-3 focus:outline-none transition-all shadow-lg disabled:opacity-60 disabled:cursor-not-allowed focus:shadow-[0_0_20px_rgba(16,185,129,0.2)]"
            />
            {userInput.length > 0 && !isFinished && (
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-mono text-emerald-400 animate-pulse font-bold">
                {progress}%
              </span>
            )}
          </div>
        </div>

        {/* Restart Button & Quick Actions */}
        <div className="flex justify-between items-center pt-2">
          <button
            onClick={handleRestart}
            className="bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700/80 font-semibold px-4 py-2.5 rounded-xl transition-all flex items-center gap-2 text-sm"
          >
            <RotateCcw className="w-4 h-4 text-emerald-400" />
            <span>Шинэ өгүүлбэр / Дахин эхлэх</span>
          </button>

          <span className="text-xs text-slate-500 font-mono hidden sm:inline">
            ХУГАЦАА: {elapsedSeconds}с
          </span>
        </div>

        {/* Finished Modal / Banner */}
        {isFinished && (
          <div className="bg-gradient-to-r from-emerald-950/90 via-slate-950 to-slate-950 border-2 border-emerald-500/60 rounded-2xl p-6 shadow-[0_0_30px_rgba(16,185,129,0.2)] text-center space-y-4 animate-in fade-in zoom-in duration-300">
            <div className="inline-flex items-center justify-center p-3 bg-emerald-500/20 rounded-full border border-emerald-500/40 text-emerald-400 mb-1">
              <Trophy className="w-8 h-8" />
            </div>

            <h3 className="text-2xl font-black text-slate-100 tracking-wide">
              🎉 ТЭМЦЭЭН АМЖИЛТТАЙ ДУУСЛАА!
            </h3>

            {/* Metrics Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-lg mx-auto py-2">
              <div className="bg-slate-900 p-3 rounded-xl border border-slate-800">
                <div className="text-xs text-slate-400 font-mono">Хурд (WPM)</div>
                <div className="text-2xl font-black text-emerald-400 font-mono mt-1">{wpm}</div>
              </div>
              <div className="bg-slate-900 p-3 rounded-xl border border-slate-800">
                <div className="text-xs text-slate-400 font-mono">Алдааны тоо</div>
                <div className="text-2xl font-black text-red-400 font-mono mt-1">{errorCount}</div>
              </div>
              <div className="bg-slate-900 p-3 rounded-xl border border-slate-800">
                <div className="text-xs text-slate-400 font-mono">Нарийвчлал</div>
                <div className="text-2xl font-black text-amber-400 font-mono mt-1">{accuracy}%</div>
              </div>
              <div className="bg-slate-900 p-3 rounded-xl border border-slate-800">
                <div className="text-xs text-slate-400 font-mono">Хугацаа</div>
                <div className="text-2xl font-black text-indigo-400 font-mono mt-1">{elapsedSeconds}с</div>
              </div>
            </div>

            {/* Firestore status indicator */}
            {isSavingScore && (
              <p className="text-xs text-amber-300 font-mono animate-pulse flex items-center justify-center gap-1">
                <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                <span>Амжилтыг Firestore-д хадгалж байна...</span>
              </p>
            )}

            {scoreSaved && (
              <p className="text-xs text-emerald-400 font-mono font-medium flex items-center justify-center gap-1">
                <CheckCircle2 className="w-4 h-4" />
                <span>Амжилт Firestore "typeracer_scores"-д хадгалагдлаа!</span>
              </p>
            )}

            {saveError && (
              <p className="text-xs text-red-400 font-mono">{saveError}</p>
            )}

            {/* Action Buttons */}
            <div className="flex flex-wrap justify-center items-center gap-3 pt-2">
              <button
                onClick={handleRestart}
                className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black px-6 py-3 rounded-xl transition-all shadow-[0_0_20px_rgba(16,185,129,0.3)] flex items-center gap-2 text-sm sm:text-base transform hover:scale-105"
              >
                <RotateCcw className="w-5 h-5" />
                <span>Дахин тоглох</span>
              </button>

              {onViewLeaderboard && (
                <button
                  onClick={onViewLeaderboard}
                  className="bg-slate-800 hover:bg-slate-700 text-amber-300 border border-amber-500/40 font-bold px-5 py-3 rounded-xl transition-all flex items-center gap-2 text-sm sm:text-base"
                >
                  <Trophy className="w-5 h-5 text-amber-400" />
                  <span>TOP 10 Leaderboard харах</span>
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
