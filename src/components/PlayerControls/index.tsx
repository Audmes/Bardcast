import { Play, Pause, Square } from 'lucide-react';
import './styles.scss';

interface PlayerControlsProps {
  isSpeaking: boolean;
  isPaused: boolean;
  onPlay: () => void;
  onPause: () => void;
  onStop: () => void;
}

export function PlayerControls({
  isSpeaking,
  isPaused,
  onPlay,
  onPause,
  onStop,
}: PlayerControlsProps) {
  return (
    <section className="player-controls" aria-label="Contrôles de lecture">
      <button
        type="button"
        onClick={onPlay}
        className="player-controls__button player-controls__button--primary"
      >
        <Play size={18} />
        {isPaused ? 'Reprendre' : 'Lire'}
      </button>

      <button
        type="button"
        onClick={onPause}
        disabled={!isSpeaking || isPaused}
        className="player-controls__button"
      >
        <Pause size={18} />
        Pause
      </button>

      <button
        type="button"
        onClick={onStop}
        disabled={!isSpeaking && !isPaused}
        className="player-controls__button"
      >
        <Square size={18} />
        Stop
      </button>
    </section>
  );
}
