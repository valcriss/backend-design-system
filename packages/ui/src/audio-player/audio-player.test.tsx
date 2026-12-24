import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import axe from 'axe-core';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { AudioPlayer } from './audio-player';
import { Example } from './audio-player.examples';

const labels = { label: 'Sample', playLabel: 'Play', pauseLabel: 'Pause', positionLabel: 'Position', speedLabel: 'Speed', errorMessage: 'Cannot be played.' };

describe('AudioPlayer', () => {
  afterEach(() => vi.restoreAllMocks());

  it('renders the example without accessibility violations', async () => {
    const { container } = render(<Example />);
    const result = await axe.run(container, { rules: { 'color-contrast': { enabled: false } } });
    expect(result.violations).toEqual([]);
  });

  it('plays, pauses and shows the elapsed time', async () => {
    const play = vi.spyOn(HTMLMediaElement.prototype, 'play').mockResolvedValue();
    const pause = vi.spyOn(HTMLMediaElement.prototype, 'pause').mockImplementation(() => {});
    const onTimeChange = vi.fn();
    const { container } = render(<AudioPlayer {...labels} src="/a.m4a" onTimeChange={onTimeChange} />);
    const audio = container.querySelector('audio')!;
    await userEvent.click(screen.getByRole('button', { name: 'Play' }));
    expect(play).toHaveBeenCalled();
    fireEvent.play(audio);
    await userEvent.click(screen.getByRole('button', { name: 'Pause' }));
    expect(pause).toHaveBeenCalled();
    Object.defineProperty(audio, 'duration', { value: 75, configurable: true });
    fireEvent.loadedMetadata(audio);
    fireEvent.change(screen.getByRole('slider'), { target: { value: '5' } });
    expect(screen.getByRole('status')).toHaveTextContent('0:05 / 1:15');
    expect(onTimeChange).toHaveBeenLastCalledWith(5);
  });

  it('goes through the speeds and says when the file is broken', async () => {
    const onSpeedChange = vi.fn();
    const { container } = render(<AudioPlayer {...labels} src="/a.m4a" onSpeedChange={onSpeedChange} />);
    await userEvent.click(screen.getByRole('button', { name: 'Speed : 1×' }));
    expect(onSpeedChange).toHaveBeenCalledWith(1.25);
    expect(container.querySelector('audio')!.playbackRate).toBe(1.25);
    fireEvent.error(container.querySelector('audio')!);
    expect(screen.getByRole('alert')).toHaveTextContent('Cannot be played.');
  });
});
