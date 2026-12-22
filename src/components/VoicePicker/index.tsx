/**
 * Props du composant de sélection de voix système.
 */
export interface VoicePickerProps {
  /** Liste des voix fournies par le navigateur / système d'exploitation (Web Speech API). */
  voices: SpeechSynthesisVoice[];
  /** Identifiant unique (`voiceURI`) de la voix actuellement sélectionnée. Chaîne vide = mode auto. */
  selectedVoiceURI: string;
  /** Callback déclenché lorsque l'utilisateur change de voix dans la liste déroulante. */
  onChangeVoice: (voiceURI: string) => void;
  /** Désactive le sélecteur (utile pendant une lecture en cours ou un chargement). */
  disabled?: boolean;
}

/**
 * Formate le libellé affiché pour une voix dans le menu déroulant.
 * Isolé dans un helper pour garder le JSX lisible.
 */
function formatVoiceLabel(voice: SpeechSynthesisVoice): string {
  const originTag = voice.localService ? ' • locale' : '';
  return `${voice.name} (${voice.lang})${originTag}`;
}

/**
 * Sélecteur de voix basé uniquement sur les voix natives du navigateur / OS.
 */
export function VoicePicker({
  voices,
  selectedVoiceURI,
  onChangeVoice,
  disabled = false,
}: VoicePickerProps) {
  const hasVoices = voices.length > 0;

  return (
    <div className="voice-picker">
      <label className="voice-picker__label" htmlFor="bardcast-voice-select">
        Voix utilisée
      </label>

      <select
        id="bardcast-voice-select"
        className="voice-picker__select"
        value={selectedVoiceURI}
        disabled={disabled || !hasVoices}
        onChange={(event) => onChangeVoice(event.target.value)}
      >
        {/* Valeur vide : laisse App / speechService choisir la voix selon le preset actif */}
        <option value="">Auto (selon le préréglage)</option>

        {hasVoices ? (
          <optgroup label="Voix du navigateur / système">
            {voices.map((voice) => (
              <option key={voice.voiceURI} value={voice.voiceURI}>
                {formatVoiceLabel(voice)}
              </option>
            ))}
          </optgroup>
        ) : (
          <option value="" disabled>
            Aucune voix système détectée
          </option>
        )}
      </select>
    </div>
  );
}