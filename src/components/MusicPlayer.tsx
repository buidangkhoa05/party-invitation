import { useEffect, useRef } from 'react';

const ORIGIN = 'https://www.youtube.com';
/** Background level, 0-100 */
const VOLUME = 35;

/**
 * Background music through an off-screen YouTube embed.
 * Mounted after the card is first opened, so autoplay follows the guest's click.
 */
export function MusicPlayer({ videoId, start, playing }: { videoId: string; start: number; playing: boolean }) {
  const frame = useRef<HTMLIFrameElement | null>(null);
  const wanted = useRef(playing);
  wanted.current = playing;

  const send = (message: object) => frame.current?.contentWindow?.postMessage(JSON.stringify(message), ORIGIN);
  const command = (func: string, args: unknown[] = []) => send({ event: 'command', func, args });

  useEffect(() => {
    command(playing ? 'playVideo' : 'pauseVideo');
  }, [playing]);

  const volumeSet = useRef(false);

  // When the song ends, replay from the same point rather than from the intro.
  useEffect(() => {
    const onMessage = (e: MessageEvent) => {
      if (e.origin !== ORIGIN || e.source !== frame.current?.contentWindow) return;
      try {
        const state = JSON.parse(e.data).info?.playerState;
        // set once the player is really ready, i.e. it has started playing
        if (state === 1 && !volumeSet.current) {
          volumeSet.current = true;
          command('setVolume', [VOLUME]);
        }
        if (state !== 0 || !wanted.current) return;
      } catch {
        return;
      }
      command('seekTo', [start, true]);
      command('playVideo');
    };
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, [start]);

  return (
    <iframe
      ref={frame}
      title="Nhạc nền"
      aria-hidden="true"
      tabIndex={-1}
      className="pointer-events-none fixed bottom-0 right-0 h-px w-px border-0 opacity-0"
      src={`${ORIGIN}/embed/${videoId}?autoplay=1&enablejsapi=1&playsinline=1&start=${start}`}
      allow="autoplay; encrypted-media"
      referrerPolicy="strict-origin-when-cross-origin"
      onLoad={() => {
        // subscribe to player state updates
        send({ event: 'listening', id: 1 });
        command('setVolume', [VOLUME]);
        // the guest may have muted before the player finished loading
        if (!wanted.current) window.setTimeout(() => command('pauseVideo'), 500);
      }}
    />
  );
}
