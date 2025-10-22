
import React from 'react';

interface BatteryIconProps {
  level: number;
}

export const BatteryIcon: React.FC<BatteryIconProps> = ({ level }) => {
  const color = level > 50 ? 'text-green-500' : level > 20 ? 'text-yellow-500' : 'text-red-500';

  return (
    <svg xmlns="http://www.w3.org/2000/svg" className={`h-6 w-6 ${color}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M21 10.5h.375c.621 0 1.125.504 1.125 1.125v2.25c0 .621-.504 1.125-1.125 1.125H21" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 6.75A18.75 18.75 0 002.25 12a18.75 18.75 0 0014.25 5.25" opacity={0.2} />
      <path strokeLinecap="round" strokeLinejoin="round" d={`M16.5 6.75A18.75 18.75 0 002.25 12a18.75 18.75 0 0014.25 5.25`} style={{ strokeDasharray: 50, strokeDashoffset: 50 - (level / 100) * 50 }} />
    </svg>
  );
};
