import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// --- Reusable UI Components (Would be in /components) ---

const Card = ({ value, isFlipped, isMatched, onClick }) => {
  return (
    <motion.div
      className="w-20 h-28 sm:w-24 sm:h-32 md:w-28 md:h-36 perspective cursor-pointer"
      onClick={onClick}
      initial={{ opacity: 0, scale: 0.5 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
    >
      <motion.div
        className={`relative w-full h-full transform-style-3d transition-transform duration-500 ${isFlipped || isMatched ? 'rotate-y-180' : ''}`}
      >
        <div className="absolute w-full h-full backface-hidden flex items-center justify-center bg-gray-700/80 backdrop-blur-sm rounded-lg shadow-lg border-2 border-cyan-400/50 hover:border-cyan-300 transition-all duration-300">
          <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-cyan-300 opacity-50"><path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"/><path d="m9.09 9.91 5.83 5.83M14.91 9.91l-5.83 5.83"/></svg>
        </div>
        <div className={`absolute w-full h-full backface-hidden rotate-y-180 flex items-center justify-center bg-gray-800/80 backdrop-blur-sm rounded-lg shadow-lg border-2 p-1.5 ${isMatched ? 'border-green-500 shadow-green-500/50' : 'border-gray-600'}`}>
          <img src={value.src} alt={value.alt} className="w-full h-full object-cover rounded-md" />
        </div>
      </motion.div>
    </motion.div>
  );
};

const LeaderboardDisplay = ({ leaderboard }) => (
    <motion.div 
        className="bg-gray-800 p-8 rounded-xl shadow-2xl text-center border border-purple-500/50 w-full max-w-md" 
        initial={{ scale: 0.5, opacity: 0 }} 
        animate={{ scale: 1, opacity: 1 }} 
        transition={{ type: 'spring', stiffness: 260, damping: 20 }}
    >
        <h2 className="text-4xl font-bold text-purple-400 mb-6">Leaderboard</h2>
        <div className="space-y-2 text-left text-sm">
            <div className="flex justify-between items-center font-bold text-gray-400 px-3">
                <span>Rank | Name</span>
                <span>Moves | Time</span>
            </div>
            {leaderboard.length > 0 ? leaderboard.map((entry, index) => (
                <div key={index} className="flex justify-between items-center bg-gray-700/50 p-3 rounded-lg">
                <span className="font-bold">{index + 1}. {entry.name}</span>
                <span className="text-purple-300 font-semibold">{entry.moves} | {entry.time}s</span>
                </div>
            )) : <p className='text-center text-gray-500 mt-4'>No scores yet. Play a game to see your name here!</p>}
        </div>
    </motion.div>
);

// --- Application Views (Would be in /views or /pages) --->

const DashboardView = ({ leaderboard, onPlay }) => (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center w-full max-w-2xl flex flex-col items-center">
        <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold text-cyan-400 tracking-wider mb-4" style={{textShadow: '0 0 15px rgba(56, 189, 248, 0.6)'}}>
            Mind Meld
        </h1>
        <p className="text-lg text-gray-300 mb-8 max-w-xl mx-auto">A Memory Match Challenge. Flip the cards, find the pairs, and race against the clock to prove your focus and memory skills.</p>
        <div className="mb-8 w-full flex justify-center">
            <LeaderboardDisplay leaderboard={leaderboard} />
        </div>
        <button onClick={onPlay} className="px-8 py-4 bg-green-600 hover:bg-green-500 text-white font-bold rounded-lg text-xl transition-colors duration-300 transform hover:scale-105">
            Play Now
        </button>
    </motion.div>
);

const NameEntryView = ({ onStartGame }) => (
    <motion.div className="bg-gray-800 p-8 rounded-xl shadow-2xl text-center border border-cyan-500/50 w-full max-w-sm" initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: 'spring', stiffness: 260, damping: 20 }}>
        <h2 className="text-4xl font-bold text-cyan-400 mb-6">Enter Your Name</h2>
        <form onSubmit={(e) => { e.preventDefault(); onStartGame(e.target.elements.playerName.value); }}>
            <input type="text" name="playerName" placeholder="Player Name" className="w-full px-4 py-2 mb-4 bg-gray-700 text-white rounded-md border border-gray-600 focus:outline-none focus:ring-2 focus:ring-cyan-500" required autoFocus />
            <button type="submit" className="w-full px-6 py-3 bg-cyan-600 hover:bg-cyan-500 text-white font-bold rounded-lg text-lg transition-colors duration-300 transform hover:scale-105">Start Game</button>
        </form>
    </motion.div>
);

