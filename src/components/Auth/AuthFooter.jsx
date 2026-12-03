import React from 'react'
import { Link } from 'react-router-dom'

export default function AuthFooter({ text, linkText, to }) {
  return (
    <div className="mt-4 text-center text-sm text-text-secondary">
      <span>{text} </span>
      <Link to={to} className="text-text-primary font-medium underline hover:text-accent-primary">{linkText}</Link>
    </div>
  )
}