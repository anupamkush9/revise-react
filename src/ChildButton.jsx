// // Child component
// export const ChildButton = ({ onClick, label }) => {
//   console.log(`${label} rendered!`);
//   return <button onClick={onClick}>{label}</button>;
// };



import React, { useState } from 'react';

// Child component wrapped with React.memo to prevent unnecessary re-renders
export const ChildButton = React.memo(({ onClick, label }) => {
  console.log(`${label} rendered!`);
  return <button onClick={onClick}>{label}</button>;
});