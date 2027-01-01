import React, { useEffect, useRef } from 'react'
import { drawServiceScreen } from '../story/serviceScreens'

// The laptop beside this shows the matching screen; the flat <canvas> is only
// visible on devices without WebGL.
const ServiceDetail = ({ service, onStart, onBack }) => {
  const flatRef = useRef(null)

  useEffect(() => {
    drawServiceScreen(flatRef.current, service.id)
  }, [service.id])

  return (
    <>
      <canvas ref={flatRef} className="service__flat" aria-hidden="true" />
      <div className="service__text" aria-live="polite">
        <div key={service.id} className="service__swap">
          <h2 className="heading service__title">{service.title}</h2>
          <p className="body-copy service__pitch">{service.pitch}</p>
          <ul className="service__gets">
            {service.gets.map((g) => (
              <li key={g}>{g}</li>
            ))}
          </ul>
          <div className="service__actions">
            <button type="button" className="btn-pill" onClick={onStart}>{service.cta}</button>
            {service.example && (
              <a className="text-link" href={service.example.href} target="_blank" rel="noopener noreferrer">
                {service.example.label} ↗
              </a>
            )}
          </div>
          <button type="button" className="text-link" onClick={onBack}>Pick something else</button>
        </div>
      </div>
    </>
  )
}

export default ServiceDetail
