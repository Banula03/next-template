import React from 'react';

export function Symbol({ char, className = '' }: { char: string; className?: string }) {
  return <span className={`symbol ${className}`}>{char}</span>;
}
