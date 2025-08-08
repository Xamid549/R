import React, { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [randomNumber, setRandomNumber] = useState(0);
  const [currentDate, setCurrentDate] = useState("");

  useEffect(() => {
    const setThemeBasedOnTime = () => {
      const hour = new Date().getHours();
      setIsDarkMode(hour >= 18 || hour < 6);
    };

    setThemeBasedOnTime();
    const themeInterval = setInterval(setThemeBasedOnTime, 60000);

    return () => clearInterval(themeInterval);
  }, []);

  useEffect(() => {
    generateRandom();
    updateDate();

    const dateInterval = setInterval(updateDate, 60000); 
    return () => clearInterval(dateInterval);
  }, []);

  const generateRandom = () => {
    const n = Math.floor(Math.random() * 101); 
    setRandomNumber(n);
  };

  const updateDate = () => {
    const now = new Date();
    const formatted = now.toLocaleDateString(); 
    setCurrentDate(formatted);
  };

  return (
    <div className={isDarkMode ? "dark" : "light"}>
      <div className={`container ${isDarkMode ? "dark" : "light"}`}>
        <p>
          Hello my name is <a href="#">Xamid</a>
        </p>
        <p>
          This is the day: <a href="#">{currentDate}</a>
        </p>
        <p>A random number from 0 to 100:</p>
        <div className="number">{randomNumber}</div>

        
      </div>
    </div>
  );
}

export default App;
