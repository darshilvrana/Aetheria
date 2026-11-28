import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';
import { audioSynth } from '../utils/audioSynth.js';

const AudioContext = createContext({
  isMuted: false,
  toggleMute: () => {},
  playHover: () => {},
  playClick: () => {},
  playThunder: () => {},
  volume: 0.5,
  setVolume: () => {},
});

export const AudioProvider = ({ children }) => {
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(0.5);

  useEffect(() => {
    audioSynth.toggleAmbient(!isMuted);
  }, [isMuted]);

  const toggleMute = useCallback(() => {
    setIsMuted((prev) => !prev);
  }, []);

  const playHover = useCallback(() => {
    if (!isMuted) audioSynth.playHoverChime();
  }, [isMuted]);

  const playClick = useCallback(() => {
    if (!isMuted) audioSynth.playRuneActivate();
  }, [isMuted]);

  const playThunder = useCallback(() => {
    if (!isMuted) audioSynth.playThunder();
  }, [isMuted]);

  const value = useMemo(
    () => ({
      isMuted,
      toggleMute,
      playHover,
      playClick,
      playThunder,
      volume,
      setVolume,
    }),
    [isMuted, toggleMute, playHover, playClick, playThunder, volume]
  );

  return <AudioContext.Provider value={value}>{children}</AudioContext.Provider>;
};

export const useAudioContext = () => useContext(AudioContext);
