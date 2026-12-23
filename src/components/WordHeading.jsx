/*
 * WordHeading — word, phonetic spelling, favourite toggle and pronunciation button.
 */

import { useEffect, useRef, useState } from "react";
import { HeartIcon, PlayIcon } from "./Icons";
import Panel from "./Panel";

/* ================= Pronunciation ================= */

const CAN_SPEAK = "speechSynthesis" in window;

/** Pronunciation button; uses the browser's voice when there is no playable recording. */
function PlayButton({ word, audioUrl }) {
  const audioRef = useRef(null);
  const failedRef = useRef(!audioUrl);
  const [isPlaying, setPlaying] = useState(false);
  const [useVoice, setUseVoice] = useState(!audioUrl);

  useEffect(
    () => () => {
      audioRef.current?.pause();
      if (CAN_SPEAK) window.speechSynthesis.cancel();
    },
    [],
  );

  /** Read the word aloud with the built-in speech synthesiser. */
  const speak = () => {
    if (!CAN_SPEAK) return;
    const utterance = new SpeechSynthesisUtterance(word);
    utterance.lang = "en-GB";
    utterance.onstart = () => setPlaying(true);
    utterance.onend = utterance.onerror = () => setPlaying(false);
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utterance);
  };

  /** The recording is blocked or broken: switch to the voice for good. */
  const fallBack = () => {
    if (failedRef.current) return;
    failedRef.current = true;
    setUseVoice(true);
    speak();
  };

  const play = () => {
    if (failedRef.current) return speak();

    if (!audioRef.current) {
      const audio = new Audio(audioUrl);
      audio.onplaying = () => setPlaying(true);
      audio.onended = audio.onpause = () => setPlaying(false);
      audio.onerror = fallBack;
      audioRef.current = audio;
    }

    audioRef.current.currentTime = 0;
    audioRef.current.play().catch((error) => {
      // AbortError only means playback was interrupted
      if (error.name !== "AbortError") fallBack();
    });
  };

  const unavailable = useVoice && !CAN_SPEAK;
  const label = unavailable
    ? "Pronunciation audio unavailable"
    : `Play pronunciation of ${word}${useVoice ? " (computer voice)" : ""}`;

  return (
    <button
      type="button"
      onClick={play}
      disabled={unavailable}
      aria-label={label}
      title={label}
      className={`grid size-(--play) shrink-0 place-items-center rounded-full transition active:scale-95 disabled:cursor-not-allowed disabled:opacity-50 enabled:hover:bg-accent enabled:hover:text-on-accent ${
        isPlaying ? "bg-accent text-on-accent" : "bg-accent-soft text-accent"
      }`}
    >
      <PlayIcon />
    </button>
  );
}

/* ================= Heading ================= */

/** The word, its spelling and the action buttons. */
export default function WordHeading({ word, phonetic, audioUrl, isFavourite, onToggleFavourite }) {
  return (
    <Panel className="flex flex-wrap items-center justify-between gap-4 p-5 sm:p-7">
      <div className="min-w-0">
        <h1
          className={`leading-tight font-bold text-heading wrap-anywhere ${
            word.length > 11 ? "text-2xl sm:text-(length:--fs-word)" : "text-(length:--fs-word)"
          }`}
        >
          {word}
        </h1>
        {phonetic && (
          <p className="mt-1.5 text-(length:--fs-phonetic) leading-[1.3] text-accent wrap-anywhere">{phonetic}</p>
        )}
      </div>

      <div className="flex shrink-0 items-center gap-3">
        <button
          type="button"
          onClick={onToggleFavourite}
          aria-pressed={isFavourite}
          aria-label={`Favourite ${word}`}
          className="grid size-9 place-items-center rounded-full text-icon hover:text-accent aria-pressed:text-accent"
        >
          <HeartIcon filled={isFavourite} />
        </button>
        {(audioUrl || CAN_SPEAK) && <PlayButton key={`${word}:${audioUrl}`} word={word} audioUrl={audioUrl} />}
      </div>
    </Panel>
  );
}
