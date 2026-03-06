"use client";

export default function BouncingText({ text, className = "" }) {
  return (
    <p className={className}>
      {text.split("").map((char, index) => (
        <span key={index} className="bounce-letter">
          {char === " " ? "\u00A0" : char}
        </span>
      ))}
    </p>
  );
}