const GameView = ({ playerName, cards, moves, time, flippedIndices, matchedPairs, onCardClick, onPause, onReset, onDashboard }) => (
    <div className="z-10 w-full max-w-4xl flex flex-col items-center">
      <header className="text-center mb-6">
        <h1 className="text-4xl sm:text-5xl font-bold text-cyan-400 tracking-wider" style={{textShadow: '0 0 15px rgba(56, 189, 248, 0.6)'}}>
          Mind Meld
        </h1>
        <p className="text-lg text-gray-400">Player: {playerName}</p>
      </header>
      <div className="w-full max-w-lg mb-6 p-3 bg-gray-800/50 backdrop-blur-sm rounded-lg flex justify-between items-center text-sm sm:text-lg">
        <div className="flex-1 text-center">Moves: <span className="font-bold text-cyan-400 text-lg">{moves}</span></div>
        <div className="flex-1 text-center">Time: <span className="font-bold text-cyan-400 text-lg">{time}s</span></div>
        <div className="flex-1 flex justify-center items-center space-x-2">
          <button onClick={onPause} className="px-3 py-1.5 bg-yellow-600 hover:bg-yellow-500 rounded-md font-bold transition-colors duration-300">Pause</button>
          <button onClick={onReset} className="px-3 py-1.5 bg-cyan-600 hover:bg-cyan-500 rounded-md font-bold transition-colors duration-300">Restart</button>
        </div>
      </div>
      <main className="grid grid-cols-4 gap-2 sm:gap-4 p-2 sm:p-4 bg-black/20 backdrop-blur-sm rounded-lg">
        {cards.map((card, index) => (
          <Card key={card.uniqueId} value={card.value} isFlipped={flippedIndices.includes(index)} isMatched={matchedPairs.includes(card.value.id)} onClick={() => onCardClick(index)} />
        ))}
      </main>
      <footer className="mt-6">
          <button onClick={onDashboard} className="px-4 py-2 bg-gray-600 hover:bg-gray-500 rounded-md font-bold text-white transition-colors duration-300">Back to Dashboard</button>
      </footer>
    </div>
);


