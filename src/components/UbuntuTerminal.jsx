import React, { useState, useEffect, useRef } from 'react';
import '../styles/global.css';

export default function UbuntuTerminal({ onComplete }) {
  const [lines, setLines] = useState([]);
  const [showPrompt, setShowPrompt] = useState(false);
  const [typedCommand, setTypedCommand] = useState('');
  const endOfTerminalRef = useRef(null);

  const scrollToBottom = () => {
    endOfTerminalRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [lines, typedCommand, showPrompt]);

  const bootSequence = [
    "[  OK  ] Loading Aesthetic Modules...",
    "[  OK  ] Bypassing Requirements...",
    "[  OK  ] Starting Late RCB Protocol..",
    "[  OK  ] Initializing 'Benki 🔥' Subsystems...",
    "[  OK  ] Connecting to College Memories Database...",
    " ",
    "DarshanOS 2026 (Birthday Edition) tty1",
    "darshan-system login: karthik",
    "Password: [**********]",
    "Authentication successful. Welcome to Darshan's Best Day Ever!",
    " ",
    " * Vibe Check:     OUTSTANDING ✨",
    " * Aesthetic:      100% PINTERST PANDA 🐼",
    " * Friendship:     LIFETIME SUBSCRIPTION ❤️",
    " ",
    "Last login: [NR Colony Bus Stop]..."
  ];

  const commandToType = "./initiate_birthday_surprises.sh --max-joy";

  useEffect(() => {
    let delay = 0;
    bootSequence.forEach((line, index) => {
      delay += Math.random() * 200 + 50;
      setTimeout(() => {
        setLines(prev => [...prev, line]);
        if (index === bootSequence.length - 1) {
          setTimeout(() => setShowPrompt(true), 500);
        }
      }, delay);
    });
  }, []);

  useEffect(() => {
    if (showPrompt) {
      let i = 0;
      const interval = setInterval(() => {
        setTypedCommand(commandToType.slice(0, i + 1));
        i++;
        if (i === commandToType.length) {
          clearInterval(interval);
          setTimeout(() => {
            setLines(prev => [...prev, `karthik@darshan-system:~$ ${commandToType}`, " ", "Unwrapping virtual gifts...", "Tuning guitars...", "Setting up the Night Sky...", "Done. Launching the Birthday Experience! 🎉"]);
            setTypedCommand('');
            setShowPrompt(false);
            setTimeout(() => {
              onComplete();
            }, 2500);
          }, 800);
        }
      }, 100);
      return () => clearInterval(interval);
    }
  }, [showPrompt, onComplete]);

  return (
    <div className="ubuntu-terminal">
      <div className="terminal-content">
        {lines.map((line, idx) => (
          <div key={idx} className="terminal-line">{line || '\u00A0'}</div>
        ))}
        {showPrompt && (
          <div className="terminal-line">
            <span className="terminal-prompt">karthik@darshan-system:~$ </span>
            <span className="terminal-typing">{typedCommand}</span>
            <span className="terminal-cursor">█</span>
          </div>
        )}
        <div ref={endOfTerminalRef} />
      </div>
    </div>
  );
}
