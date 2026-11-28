import React from 'react'
import { NEWSLETTER_URL, NEWSLETTER_PITCH } from '../data/newsletter'

const Footer = () => (
  <footer className="footer">
    <hr className="dashed" />
    <div className="footer__row">
      <span className="wordmark-lg">Shanka</span>
      <div className="footer__meta">
        <span className="credit">Built by Shanka Tech</span>
        {NEWSLETTER_URL && (
          <p className="footer__news">
            <span className="credit">{NEWSLETTER_PITCH}</span>
            <a className="text-link" href={NEWSLETTER_URL} target="_blank" rel="noopener noreferrer">Newsletter ↗</a>
          </p>
        )}
        <a className="text-link" href="mailto:shamarl26leonard@gmail.com">shamarl26leonard@gmail.com</a>
      </div>
    </div>
    <p className="legal">* Copyright © {new Date().getFullYear()} Shanka Tech. All rights reserved.</p>
  </footer>
)

export default Footer
