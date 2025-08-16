import React from "react";

interface VirtualKeyboardProps {
  currentKey: string;
}

const VirtualKeyboard: React.FC<VirtualKeyboardProps> = ({ currentKey }) => {
  const keyboardLayout = [
    // Row 1
    ["`", "1", "2", "3", "4", "5", "6", "7", "8", "9", "0", "-", "=", "Backspace"],
    // Row 2
    ["Tab", "Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P", "[", "]", "\\"],
    // Row 3
    ["CapsLock", "A", "S", "D", "F", "G", "H", "J", "K", "L", ";", "'", "Enter"],
    // Row 4
    ["Shift", "Z", "X", "C", "V", "B", "N", "M", ",", ".", "/", "Shift"],
    // Row 5 (spacebar row)
    ["Ctrl", "Alt", " ", "Alt", "Ctrl"],
  ];

  // key widths
  const getKeyWidth = (key: string) => {
    switch (key) {
      case "Backspace":
        return "w-28";
      case "Tab":
        return "w-20";
      case "CapsLock":
        return "w-24";
      case "Enter":
        return "w-24";
      case "Shift":
        return "w-28";
      case " ":
        return "w-80"; // big spacebar
      case "Ctrl":
      case "Alt":
        return "w-20";
      default:
        return "w-14"; // normal key
    }
  };

  return (
    <div className="w-full max-w-5xl p-4 bg-transparent rounded-lg">
      {keyboardLayout.map((row, rowIndex) => (
        <div key={rowIndex} className="flex justify-center my-1">
          {row.map((key) => {
            const isActive =
              currentKey.toLowerCase() === key.toLowerCase() ||
              (key === " " && currentKey === " ");

            return (
              <div
                key={key}
                className={`h-14 ${getKeyWidth(key)} flex items-center justify-center rounded-md border border-gray-500 text-white font-semibold mx-1 shadow-md transition-all duration-100
                  ${isActive ? "bg-blue-500 text-white scale-105" : "bg-gray-800"}
                `}
              >
                {key === " " ? "␣" : key}
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
};

export default VirtualKeyboard;
