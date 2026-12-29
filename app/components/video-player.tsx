"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Icon } from "./icons";

type Player = {
  mute(): void;
  unMute(): void;
  isMuted(): boolean;
  pauseVideo(): void;
  playVideo(): void;
  destroy(): void;
  getIframe(): HTMLIFrameElement;
  getPlayerState(): number;
};
type Ready = { target: Player };
type Youtube = {
  Player: new (
    el: HTMLElement,
    opts: {
      videoId: string;
      width: string;
      height: string;
      playerVars: Record<string, number | string>;
      events: {
        onReady: (e: Ready) => void;
        onStateChange: (e: Ready & { data: number }) => void;
        onError: () => void;
        onAutoplayBlocked: () => void;
      };
    },
  ) => Player;
};
type Host = Window & { YT?: Youtube; onYouTubeIframeAPIReady?: () => void };
let api: Promise<Youtube> | undefined;

function loadPlayer() {
  const host = window as Host;
  if (host.YT?.Player) return Promise.resolve(host.YT);
  if (!api) {
    api = new Promise<Youtube>((resolve, reject) => {
      const previous = host.onYouTubeIframeAPIReady;
      const script = document.createElement("script");
      const fail = () => {
        script.remove();
        clearTimeout(timer);
        host.onYouTubeIframeAPIReady = previous;
        reject(Error("VIDEO_UNAVAILABLE"));
      };
      const timer = window.setTimeout(fail, 12000);
      host.onYouTubeIframeAPIReady = () => {
        if (!host.YT?.Player) return fail();
        clearTimeout(timer);
        resolve(host.YT);
        previous?.();
      };
      script.onerror = fail;
      script.src = "https://www.youtube.com/iframe_api";
      document.head.appendChild(script);
    }).catch((e) => {
      api = undefined;
      throw e;
    });
  }
  return api;
}
// The most visible film owns autoplay. Explicit playback takes priority over adjacent tiles.
type Candidate = { ratio: number; distance: number; eligible: boolean; start: () => void; pause: () => void };
const candidates = new Set<Candidate>();
let current: Candidate | undefined;
let requested: Candidate | undefined;
function reconcile() {
  const visible = [...candidates].filter((c) => c.ratio >= 0.52 && c.eligible);
  if (requested && requested.ratio < 0.25) requested = undefined;
  const best = visible.sort((a, b) => b.ratio - a.ratio || a.distance - b.distance)[0];
  const next = document.hidden
    ? undefined
    : (requested ??
      (current && current.ratio >= 0.36 && current.eligible && (!best || best.ratio - current.ratio < 0.18)
        ? current
        : best));
  if (current === next) return;
  const old = current;
  current = next;
  old?.pause();
  next?.start();
}
type Props = { id: string; title: string; start?: number };
export default function VideoPlayer(props: Props) {
  return <PlayerView key={props.id} {...props} />;
}
function PlayerView({ id, title, start = 0 }: Props) {
  const stage = useRef<HTMLDivElement>(null);
  const mount = useRef<HTMLDivElement>(null);
  const control = useRef<{ play: () => void; mute: () => void } | null>(null);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [blocked, setBlocked] = useState(false);
  const [delayed, setDelayed] = useState(false);
  useEffect(() => {
    const box = stage.current,
      container = mount.current;
    if (!box || !container) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const dataSaver = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    let player: Player | undefined;
    let alive = true,
      started = false,
      loaded = false,
      held = false,
      systemPause = false,
      explicit = false;
    let timeout: number | undefined;
    let slow: number | undefined;
    const clearDelay = () => {
      clearTimeout(slow);
      setDelayed(false);
    };
    const expectPlayback = () => {
      clearTimeout(slow);
      slow = window.setTimeout(() => {
        if (alive && current === active && !held) setDelayed(true);
      }, 9500);
    };
    const fail = () => {
      if (!alive) return;
      clearTimeout(timeout);
      clearDelay();
      setFailed(true);
      setReady(false);
      active.eligible = false;
      if (requested === active) requested = undefined;
      if (current === active) current = undefined;
      player?.destroy();
      player = undefined;
      loaded = false;
      reconcile();
    };
    function pause() {
      explicit = false;
      clearDelay();
      if (loaded && player) {
        systemPause = true;
        player.mute();
        player.pauseVideo();
        setMuted(true);
        setPlaying(false);
      }
    }
    function play() {
      if (current !== active || held || document.hidden || active.ratio < 0.25) return;
      if (!loaded || !player) {
        void prepare();
        return;
      }
      systemPause = false;
      if (!explicit) {
        player.mute();
        setMuted(true);
      }
      expectPlayback();
      player.playVideo();
    }
    const active: Candidate = {
      ratio: 0,
      distance: Infinity,
      eligible: !reduced.matches && !dataSaver,
      start: play,
      pause,
    };
    async function prepare() {
      if (started) return;
      started = true;
      try {
        const yt = await loadPlayer();
        if (!alive) return;
        const child = document.createElement("div");
        container?.replaceChildren(child);
        timeout = window.setTimeout(fail, 15000);
        player = new yt.Player(child, {
          videoId: id,
          width: "100%",
          height: "100%",
          playerVars: {
            autoplay: 0,
            playsinline: 1,
            controls: 1,
            rel: 0,
            enablejsapi: 1,
            start,
            origin: location.origin,
          },
          events: {
            onReady: ({ target }) => {
              if (!alive || !player) return;
              clearTimeout(timeout);
              loaded = true;
              target.getIframe().title = title;
              target.mute();
              setReady(true);
              play();
            },
            onAutoplayBlocked: () => {
              if (alive && current === active) {
                clearDelay();
                setBlocked(true);
                setPlaying(false);
                held = true;
              }
            },
            onError: fail,
            onStateChange: ({ data, target }) => {
              if (!alive || !loaded) return;
              if (data === 1) {
                if (document.hidden || active.ratio < 0.25) {
                  pause();
                  return;
                }
                if (current !== active) {
                  if (systemPause && target.getPlayerState() !== 1) {
                    pause();
                    return;
                  }
                  requested = active;
                  const old = current;
                  current = active;
                  old?.pause();
                }
                clearDelay();
                held = false;
                systemPause = false;
                setBlocked(false);
                setPlaying(true);
                setMuted(target.isMuted());
              } else if (data === 2 || data === 0) {
                clearDelay();
                if (!systemPause && current === active) held = true;
                setPlaying(false);
              }
            },
          },
        });
      } catch {
        fail();
      }
    }
    const controls = {
      play() {
        if (loaded && player?.getPlayerState() === 1) {
          held = true;
          systemPause = false;
          player.pauseVideo();
          return;
        }
        explicit = true;
        held = false;
        systemPause = false;
        requested = active;
        if (current === active) play();
        else reconcile();
      },
      mute() {
        if (!loaded || !player) return;
        if (player.isMuted()) player.unMute();
        else player.mute();
        setMuted(player.isMuted());
      },
    };
    control.current = controls;
    candidates.add(active);
    const observer = new IntersectionObserver(
      ([entry]) => {
        const rect = entry.boundingClientRect;
        active.distance = Math.abs((rect.top + rect.bottom - innerHeight) / 2);
        active.ratio = entry.isIntersecting
          ? entry.intersectionRect.height / Math.max(1, Math.min(rect.height, innerHeight))
          : 0;
        if (!entry.isIntersecting) explicit = false;
        reconcile();
      },
      { threshold: [0, 0.1, 0.25, 0.36, 0.52, 0.7, 0.9, 1] },
    );
    observer.observe(box);
    const visibility = () => {
      if (document.hidden) explicit = false;
      reconcile();
    };
    const motion = () => {
      active.eligible = !reduced.matches && !dataSaver;
      reconcile();
    };
    document.addEventListener("visibilitychange", visibility);
    reduced.addEventListener("change", motion);
    const ticker = window.setInterval(() => {
      if (loaded && player && current === active && !document.hidden) setMuted(player.isMuted());
    }, 600);
    return () => {
      alive = false;
      clearTimeout(timeout);
      clearTimeout(slow);
      clearInterval(ticker);
      observer.disconnect();
      document.removeEventListener("visibilitychange", visibility);
      reduced.removeEventListener("change", motion);
      control.current = null;
      candidates.delete(active);
      if (current === active) current = undefined;
      if (requested === active) requested = undefined;
      player?.destroy();
      container.replaceChildren();
      reconcile();
    };
  }, [id, start, title]);
  const url = "https://www.youtube.com/watch?v=" + id + (start ? "&t=" + start + "s" : "");
  return (
    <div className="our-player" data-video={id}>
      <div className="our-stage" ref={stage}>
        <div ref={mount} className="video-host" aria-hidden={!ready} />
        {!ready && (
          <div className="video-cover">
            <Image
              src={"/images/media/" + id + ".jpg"}
              alt=""
              unoptimized
              fill
              sizes="(max-width:760px) 100vw, 50vw"
            />
            {failed ? (
              <a href={url} target="_blank" rel="noopener noreferrer">
                YouTube에서 재생 <Icon name="diagonal" />
              </a>
            ) : (
              <button type="button" aria-label={title + " 재생"} onClick={() => control.current?.play()}>
                <Icon name="play" />
              </button>
            )}
          </div>
        )}
      </div>
      {delayed && !failed && (
        <p className="video-wait" role="status">
          영상 로딩이 길어지고 있어요. 아래 YouTube 링크에서 원본을 열 수 있습니다.
        </p>
      )}
      <div className="video-tools">
        {!failed && (
          <button
            type="button"
            onClick={() => control.current?.play()}
            aria-label={title + (playing ? " 일시정지" : " 재생하기")}
          >
            <Icon name={playing ? "pause" : "play"} />
            {playing ? "일시정지" : blocked ? "직접 재생" : "재생"}
          </button>
        )}
        {ready && (
          <button
            type="button"
            onClick={() => control.current?.mute()}
            aria-label={muted ? "소리 켜기" : "음소거"}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
              <path d="M11 4 5 9H2v6h3l6 5z" />
              {muted ? <path d="m16 9 6 6m-6 0 6-6" /> : <path d="M15 8q4 4 0 8M18 5q7 7 0 14" />}
            </svg>
            {muted ? "소리 켜기" : "음소거"}
          </button>
        )}
        <a href={url} target="_blank" rel="noopener noreferrer" aria-label={title + " YouTube에서 보기"}>
          YouTube <Icon name="diagonal" />
        </a>
      </div>
    </div>
  );
}
