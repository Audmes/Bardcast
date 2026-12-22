import type { VoiceRole } from '../../data/voices';
import './styles.scss';

export type RoleFilterValue = VoiceRole | 'all';

const ROLE_OPTIONS: Array<{ value: RoleFilterValue; label: string }> = [
  { value: 'all', label: 'Tous' },
  { value: 'mj', label: 'MJ' },
  { value: 'pnj', label: 'PNJ' },
  { value: 'monstre', label: 'Monstre' },
  { value: 'narrateur', label: 'Narrateur' },
];

interface RoleFiltersProps {
  selectedRole: RoleFilterValue;
  onSelectRole: (role: RoleFilterValue) => void;
}

export function RoleFilters({ selectedRole, onSelectRole }: RoleFiltersProps) {
  return (
    <section className="role-filters" aria-label="Filtres par rôle">
      {ROLE_OPTIONS.map((option) => {
        const isActive = option.value === selectedRole;
        const className = isActive
          ? 'role-filters__button role-filters__button--active'
          : 'role-filters__button';

        return (
          <button
            key={option.value}
            type="button"
            onClick={() => onSelectRole(option.value)}
            className={className}
          >
            {option.label}
          </button>
        );
      })}
    </section>
  );
}
