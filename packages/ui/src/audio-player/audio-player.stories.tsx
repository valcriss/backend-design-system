import type { Meta, StoryObj } from '@storybook/react-vite';
import { controlsFromContract, fn } from '../../../../apps/storybook/.storybook/story-controls';
import { AudioPlayer } from './audio-player';
import contract from './audio-player.contract.json';

const meta = {
  title: 'Media/AudioPlayer',
  component: AudioPlayer,
  tags: ['autodocs'],
  args: {
    label: 'Voice sample',
    src: '',
    playLabel: 'Play',
    pauseLabel: 'Pause',
    positionLabel: 'Position',
    speedLabel: 'Speed',
    errorMessage: 'This recording cannot be played.',
    autoPlay: false,
    isDisabled: false,
    onSpeedChange: fn(),
    onTimeChange: fn(),
    onEnded: fn(),
  },
  argTypes: controlsFromContract(contract),
} satisfies Meta<typeof AudioPlayer>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
