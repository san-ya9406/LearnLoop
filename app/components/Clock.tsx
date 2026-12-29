"use client"
import { useState, useEffect } from 'react';

export default function Clock() {
  const [time, setTime] = useState<string>("");
  const [date, setDate] = useState<string>("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      // Format time as HH:MM
      setTime(now.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: false }));
      // Format date as 27 Jun 2026
      setDate(now.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }));
    };

    updateTime();
    const timer = setInterval(updateTime, 60000); // Har 1 minute mein refresh hoga
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="text-right">
      <p className="text-xs font-extrabold text-slate-800">{time}</p>
      <p className="text-[10px] font-bold uppercase tracking-wider">{date}</p>
    </div>
  );
}