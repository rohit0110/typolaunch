import React from 'react';

interface StatsProps {
  wpm: number;
  accuracy: number;
  timer: number;
}

const Stats: React.FC<StatsProps> = ({ wpm, accuracy, timer }) => {
  return (
    <div className="flex justify-between mt-4 text-xl">
      <div>WPM: {wpm}</div>
      <div>Accuracy: {accuracy}%</div>
      <div>Time: {timer}s</div>
    </div>
  );
};

export default Stats;