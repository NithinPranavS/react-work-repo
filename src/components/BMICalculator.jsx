import React, { useState } from "react";

function BMICalculator() {
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [bmi, setBmi] = useState("");
  const [status, setStatus] = useState("");
  const getStatus = (bmi) => {
    if (bmi < 18.5) return "Underweight";
    if (bmi < 25) return "Normal Weight";
    if (bmi < 30) return "Overweight";
    return "Obese";
  };
  const calculateBMI = () => {
    const bmiValue = (weight / ((height / 100) ** 2)).toFixed(2);
    setBmi(bmiValue);
    setStatus(getStatus(Number(bmiValue)));
  };
  const calculateAgain = () => {
    setHeight("");
    setWeight("");
    setBmi("");
    setStatus("");
  };
  return (
    <div>
      <h1>BMI Calculator</h1>
      <label>HEIGHT: </label>
      <input type="number"
        onChange={(e) => setHeight(e.target.value)}/>
      <br/><br/>
      <label>WEIGHT: </label>
      <input type="number"
        onChange={(e) => setWeight(e.target.value)}/>
      <br/><br/>
      <button onClick={calculateBMI}>Calculate BMI</button>
      {bmi && (
        <div>
          <h3>Your BMI: {bmi}</h3>
          <h3>Status: {status}</h3>
          <button onClick={calculateAgain}>
            Calculate Again
          </button>
        </div>
      )}
    </div>
  );
}
export default BMICalculator;