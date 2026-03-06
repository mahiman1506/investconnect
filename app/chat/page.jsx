"use client";

import { useState } from "react";
import ChatWidgetUI from "../components/chat/ChatWidgetUI";
import ChatLauncher from "../components/chat/ChatLauncher";

export default function Chat() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {open && <ChatWidgetUI onClose={() => setOpen(false)} />}
      {!open && <ChatLauncher onClick={() => setOpen(true)} />}
    </>
  );
}
