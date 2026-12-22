export type VoiceRole = 'mj' | 'pnj' | 'monstre' | 'narrateur';

export interface VoicePreset {
  id: string;
  label: string;
  role: VoiceRole;
  description: string;
  /** Langue recherchée dans les voix du navigateur (ex: "fr-FR", "en-GB") */
  preferredLang: string;
  /** Vitesse de lecture : 1 = normal, 0.85 = posé/solennel */
  rate: number;
  /** Hauteur de la voix : 1 = normal, 0.7 = plus grave */
  pitch: number;
  tags: string[];
}

export const VOICE_PRESETS: VoicePreset[] = [
  {
    id: 'mj-chroniqueur',
    label: 'Le Chroniqueur (MJ)',
    role: 'mj',
    description: 'Voix posée, calme et un peu grave pour décrire les scènes.',
    preferredLang: 'fr-FR',
    rate: 0.9,
    pitch: 0.85,
    tags: ['posé', 'grave', 'narration'],
  },
  {
    id: 'aristocrate',
    label: "L'Aristocrate",
    role: 'pnj',
    description: 'Ton théâtral, légèrement mesuré et suave.',
    preferredLang: 'en-GB',
    rate: 0.95,
    pitch: 1.05,
    tags: ['théâtral', 'noble', 'sarcastique'],
  },
  {
    id: 'marchand-presse',
    label: 'Le Marchand pressé',
    role: 'pnj',
    description: 'Débit rapide et vif, idéal pour un PNJ bavard.',
    preferredLang: 'fr-FR',
    rate: 1.15,
    pitch: 1.1,
    tags: ['vif', 'bavard', 'comique'],
  },
  {
    id: 'entite-ancienne',
    label: "L'Entité ancienne",
    role: 'monstre',
    description: 'Très lent et très grave pour les créatures ou esprits.',
    preferredLang: 'fr-FR',
    rate: 0.75,
    pitch: 0.6,
    tags: ['sombre', 'lent', 'spectral'],
  },
];