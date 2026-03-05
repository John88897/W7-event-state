import React from "react";
import { useState } from "react";
function App() {
  /* You will need to use a boolean state to manage the weather */
  const [isRaining, setIsRaining] =useState(0);

  function onSunClick() {
    // Complete this code when we click on Sunny Time
    setIsRaining(0);
  }

  function onRainClick() {
    // Complete this code when we click on Sunny Time
    setIsRaining(1);
  }

  function getTitle() {
    // This function manage the H1 text, depending on the weather
    if(isRaining === 1){
      return `RAIN TIME!`;
    }else{
      return `SUN TIME!`;
    };

  }

  function getBackgroundColor() {
    // This function manage the main class value, depending on the weather
    if(isRaining === 1){
      return `rainy time`;
    }else{
      return `sunny time`;
    };
  }

  return (
    <main className={getBackgroundColor()}>
      <h1>{getTitle()}</h1>
      <button onClick={onSunClick}>Sunny Time</button>
      <button onClick={onRainClick}>Rain Time</button>
    </main>
  );
}

export default App;
