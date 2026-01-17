import { useRef, useState } from "react";
import "../App.css";
import generatePrompt from "../prompt";
import { Atom } from "react-loading-indicators";
import {toast } from 'react-toastify';

export default function Home() {
  const [isActive, setIsActive] = useState(false);
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [listening, setListening] = useState(false);
  const [loading, setLoading] = useState(false);

  const recognitionRef = useRef(null);

  const handleGo = async () => {
    if (!input.trim()) return;

    setLoading(true);
    setIsActive(true);
    setOutput("Generating...");

    try {
      const improvedPrompt = await generatePrompt(input);
      setOutput(improvedPrompt);
    } catch (err) {
      console.error(err);
      setOutput("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const handleClear = () => {
    setInput("");
    setOutput("");
    setIsActive(false);
    setLoading(false);
  };

  const handleCopy = async () => {
    if (!output) return;
    await navigator.clipboard.writeText(output);
    toast("Copied");
  };

  const handleDictate = () => {
    if (!("webkitSpeechRecognition" in window)) return;

    if (!recognitionRef.current) {
      const recognition = new window.webkitSpeechRecognition();
      recognition.continuous = true;
      recognition.interimResults = true;
      recognition.lang = "en-US";

      recognition.onresult = (event) => {
        let transcript = "";
        for (let i = event.resultIndex; i < event.results.length; i++) {
          transcript += event.results[i][0].transcript;
        }
        setInput(transcript);
      };

      recognition.onend = () => {
        setListening(false);
      };

      recognitionRef.current = recognition;
    }

    if (!listening) {
      recognitionRef.current.start();
      setListening(true);
    } else {
      recognitionRef.current.stop();
      setListening(false);
    }
  };

  return (
    <main className="main">
      <div className="answer">Give Prompt :</div>

      <textarea
        id="prompt-input"
        className="prompt-input"
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />

      <div className="btns-one">
        <button className="go" onClick={handleGo}>Go</button>
        <button className="clear" onClick={handleClear}>Clear</button>
        <button className="dictate" onClick={handleDictate}>
          {listening ? "Stop" : "Dictate"}
        </button>
      </div>

      {loading && <Atom color="#32cd32" size="medium" />}

      <div className={`output ${isActive ? "active" : ""}`}>
        <textarea
          id="prompt-output"
          className="prompt-output"
          value={output}
          readOnly
        />
        <button className="copy" onClick={handleCopy}>Copy</button>
      </div>
    </main>
  );
}
