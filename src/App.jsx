// WITHOUT useCallback - Child re-renders every time!

import React, { useState, useCallback } from 'react';
import { ChildButton } from './ChildButton';

export default function App() {
  const [count, setCount] = useState(0);
  const [text, setText] = useState('');

  // // ❌ This function is re-created on EVERY render
  // const handleClick = () => {
  //   console.log('Button clicked!');
  // };


  // ✅ Function is memoized - same reference across renders
  const handleClick = useCallback(() => {
    console.log('Button clicked!');
  }, []); // Empty dependencies = never changes


  return (
    <div>
      <input 
        value={text} 
        onChange={(e) => setText(e.target.value)} 
        placeholder="Type something..."
      />
      <button onClick={() => setCount(count + 1)}>
        Count: {count}
      </button>
      
      {/* Child re-renders every time parent renders */}
      <ChildButton onClick={handleClick} label="Click Me" />
    </div>
  );
}

// Every keystroke or count change causes "Click Me rendered!" in console
// because handleClick is a NEW function each time!