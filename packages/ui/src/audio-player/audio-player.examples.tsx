import { useState } from 'react';
import { AudioPlayer } from './audio-player';

export function Example() {
  const [speed, setSpeed] = useState(1);
  return (
    <AudioPlayer
      label="Voice sample"
      src="/sample.m4a"
      playLabel="Play"
      pauseLabel="Pause"
      positionLabel="Position"
      speedLabel="Speed"
      errorMessage="This recording cannot be played."
      speed={speed}
      onSpeedChange={setSpeed}
    />
  );
}
