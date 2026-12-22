import { useEffect, useState } from 'react';
import { Volume2 } from 'lucide-react';
import { VOICE_PRESETS, type VoicePreset } from './data/voices';
import {
  findBestVoiceForPreset,
  getAvailableSystemVoices,
  pauseSpeech,
  resolveSelectedVoice,
  resumeSpeech,
  speakText,
  stopSpeech,
  subscribeToVoicesChanged,
} from './services/speechService';
import { RoleFilters, type RoleFilterValue } from './components/RoleFilters';
import { VoiceDirectory } from './components/VoiceDirectory';
import { VoicePicker } from './components/VoicePicker';
import { TextEditor } from './components/TextEditor';
import { PlayerControls } from './components/PlayerControls';
import './styles.scss';

const DEFAULT_TEXT =
  'La porte de la taverne grince lentement. Une silhouette encapuchonnée lève son verre dans votre direction.';

export function App() {
  const [text, setText] = useState(DEFAULT_TEXT);
  const [selectedRole, setSelectedRole] = useState<RoleFilterValue>('all');
  const [activePreset, setActivePreset] = useState<VoicePreset>(VOICE_PRESETS[0]);
  const [systemVoices, setSystemVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [selectedVoiceURI, setSelectedVoiceURI] = useState('');
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    const syncVoices = () => {
      setSystemVoices(getAvailableSystemVoices());
    };

    syncVoices();
    const unsubscribe = subscribeToVoicesChanged(syncVoices);

    return () => {
      unsubscribe();
      stopSpeech();
    };
  }, []);

  useEffect(() => {
    if (systemVoices.length === 0 || selectedVoiceURI) {
      return;
    }

    const suggested = findBestVoiceForPreset(activePreset, systemVoices);
    if (suggested) {
      setSelectedVoiceURI(suggested.voiceURI);
    }
  }, [activePreset, selectedVoiceURI, systemVoices]);

  const visiblePresets =
    selectedRole === 'all'
      ? VOICE_PRESETS
      : VOICE_PRESETS.filter((preset) => preset.role === selectedRole);

  const currentVoice = resolveSelectedVoice(
    selectedVoiceURI,
    activePreset,
    systemVoices
  );

  function handleSelectPreset(preset: VoicePreset) {
    setActivePreset(preset);
    const suggested = findBestVoiceForPreset(preset, systemVoices);
    if (suggested) {
      setSelectedVoiceURI(suggested.voiceURI);
    }
  }

  function handlePlay() {
    if (!text.trim()) {
      return;
    }

    if (isPaused) {
      resumeSpeech();
      setIsPaused(false);
      return;
    }

    stopSpeech();
    setErrorMessage(null);
    setIsSpeaking(true);
    setIsPaused(false);

    speakText(
      text,
      activePreset,
      currentVoice,
      () => {
        setIsSpeaking(false);
        setIsPaused(false);
      },
      {
        selectedVoiceURI,
        onError: (msg) => {
          setErrorMessage(msg);
          setIsSpeaking(false);
          setIsPaused(false);
        },
      }
    );
  }

  function handlePause() {
    pauseSpeech();
    setIsPaused(true);
  }

  function handleStop() {
    stopSpeech();
    setIsSpeaking(false);
    setIsPaused(false);
  }

  return (
    <main className="bardcast">
      <header className="bardcast__header">
        <h1 className="bardcast__title">
          <Volume2 /> Bardcast
        </h1>
        <p className="bardcast__subtitle">
          Colle ton texte, choisis un rôle et lance la lecture.
        </p>
      </header>

      <RoleFilters selectedRole={selectedRole} onSelectRole={setSelectedRole} />

      <VoiceDirectory
        presets={visiblePresets}
        activePresetId={activePreset.id}
        onSelectPreset={handleSelectPreset}
      />

      <VoicePicker
        voices={systemVoices}
        selectedVoiceURI={selectedVoiceURI}
        onChangeVoice={(uri) => {
          setErrorMessage(null);
          setSelectedVoiceURI(uri);
        }}
      />

      {errorMessage && (
        <p className="bardcast__error" role="alert">
          {errorMessage}
        </p>
      )}

      <TextEditor value={text} onChange={setText} />

      <PlayerControls
        isSpeaking={isSpeaking}
        isPaused={isPaused}
        onPlay={handlePlay}
        onPause={handlePause}
        onStop={handleStop}
      />
    </main>
  );
}

export default App;