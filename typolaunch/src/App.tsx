import { useState } from 'react';
import TypingBox from './components/TypingBox';
import VirtualKeyboard from './components/VirtualKeyboard';

function App() {
  const [currentKey, setCurrentKey] = useState('');

  const handleKeyPress = (key: string) => {
    setCurrentKey(key);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-900 text-white">
      <TypingBox onKeyPress={handleKeyPress} />
      <div className>
        <VirtualKeyboard currentKey={currentKey} />
      </div>
    </div>
  );
}

export default App;
