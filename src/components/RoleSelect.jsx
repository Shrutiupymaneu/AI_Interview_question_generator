import { ROLES } from '../data/questions'

export default function RoleSelect({ onSelect }) {
  return (
    <div className="role-select">
      <div className="role-select__eyebrow">01 — Choose a track</div>
      <div className="role-grid">
        {ROLES.map((role, i) => (
          <button key={role.key} className="role-card" onClick={() => onSelect(role.key)}>
            <span className="role-card__index">{String(i + 1).padStart(2, '0')}</span>
            <span className="role-card__label">{role.label}</span>
            <span className="role-card__blurb">{role.blurb}</span>
          </button>
        ))}
      </div>
    </div>
  )
}