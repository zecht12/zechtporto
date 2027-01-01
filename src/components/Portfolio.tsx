"use client";

import { useEffect, useRef, useState } from "react";
import { Contact } from "./Contact";
import { Experience } from "./Experience";
import { useProjectHistory, useIsStage } from "./hooks";
import { ListView } from "./ListView";
import { Navbar } from "./Navbar";
import { Stage } from "./Stage";
import { Ticker } from "./Ticker";

export default function Portfolio() {
  const capture = useRef<() => void>(() => {});
  const { openId, open, close } = useProjectHistory(() => capture.current());
  const [step, setStep] = useState(0);
  const isStage = useIsStage();

  useEffect(() => {
    if (!openId) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [openId, close]);

  // Rotating a tablet swaps layouts; close rather than carry a half-state across.
  const layout = useRef(isStage);
  useEffect(() => {
    if (layout.current !== isStage) {
      layout.current = isStage;
      document.documentElement.classList.remove("is-locked");
      close();
    }
  }, [isStage, close]);

  return (
    <>
      <Navbar step={isStage ? step : 0} hidden={openId !== null} />
      <main>
        <Stage step={step} onStep={setStep} openId={openId} onOpen={open} onClose={close} capture={capture} />
        <ListView openId={openId} onOpen={open} onClose={close} />
        <div id="after-projects" className="relative" inert={openId !== null}>
          <Ticker />
          <Experience />
          <Contact />
        </div>
      </main>
    </>
  );
}
