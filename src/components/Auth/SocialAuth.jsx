import React from 'react'
import { FcGoogle } from 'react-icons/fc'
import { FaGithub } from 'react-icons/fa'

export default function SocialAuth({ label }) {
  return (
    <div className="mt-2">
      <div className="flex items-center gap-3">
        <div className="h-px flex-1 bg-bg-input" />
        <span className="text-xs text-text-secondary uppercase tracking-wider">{label}</span>
        <div className="h-px flex-1 bg-bg-input" />
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3">
        <button type="button" className="flex items-center justify-center gap-2 bg-bg-input hover:opacity-hover text-text-label text-[12px] font-medium py-2.5 px-3 rounded-md cursor-pointer"><FcGoogle className="w-icon-sm h-icon-sm" /><span>Google</span></button>
        <button type="button" className="flex items-center justify-center gap-2 bg-bg-input hover:opacity-hover text-text-label text-[12px] font-medium py-2.5 px-3 rounded-md cursor-pointer"><FaGithub className="w-icon-sm h-icon-sm" /><span>GitHub</span></button>
      </div>
    </div>
  )
}