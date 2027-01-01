import React from 'react'
import { SERVICES } from '../data/services'

const ServicePicker = ({ picked, onPick }) => (
  <div className="picker rv" role="group" aria-label="What do you need built?">
    {SERVICES.map((s) => (
      <button
        key={s.id}
        type="button"
        className={`picker__opt ${picked === s.id ? 'is-on' : ''}`}
        aria-pressed={picked === s.id}
        onClick={() => onPick(s.id)}
      >
        <span className="picker__label">{s.label}</span>
        <span className="picker__hint">{s.hint}</span>
      </button>
    ))}
  </div>
)

export default ServicePicker
