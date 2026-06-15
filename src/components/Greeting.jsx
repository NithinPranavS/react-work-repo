import React from "react";

function Greeting() {
  const hour = new Date().getHours();

  function getGreeting() {
    if (hour < 12) return "Good Morning!";
    if (hour < 17) return "Good Afternoon!";
    if (hour < 21) return "Good Evening!";
    return "Good Night!";
  }

  return <h1>{getGreeting()}</h1>;
}

export default Greeting;