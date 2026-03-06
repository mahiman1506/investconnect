"use client";

import { MessageSquare } from "lucide-react";

export default function ChatLauncher({ onClick }) {
  return (
    <button
      onClick={onClick}
      className="fixed bottom-6 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-indigo-600 shadow-lg hover:bg-indigo-500"
    >
      <MessageSquare size={22} className="text-white" />
    </button>
  );
}
