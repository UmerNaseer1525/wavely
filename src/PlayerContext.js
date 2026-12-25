import { createContext, useContext, useEffect, useState } from 'react';
import { useAudioPlayer, useAudioPlayerStatus, setAudioModeAsync } from 'expo-audio';
import { streamUrl } from './lib/audius';

const Ctx = createContext(null);
export const usePlayer = () => useContext(Ctx);

export function PlayerProvider({ children }) {
  const player = useAudioPlayer(null, { updateInterval: 500 });
  const status = useAudioPlayerStatus(player);
  const [queue, setQueue] = useState([]);
  const [index, setIndex] = useState(0);
  const track = queue[index];

  useEffect(() => {
    setAudioModeAsync({ playsInSilentMode: true, shouldPlayInBackground: true, interruptionMode: 'doNotMix' });
  }, []);

  useEffect(() => {
    if (!track) return;
    player.replace({ uri: streamUrl(track.id) });
    player.setActiveForLockScreen(true, { title: track.title, artist: track.artist, artworkUrl: track.art });
    player.play();
  }, [track]);

  const next = () => setIndex((i) => Math.min(i + 1, queue.length - 1));
  useEffect(() => { if (status.didJustFinish) next(); }, [status.didJustFinish]);

  const value = {
    track, status, next,
    play: (list, i) => { setQueue([...list]); setIndex(i); },
    previous: () => setIndex((i) => Math.max(i - 1, 0)),
    toggle: () => (status.playing ? player.pause() : player.play()),
    seek: (fraction) => player.seekTo(fraction * status.duration),
  };
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
