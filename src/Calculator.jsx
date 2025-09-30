import React, { useState } from "react";

const Calculator = () => {
   const [number, setNumber] = useState("");
   const [result, setResult] = useState("");

     const getUintSize = (N) => {
    if (N < 0) return "Use int type for negative numbers";
    let bits = Math.ceil(Math.log2(N + 1));
    let uintBits = Math.ceil(bits / 8) * 8;
    if (uintBits > 256) uintBits = 256;
    return `You need uint${uintBits} to store ${N}`;
  };
  
  const handleCalculate = () => {
    let N = Number(number);
    setResult(getUintSize(N));
  };

   
  return (
      <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Solidity Uint Calculator</h1>
      <input
        type="number"
        value={number}
        onChange={(e) => setNumber(e.target.value)}
        placeholder="Enter a number"
        style={{ padding: "10px", width: "250px" }}
      />
      <br /><br />
      <button onClick={handleCalculate} style={{ padding: "10px 20px" }}>
        Calculate
      </button>
      <h2>{result}</h2>
    </div>
  )
}

export default Calculator