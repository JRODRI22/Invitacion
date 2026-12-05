import { useEffect, useRef, useState } from "react";
import { invitation } from "./config/invitation";
import { useAutoScroll } from "./hooks/useAutoScroll";
import { useMusic } from "./hooks/useMusic";

import { Hero } from "./components/invitation/Hero";
import { Welcome } from "./components/invitation/Welcome";
import { TrainerCard } from "./components/invitation/TrainerCard";
import { AgeHighlight } from "./components/invitation/AgeHighlight";
import { Gallery } from "./components/invitation/Gallery";
import { EventDetails } from "./components/invitation/EventDetails";
import { Countdown } from "./components/invitation/Countdown";
import { Location } from "./components/invitation/Location";
import { Tips } from "./components/invitation/Tips";
import { RSVP } from "./components/invitation/RSVP";
import { Closing } from "./components/invitation/Closing";

import { GifSticker } from "./components/ui/GifSticker";
import { SectionDivider } from "./components/ui/SectionDivider";
import { MusicButton } from "./components/ui/MusicButton";
import { Lightning } from "./components/ui/Lightning";
import { ScrollController } from "./components/ui/ScrollController";

/** closed → opening (animación de la Pokébola) → revealed (portada se desvanece) → done */
type Phase = "closed" | "opening" | "revealed" | "done";

export default function App() {
  const [phase, setPhase] = useState<Phase>("closed");
  const opened = phase === "revealed" || phase === "done";

  const barRef = useRef<HTMLDivElement>(null);
  const heroMusic = useMusic(invitation.music.enabled, invitation.music.heroVideoId, "hero");
  const bodyMusic = useMusic(invitation.music.enabled, invitation.music.invitationVideoId, "body");
  const userPaused = useRef(false);
  const music = opened
    ? {
        ...bodyMusic,
        toggle: () => {
          userPaused.current = bodyMusic.playing;
          bodyMusic.toggle();
        },
      }
    : heroMusic;
  const autoScroll = useAutoScroll(opened);

  const handleOpen = () => {
    if (phase !== "closed") return;
    setPhase("opening");
    heroMusic.start();
    window.setTimeout(() => window.dispatchEvent(new Event("pika-strike")), 900);
    window.setTimeout(() => window.dispatchEvent(new Event("pika-strike")), 1800);
    window.setTimeout(() => setPhase("revealed"), 2300);
    window.setTimeout(() => setPhase("done"), 3100);
  };

  /* Los navegadores bloquean audio sin gesto: el primer toque en cualquier parte de la portada activa la música */
  useEffect(() => {
    if (!invitation.music.enabled) return;
    const first = (e: Event) => {
      if ((e.target as HTMLElement | null)?.closest("[data-music-btn]")) return;
      heroMusic.start();
      window.removeEventListener("pointerdown", first);
    };
    window.addEventListener("pointerdown", first);
    return () => window.removeEventListener("pointerdown", first);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* Al abrir: la canción de la portada se apaga y empieza la de lectura.
     Si el navegador la bloquea, el siguiente toque o scroll con el dedo la activa. */
  useEffect(() => {
    if (!opened || !invitation.music.enabled) return;
    heroMusic.pause();
    bodyMusic.start();
    const retry = () => {
      if (!userPaused.current) bodyMusic.start();
    };
    window.addEventListener("pointerdown", retry);
    window.addEventListener("touchstart", retry, { passive: true });
    const stop = window.setTimeout(() => {
      window.removeEventListener("pointerdown", retry);
      window.removeEventListener("touchstart", retry);
    }, 20000);
    return () => {
      window.clearTimeout(stop);
      window.removeEventListener("pointerdown", retry);
      window.removeEventListener("touchstart", retry);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [opened]);

  useEffect(() => {
    if (opened) autoScroll.start();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [opened]);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (barRef.current) barRef.current.style.width = `${max > 0 ? (window.scrollY / max) * 100 : 0}%`;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <Lightning />
      <div ref={barRef} className="progress" aria-hidden="true" />
      {phase !== "done" && (
        <Hero onOpen={handleOpen} opening={phase !== "closed"} leaving={phase === "revealed"} />
      )}

      <main
        className={`relative ${opened ? "animate-content-enter" : "h-screen overflow-hidden"}`}
        aria-hidden={!opened}
      >
        <div className="paper-letter mx-auto my-6 w-full max-w-xl px-6 py-10 sm:my-10 sm:px-10 sm:py-14">
          <Welcome />
          <TrainerCard />
          <AgeHighlight />
          <Gallery />
          <SectionDivider />
          <EventDetails />
          <Countdown />
          <Location />
          <Tips />
          <SectionDivider />
          <GifSticker id={invitation.gifs.run} size={260} className="mx-auto mb-8" />
          <RSVP />
        </div>

        <Closing />
      </main>

      <MusicButton music={music} />
      {opened && (
        <>
          <ScrollController active={autoScroll.active} onToggle={autoScroll.toggle} />
          <div
            className="scroll-hint pointer-events-none fixed bottom-16 left-1/2 z-40 -translate-x-1/2 text-center"
            aria-hidden="true"
          >
            <p className="font-display text-xs font-bold uppercase tracking-[0.3em] text-ink">
              {invitation.texts.scrollHint}
            </p>
            <p className="mt-1 text-base text-ink">↓</p>
          </div>
        </>
      )}
    </>
  );
}
