import "./App.css";
import { useState } from "react";

function App() {
  const [text,setText] = useState("Greeting Message");
  const handleButtonClick = (message) => {setText(message)};
  return (
    <div className="App">
      <div className="greeting-container">{text}</div>
      <div className="buttons">
        <button onClick={()=>handleButtonClick("สวัสดี!")}>สวัสดี!</button>
        <button onClick={()=>handleButtonClick("Hi!")}>Hi!</button>
        <button onClick={()=>handleButtonClick("你好!")}>你好!</button>
      </div>
    </div>
  );
}

export default App;
