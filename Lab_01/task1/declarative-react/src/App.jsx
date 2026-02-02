import { useState } from "react";
import "./App.css";

export default function App() {
  const [highlight, setHighlight] = useState(false);

  return (
    <div style={{ padding: 20 }}>
      <button onClick={() => setHighlight(!highlight)}>
        Toggle Highlight
      </button>

      <p className={highlight ? "highlight" : ""}>
        This is a paragraph
      </p>
    </div>
  );
}
