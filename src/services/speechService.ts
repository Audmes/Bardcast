import type { VoicePreset } from '../data/voices';

/**
 * Options de lecture passées à `speakText`.
 */
export interface SpeakTextOptions {
  /** Identifiant (`voiceURI`) d'une voix choisie manuellement dans l'UI. */
  selectedVoiceURI?: string;
  /** Callback déclenché si la synthèse vocale échoue. */
  onError?: (message: string) => void;
}

/**
 * Retourne les voix installées sur le système ou exposées par le navigateur
 * via la Web Speech API.
 */
export function getAvailableSystemVoices(): SpeechSynthesisVoice[] {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return [];
  }

  return window.speechSynthesis.getVoices();
}

/**
 * S'abonne au chargement asynchrone des voix du navigateur et retourne
 * une fonction de nettoyage à appeler au démontage du composant.
 */
export function subscribeToVoicesChanged(onVoicesChanged: () => void): () => void {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return () => {};
  }

  const synth = window.speechSynthesis;
  synth.addEventListener('voiceschanged', onVoicesChanged);

  return () => {
    synth.removeEventListener('voiceschanged', onVoicesChanged);
  };
}

/**
 * Sélectionne automatiquement la voix système la plus proche de la langue
 * attendue par un préréglage (correspondance exacte, puis préfixe langue).
 */
export function findBestVoiceForPreset(
  preset: VoicePreset,
  systemVoices: SpeechSynthesisVoice[]
): SpeechSynthesisVoice | null {
  if (systemVoices.length === 0) {
    return null;
  }

  const targetLang = preset.preferredLang.toLowerCase();

  // 1. Correspondance exacte (ex. "fr-FR")
  const exactMatch = systemVoices.find(
    (voice) => voice.lang.toLowerCase() === targetLang
  );
  if (exactMatch) {
    return exactMatch;
  }

  // 2. Correspondance sur la langue principale (ex. "fr")
  const langPrefix = targetLang.split('-')[0];
  const partialMatch = systemVoices.find((voice) =>
    voice.lang.toLowerCase().startsWith(langPrefix)
  );

  // 3. Repli sur la première voix disponible
  return partialMatch ?? systemVoices[0];
}

/**
 * Résout la voix à utiliser : priorité à la voix choisie manuellement si elle
 * existe encore dans la liste, sinon repli automatique sur le préréglage.
 */
export function resolveSelectedVoice(
  selectedVoiceURI: string,
  preset: VoicePreset,
  systemVoices: SpeechSynthesisVoice[]
): SpeechSynthesisVoice | null {
  if (!selectedVoiceURI) {
    return findBestVoiceForPreset(preset, systemVoices);
  }

  const matchingVoice = systemVoices.find(
    (voice) => voice.voiceURI === selectedVoiceURI
  );

  return matchingVoice ?? findBestVoiceForPreset(preset, systemVoices);
}

/**
 * Lance la lecture d'un texte via la synthèse vocale native du navigateur.
 */
export function speakText(
  text: string,
  preset: VoicePreset,
  selectedVoice: SpeechSynthesisVoice | null,
  onEnd?: () => void,
  options?: SpeakTextOptions
): void {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    options?.onError?.(
      'La synthèse vocale du navigateur n’est pas disponible sur cet appareil.'
    );
    onEnd?.();
    return;
  }

  // Évite les files d'attente superposées si l'utilisateur relance rapidement.
  stopSpeech();

  const utterance = new SpeechSynthesisUtterance(text);

  if (selectedVoice) {
    utterance.voice = selectedVoice;
    utterance.lang = selectedVoice.lang;
  } else {
    utterance.lang = preset.preferredLang;
  }

  utterance.rate = preset.rate;
  utterance.pitch = preset.pitch;

  utterance.onend = () => {
    onEnd?.();
  };

  utterance.onerror = () => {
    options?.onError?.('Erreur lors de la lecture de la voix système.');
    onEnd?.();
  };

  window.speechSynthesis.speak(utterance);
}

/**
 * Met en pause la lecture en cours.
 */
export function pauseSpeech(): void {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.pause();
  }
}

/**
 * Reprend la lecture mise en pause.
 */
export function resumeSpeech(): void {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.resume();
  }
}

/**
 * Interrompt immédiatement la lecture et vide la file d'attente.
 */
export function stopSpeech(): void {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}