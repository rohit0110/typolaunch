import React, { useState, useEffect, useRef } from 'react';
import Stats from './Stats';
import Results from './Results';

interface TypingBoxProps {
  onKeyPress: (key: string) => void;
}

const prompts = [
  "The quick brown fox jumps over the lazy dog.",
  "Programming is the art of telling a computer what to do.",
  "The early bird catches the worm.",
  "Never underestimate the power of a good book.",
  "The journey of a thousand miles begins with a single step."
];

const TypingBox: React.FC<TypingBoxProps> = ({ onKeyPress }) => {
  const [prompt, setPrompt] = useState('');
  const [inputValue, setInputValue] = useState('');
  const [timer, setTimer] = useState(0);
  const [isTyping, setIsTyping] = useState(false);
  const [wpm, setWpm] = useState(0);
  const [accuracy, setAccuracy] = useState(100);
  const [results, setResults] = useState({ wpm: 0, accuracy: 0, time: 0 });
  const [showResults, setShowResults] = useState(false);
  const intervalRef = useRef<number | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setPrompt(prompts[Math.floor(Math.random() * prompts.length)]);
  }, []);

  useEffect(() => {
    if (isTyping) {
      intervalRef.current = setInterval(() => {
        setTimer(prevTimer => prevTimer + 1);
      }, 1000);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    }
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isTyping]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setInputValue(value);

    if (!isTyping && value.length > 0) {
      setIsTyping(true);
    }

    if (value.length === prompt.length) {
      setIsTyping(false);
      calculateResults();
      setShowResults(true);
    }

    calculateWpm();
    calculateAccuracy();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    onKeyPress(e.key);
  };

  const calculateWpm = () => {
    const words = inputValue.trim().split(/\s+/).length;
    const minutes = timer / 60;
    setWpm(minutes > 0 ? Math.round(words / minutes) : 0);
  };

  const calculateAccuracy = () => {
    let correctChars = 0;
    for (let i = 0; i < inputValue.length; i++) {
      if (inputValue[i] === prompt[i]) {
        correctChars++;
      }
    }
    setAccuracy(
      inputValue.length > 0
        ? Math.round((correctChars / inputValue.length) * 100)
        : 100
    );
  };

  const calculateResults = () => {
    const words = prompt.trim().split(/\s+/).length;
    const minutes = timer / 60;
    const finalWpm = Math.round(words / minutes);

    let correctChars = 0;
    for (let i = 0; i < inputValue.length; i++) {
      if (inputValue[i] === prompt[i]) {
        correctChars++;
      }
    }
    const finalAccuracy = Math.round((correctChars / prompt.length) * 100);

    setResults({ wpm: finalWpm, accuracy: finalAccuracy, time: timer });
  };

  const renderPrompt = () => {
    return prompt.split('').map((char, index) => {
      let color = 'text-gray-500';
      if (index < inputValue.length) {
        color = char === inputValue[index] ? 'text-green-500' : 'text-red-500';
      }
      return (
        <span key={index} className={color}>
          {char}
        </span>
      );
    });
  };

  const resetTest = () => {
    setPrompt(prompts[Math.floor(Math.random() * prompts.length)]);
    setInputValue('');
    setTimer(0);
    setIsTyping(false);
    setWpm(0);
    setAccuracy(100);
    setShowResults(false);
    if (inputRef.current) {
      inputRef.current.focus();
    }
  };

  return (
    <div className="w-full max-w-3xl p-8">
      <h1 className="text-4xl font-bold text-center mb-8">TypoLaunch</h1>
      <div className="relative">
        <div className="text-2xl font-mono mb-4 p-4 bg-gray-800 rounded-md">
          {renderPrompt()}
        </div>
        <input
          ref={inputRef}
          type="text"
          value={inputValue}
          onChange={handleInputChange}
          onKeyDown={handleKeyDown}
          className="absolute top-0 left-0 w-full h-full opacity-0"
          autoFocus
          disabled={showResults}
        />
      </div>
      <Stats wpm={wpm} accuracy={accuracy} timer={timer} />
      {showResults && (
        <Results
          wpm={results.wpm}
          accuracy={results.accuracy}
          time={results.time}
          onRestart={resetTest}
        />
      )}
    </div>
  );
};

export default TypingBox;
