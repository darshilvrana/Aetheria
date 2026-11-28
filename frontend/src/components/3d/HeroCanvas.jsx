import React from 'react';
import { WorldMapCanvas } from './WorldMapCanvas.jsx';

export function HeroCanvas({ onSelectionChange }) {
  return (
    <div className="absolute inset-0 w-full h-full pointer-events-auto">
      <WorldMapCanvas onSelectionChange={onSelectionChange} />
    </div>
  );
}
