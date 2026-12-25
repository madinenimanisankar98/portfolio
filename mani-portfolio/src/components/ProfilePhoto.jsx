import { useState } from 'react';
import { profile } from '../data/portfolio.js';

export default function ProfilePhoto({ className = '' }) {
  const [failed, setFailed] = useState(false);
  const initials = profile.name.split(' ').map((w) => w[0]).join('').slice(0, 2);
  return (
    <div className={`glass relative overflow-hidden rounded-full p-1 shadow-[0_0_40px_#7c3aed] ${className}`}>
      {!failed ? (
        <img src={profile.photo} alt={profile.name} loading="lazy" onError={() => setFailed(true)}
          className="h-full w-full rounded-full object-cover" />
      ) : (
        <div className="font-display flex h-full w-full items-center justify-center rounded-full bg-gradient-to-br from-violet-700 to-cyan-500 text-4xl font-black text-white">
          {initials}
        </div>
      )}
    </div>
  );
}
