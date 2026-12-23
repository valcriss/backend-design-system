import { useEffect, useRef, useState } from 'react';
import { Button } from '../button/button';
import { Slider } from '../slider/slider';
import styles from './audio-player.module.css';

export interface AudioPlayerProps {
  label: string;
  src: string;
  playLabel: string;
  pauseLabel: string;
  positionLabel: string;
  speedLabel: string;
  errorMessage: string;
  speed?: number;
  onSpeedChange?: (speed: number) => void;
  onTimeChange?: (seconds: number) => void;
  onEnded?: () => void;
  autoPlay?: boolean;
  isDisabled?: boolean;
}

const SPEEDS = [0.75, 1, 1.25, 1.5, 1.75, 2];

const clock = (seconds: number) => {
  const total = Number.isFinite(seconds) ? Math.max(0, Math.round(seconds)) : 0;
  return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, '0')}`;
};

export function AudioPlayer({ label, src, playLabel, pauseLabel, positionLabel, speedLabel, errorMessage, speed, onSpeedChange, onTimeChange, onEnded, autoPlay, isDisabled }: AudioPlayerProps) {
  const audio = useRef<HTMLAudioElement>(null);
  const [isPlaying, setPlaying] = useState(false);
  const [position, setPosition] = useState(0);
  const [duration, setDuration] = useState(0);
  const [hasFailed, setFailed] = useState(false);
  const [ownSpeed, setOwnSpeed] = useState(1);
  const rate = speed ?? ownSpeed;

  useEffect(() => {
    setPlaying(false);
    setPosition(0);
    setDuration(0);
    setFailed(false);
  }, [src]);

  useEffect(() => {
    const element = audio.current;
    if (!element) return;
    // Changing the source resets the rate to the default one.
    element.defaultPlaybackRate = rate;
    element.playbackRate = rate;
  }, [rate, src]);

  // A refused start (autoplay rules of the browser) leaves the player paused, ready to be pressed.
  const play = () => void audio.current?.play()?.catch(() => setPlaying(false));

  const seek = (seconds: number) => {
    if (audio.current) audio.current.currentTime = seconds;
    setPosition(seconds);
    onTimeChange?.(seconds);
  };

  const nextSpeed = () => {
    const next = SPEEDS[(SPEEDS.indexOf(rate) + 1) % SPEEDS.length]!;
    setOwnSpeed(next);
    onSpeedChange?.(next);
  };

  return (
    <div className={styles['player']} role="group" aria-label={label}>
      <audio
        ref={audio}
        src={src}
        preload="metadata"
        autoPlay={autoPlay}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onLoadedMetadata={(event) => setDuration(event.currentTarget.duration)}
        onDurationChange={(event) => setDuration(event.currentTarget.duration)}
        onTimeUpdate={(event) => {
          setPosition(event.currentTarget.currentTime);
          onTimeChange?.(event.currentTarget.currentTime);
        }}
        onEnded={() => {
          setPlaying(false);
          onEnded?.();
        }}
        onError={() => setFailed(true)}
      />
      <Button isDisabled={isDisabled || hasFailed} onPress={isPlaying ? () => audio.current?.pause() : play}>
        {isPlaying ? pauseLabel : playLabel}
      </Button>
      <div className={styles['position']}>
        <Slider
          label={positionLabel}
          min={0}
          max={Number.isFinite(duration) && duration > 0 ? duration : 1}
          step={0.1}
          value={position}
          onChange={seek}
          isDisabled={isDisabled || hasFailed}
          formatValue={(seconds) => `${clock(seconds)} / ${clock(duration)}`}
        />
      </div>
      <Button aria-label={`${speedLabel} : ${rate}×`} isDisabled={isDisabled || hasFailed} onPress={nextSpeed}>{`${rate}×`}</Button>
      {hasFailed && <p className={styles['error']} role="alert">{errorMessage}</p>}
    </div>
  );
}
