"use client";

import { useEffect, useState } from "react";

export default function InvestCursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [hovering, setHovering] = useState(false);
  const [clicked, setClicked] = useState(false); // NEW

  useEffect(() => {
    // Move cursor
    const handleMove = (e) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    // Detect hover on clickable elements
    const handleOver = (e) => {
      if (e.target.closest("a, button, [data-cursor='hover'], .cursor-hover")) {
        setHovering(true);
      }
    };

    const handleOut = (e) => {
      if (e.target.closest("a, button, [data-cursor='hover'], .cursor-hover")) {
        setHovering(false);
      }
    };

    // Detect click
    const handleDown = () => setClicked(true);
    const handleUp = () => setClicked(false);

    window.addEventListener("mousemove", handleMove);
    document.addEventListener("mouseover", handleOver);
    document.addEventListener("mouseout", handleOut);
    window.addEventListener("mousedown", handleDown);
    window.addEventListener("mouseup", handleUp);

    return () => {
      window.removeEventListener("mousemove", handleMove);
      document.removeEventListener("mouseover", handleOver);
      document.removeEventListener("mouseout", handleOut);
      window.removeEventListener("mousedown", handleDown);
      window.removeEventListener("mouseup", handleUp);
    };
  }, []);

  return (
    <div
      className={`invest-cursor 
        ${hovering ? "invest-cursor-hover" : ""} 
        ${clicked ? "invest-cursor-click" : ""}`}
      style={{
        left: position.x,
        top: position.y,
      }}
    />
  );
}
