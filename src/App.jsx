import "./App.css";
import { useState } from "react";

function App() {

  const [message, setMessage] = useState("Greeting Message");
  
  const handleThaiGreeting = () => {
    setMessage("สวัสดี!")
  }

  const handleEngGreeting = () => {
    setMessage("Hi!")
  }

  const handleChineseMessage = () => {
    setMessage("你好!")
  }
  return (
    <div className="App">
      <div className="greeting-container">{message}</div>
      <div className="buttons">
        <button onClick={handleThaiGreeting}>สวัสดี!</button>
        <button onClick={handleEngGreeting}>Hi!</button>
        <button onClick={handleChineseMessage}>你好!</button>
      </div>
    </div>
  );
}

export default App;