// --- Main App Component (The root of the application) --->
export default function App() {
  const cardImages = [
    { id: 1, src: "https://images.unsplash.com/photo-1552053831-71594a27632d?w=100&h=100&fit=crop&q=80", alt: "Dog" }, 
    { id: 2, src: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=100&h=100&fit=crop&q=80", alt: "Cat" }, 
    { id: 3, src: "https://images.unsplash.com/photo-1747592972589-26e23a3a807d?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8SGVkZ2Vob2clMjBjbG9zZSUyMHVwfGVufDB8fDB8fHww", alt: "Hedgehog" }, 
    { id: 4, src: "https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308?w=100&h=100&fit=crop&q=80", alt: "Rabbit" }, 
    { id: 5, src: "https://images.unsplash.com/photo-1647631030847-f204c0864332?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8U3F1aXJyZWwlMjBjbG9zZSUyMHVwfGVufDB8fDB8fHww", alt: " Squirrel" }, 
    { id: 6, src: "https://images.unsplash.com/photo-1474511320723-9a56873867b5?w=100&h=100&fit=crop&q=80", alt: "Fox" }, 
    { id: 7, src: "https://images.unsplash.com/photo-1667927028962-43461e49434e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fEJlYXIlMjBjbG9zZSUyMHVwfGVufDB8fDB8fHww", alt: "Bear" }, 
    { id: 8, src: "https://images.unsplash.com/photo-1716965738093-44cb66c0e043?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fHBhbmRhJTIwY2xvc2UlMjB1cHxlbnwwfHwwfHx8MA%3D%3D", alt: "Panda" }
  ];

  const [appState, setAppState] = useState('dashboard'); // 'dashboard', 'nameEntry', 'playing', 'won'
  const [playerName, setPlayerName] = useState('');
  const [cards, setCards] = useState([]);
  const [flippedIndices, setFlippedIndices] = useState([]);
  const [matchedPairs, setMatchedPairs] = useState([]);
  const [moves, setMoves] = useState(0);
  const [isChecking, setIsChecking] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [time, setTime] = useState(0);
  const timerRef = useRef(null);

  const [leaderboard, setLeaderboard] = useState(() => {
    try {
        const savedScores = localStorage.getItem('memoryGameLeaderboard');
        return savedScores ? JSON.parse(savedScores) : [];
    } catch (e) {
        return [];
    }
  });

  const shuffleAndDeal = useCallback(() => {
    const duplicatedImages = [...cardImages, ...cardImages];
    const shuffledCards = duplicatedImages.map((image, index) => ({ uniqueId: index, value: image })).sort(() => Math.random() - 0.5);
    setCards(shuffledCards);
  }, [cardImages]);

  const resetGame = useCallback(() => {
    shuffleAndDeal();
    setFlippedIndices([]);
    setMatchedPairs([]);
    setMoves(0);
    setAppState('playing');
    setIsPaused(false);
    setIsChecking(false);
    setTime(0);
    if (timerRef.current) clearInterval(timerRef.current);
  }, [shuffleAndDeal]);
  
  const handleStartGame = useCallback((name) => {
    if(name.trim()) {
      setPlayerName(name.trim());
      resetGame();
    }
  }, [resetGame]);

  useEffect(() => {
    if (appState === 'playing' && !isPaused) {
      timerRef.current = setInterval(() => setTime(prev => prev + 1), 1000);
    } else {
      clearInterval(timerRef.current);
    }
    return () => clearInterval(timerRef.current);
  }, [appState, isPaused]);

  useEffect(() => {
    if (flippedIndices.length === 2) {
      setIsChecking(true);
      const [firstIndex, secondIndex] = flippedIndices;
      if (cards[firstIndex].value.id === cards[secondIndex].value.id) {
        setMatchedPairs(prev => [...prev, cards[firstIndex].value.id]);
        setFlippedIndices([]);
        setIsChecking(false);
      } else {
        setTimeout(() => {
          setFlippedIndices([]);
          setIsChecking(false);
        }, 1000);
      }
      setMoves(prev => prev + 1);
    }
  }, [flippedIndices, cards]);

  useEffect(() => {
    if (matchedPairs.length === cardImages.length && cardImages.length > 0) {
      setAppState('won');
      setLeaderboard(prevLeaderboard => {
        const newScore = { name: playerName, time, moves };
        const existingScores = [...prevLeaderboard];
        const playerIndex = existingScores.findIndex(score => score.name === playerName);
        if (playerIndex > -1) {
          const oldScore = existingScores[playerIndex];
          if (newScore.time < oldScore.time || (newScore.time === oldScore.time && newScore.moves < oldScore.moves)) {
            existingScores[playerIndex] = newScore;
          }
        } else {
          existingScores.push(newScore);
        }
        const updatedLeaderboard = existingScores.sort((a, b) => a.time - b.time || a.moves - b.moves).slice(0, 5);
        localStorage.setItem('memoryGameLeaderboard', JSON.stringify(updatedLeaderboard));
        return updatedLeaderboard;
      });
    }
  }, [matchedPairs, cardImages.length, playerName, time, moves]);

  const handleCardClick = (index) => {
    if (isPaused || isChecking || matchedPairs.includes(cards[index].value.id) || flippedIndices.includes(index)) return;
    if (flippedIndices.length < 2) {
      setFlippedIndices(prev => [...prev, index]);
    }
  };

  const renderContent = () => {
    switch (appState) {
      case 'dashboard':
        return <DashboardView leaderboard={leaderboard} onPlay={() => setAppState('nameEntry')} />;
      case 'nameEntry':
        return <NameEntryView onStartGame={handleStartGame} />;
      case 'playing':
      case 'won':
        return <GameView playerName={playerName} cards={cards} moves={moves} time={time} flippedIndices={flippedIndices} matchedPairs={matchedPairs} onCardClick={handleCardClick} onPause={() => setIsPaused(true)} onReset={resetGame} onDashboard={() => setAppState('dashboard')} />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center justify-center p-4 font-mono relative overflow-hidden">
      <style>{`.perspective{perspective:1000px}.transform-style-3d{transform-style:preserve-3d}.backface-hidden{backface-visibility:hidden}.rotate-y-180{transform:rotateY(180deg)}`}</style>
      <div className="absolute top-[-20%] left-[-20%] w-96 h-96 bg-cyan-500/20 rounded-full filter blur-3xl animate-pulse"></div>
      <div className="absolute bottom-[-20%] right-[-20%] w-96 h-96 bg-purple-500/20 rounded-full filter blur-3xl animate-pulse animation-delay-4000"></div>
      
      <AnimatePresence mode="wait">
        <motion.div key={appState} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.3 }} className="w-full flex items-center justify-center">
          {renderContent()}
        </motion.div>
      </AnimatePresence>

      <AnimatePresence>
        {appState === 'won' && (
          <motion.div className="absolute inset-0 bg-black/60 backdrop-blur-md flex items-center justify-center z-50 p-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <motion.div className="relative bg-gray-800 p-8 rounded-xl shadow-2xl text-center border border-cyan-500/50 w-full max-w-md" initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: 'spring', stiffness: 260, damping: 20 }}>
              <h2 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-cyan-400 mb-4">Congratulations!</h2>
              <p className="text-lg mb-2">You won in <span className="font-bold text-cyan-400">{moves}</span> moves.</p>
              <p className="text-lg mb-6">Your time: <span className="font-bold text-cyan-400">{time}s</span></p>
              <div className="flex justify-center space-x-4">
                  <button onClick={resetGame} className="px-6 py-3 bg-green-600 hover:bg-green-500 text-white font-bold rounded-lg text-lg transition-colors duration-300 transform hover:scale-105">Play Again</button>
                  <button onClick={() => setAppState('dashboard')} className="px-6 py-3 bg-gray-600 hover:bg-gray-500 text-white font-bold rounded-lg text-lg transition-colors duration-300 transform hover:scale-105">Dashboard</button>
              </div>
            </motion.div>
          </motion.div>
        )}
        {isPaused && appState === 'playing' && (
           <motion.div className="absolute inset-0 bg-black/60 backdrop-blur-md flex items-center justify-center z-50 p-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
             <motion.div className="bg-gray-800 p-8 rounded-xl shadow-2xl text-center border border-yellow-500/50 w-full max-w-sm" initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: 'spring', stiffness: 260, damping: 20 }}>
               <h2 className="text-4xl font-bold text-yellow-400 mb-6">Game Paused</h2>
               <button onClick={() => setIsPaused(false)} className="px-6 py-3 bg-yellow-600 hover:bg-yellow-500 text-white font-bold rounded-lg text-lg transition-colors duration-300 transform hover:scale-105">Resume</button>
             </motion.div>
           </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

