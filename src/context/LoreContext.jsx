import React, { createContext, useContext, useState, useMemo } from 'react';
import { CONTINENTS_DATA } from '../data/continents.js';
import { ERAS_DATA } from '../data/eras.js';
import { RUNES_DATA } from '../data/runes.js';

const LoreContext = createContext({
  activeEra: ERAS_DATA[2],
  setActiveEra: () => {},
  selectedContinent: CONTINENTS_DATA[0],
  setSelectedContinent: () => {},
  selectedRune: RUNES_DATA[0],
  setSelectedRune: () => {},
  activeReaderChapterId: null,
  setActiveReaderChapterId: () => {},
});

export const LoreProvider = ({ children }) => {
  const [activeEra, setActiveEra] = useState(ERAS_DATA[2]);
  const [selectedContinent, setSelectedContinent] = useState(CONTINENTS_DATA[0]);
  const [selectedRune, setSelectedRune] = useState(RUNES_DATA[0]);
  const [activeReaderChapterId, setActiveReaderChapterId] = useState(null);

  const value = useMemo(
    () => ({
      activeEra,
      setActiveEra,
      selectedContinent,
      setSelectedContinent,
      selectedRune,
      setSelectedRune,
      activeReaderChapterId,
      setActiveReaderChapterId,
    }),
    [activeEra, selectedContinent, selectedRune, activeReaderChapterId]
  );

  return <LoreContext.Provider value={value}>{children}</LoreContext.Provider>;
};

export const useLoreContext = () => useContext(LoreContext);
