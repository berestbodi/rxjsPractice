import { useState } from "react";
import "./App.css";
import { RxSmartCounter } from "./components/Counters/Counter";
import ClickCounter from "./components/Counters/ClickCounter";

function App() {
  const [showCounter, setShowCounter] = useState(true);

  return (
    <div style={{ padding: "50px" }}>
      <button onClick={() => setShowCounter(!showCounter)}>
        {showCounter ? "Видалити лічильник" : "Показати лічильник"}
      </button>
      <hr />
      {showCounter ? <RxSmartCounter /> : <p>Лічильник видалено</p>}
      <ClickCounter />
    </div>
  );
}

export default App;
