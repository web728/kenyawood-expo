'use client';

import { useEffect, useState } from 'react';

export interface CountdownParts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  done: boolean;
}

function diff(target: number): CountdownParts {
  const ms = Math.max(0, target - Date.now());
  return {
    days: Math.floor(ms / 86_400_000),
    hours: Math.floor((ms / 3_600_000) % 24),
    minutes: Math.floor((ms / 60_000) % 60),
    seconds: Math.floor((ms / 1000) % 60),
    done: ms === 0,
  };
}

/**
 * Returns null until mounted (avoids a server/client mismatch), then ticks once
 * per second. The interval pauses while the tab is hidden.
 */
export function useCountdown(targetIso: string): CountdownParts | null {
  const [parts, setParts] = useState<CountdownParts | null>(null);
  useEffect(() => {
    const target = new Date(targetIso).getTime();
    let timer: ReturnType<typeof setInterval> | undefined;
    const tick = () => setParts(diff(target));
    const start = () => {
      tick();
      timer = setInterval(tick, 1000);
    };
    const onVisibility = () => {
      if (timer) clearInterval(timer);
      if (!document.hidden) start();
    };
    start();
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      if (timer) clearInterval(timer);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [targetIso]);
  return parts;
}
