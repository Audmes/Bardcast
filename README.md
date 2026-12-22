# Bardcast

Outil de lecture vocale (TTS) conçu pour les parties de jeu de rôle sur table (MJ, narrateur, PNJ et créatures), avec une interface React/Vite/SCSS modulaire et une architecture orientée dossiers (`index.tsx` + `styles.scss`).

## Fonctionnalités

- **Répertoire de voix & rôles** : filtrage par rôle (`RoleFilters`), sélection de presets (`VoiceDirectory`) et choix d'une voix système (`VoicePicker`).
- **Éditeur de répliques** : saisie rapide du texte à jouer (`TextEditor`).
- **Contrôles de lecture** : lecture, pause, reprise et arrêt (`PlayerControls`), avec gestion du cycle de vie via `speechService.ts`.
- **État actuel** : le backend Python/Chatterbox a été retiré du dépôt pour garder un socle léger et maintenable ; la lecture repose actuellement sur la synthèse vocale du navigateur.

## Structure du projet

```text
bardcast/
├── index.html
├── vite.config.ts
└── src/
    ├── App.tsx
    ├── styles.scss
    ├── data/
    │   └── voices.ts
    ├── services/
    │   └── speechService.ts
    └── components/
        ├── PlayerControls/
        │   ├── index.tsx
        │   └── styles.scss
        ├── RoleFilters/
        │   ├── index.tsx
        │   └── styles.scss
        ├── TextEditor/
        │   ├── index.tsx
        │   └── styles.scss
        ├── VoiceDirectory/
        │   ├── index.tsx
        │   └── styles.scss
        └── VoicePicker/
            ├── index.tsx
            └── styles.scss
```

## Installation & lancement

```text
npm install
npm run dev
```

## Build de production

```text
npm run build
npm run preview
```