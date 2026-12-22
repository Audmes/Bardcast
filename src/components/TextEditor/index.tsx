import './styles.scss';

interface TextEditorProps {
  value: string;
  onChange: (value: string) => void;
}

export function TextEditor({ value, onChange }: TextEditorProps) {
  return (
    <section className="text-editor">
      <textarea
        value={value}
        onChange={(event) => onChange(event.target.value)}
        rows={6}
        placeholder="Colle ton texte de jeu de rôle ici..."
        aria-label="Texte à lire"
        className="text-editor__textarea"
      />
    </section>
  );
}
