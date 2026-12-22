import type { VoicePreset } from '../../data/voices';
import './styles.scss';

interface VoiceDirectoryProps {
  presets: VoicePreset[];
  activePresetId: string;
  onSelectPreset: (preset: VoicePreset) => void;
}

export function VoiceDirectory({
  presets,
  activePresetId,
  onSelectPreset,
}: VoiceDirectoryProps) {
  return (
    <section className="voice-directory" aria-label="Répertoire de voix">
      {presets.map((preset) => {
        const isActive = preset.id === activePresetId;
        const className = isActive
          ? 'voice-directory__card voice-directory__card--active'
          : 'voice-directory__card';

        return (
          <button
            key={preset.id}
            type="button"
            onClick={() => onSelectPreset(preset)}
            className={className}
          >
            <div>
              <span className="voice-directory__title">{preset.label}</span>
              <span className="voice-directory__role">({preset.role})</span>
            </div>
            <p className="voice-directory__description">{preset.description}</p>
            <div className="voice-directory__meta">
              Vitesse : {preset.rate} · Hauteur : {preset.pitch} · {preset.tags.join(', ')}
            </div>
          </button>
        );
      })}
    </section>
  );
}
