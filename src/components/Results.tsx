import React from 'react';

interface ResultsProps {
  wpm: number;
  accuracy: number;
  time: number;
  onRestart: () => void;
}

const Results: React.FC<ResultsProps> = ({ wpm, accuracy, time, onRestart }) => {
  return (
    <div className="mt-8 p-8 bg-gray-800 rounded-md">
      <h2 className="text-3xl font-bold text-center mb-4">Results</h2>
      <div className="flex justify-around text-2xl">
        <div>WPM: {wpm}</div>
        <div>Accuracy: {accuracy}%</div>
        <div>Time: {time}s</div>
      </div>
      <div className="text-center mt-8">
        <button
          onClick={onRestart}
          className="px-6 py-2 bg-blue-600 rounded-md hover:bg-blue-700"
        >
          Try Again
        </button>
      </div>
    </div>
  );
};

export default Results;