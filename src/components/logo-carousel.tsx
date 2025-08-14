"use client";

import {useEffect, useState} from "react";

const LOGOS = [
  "Hooli",
  "Pied Piper",
  "Enron",
  "Theranos",
  "Aviato",
  "Hooli",
  "Pied Piper",
  "Enron",
  "Theranos",
  "Aviato",
];

export function LogoCarousel() {
  const [scrollPosition, setScrollPosition] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setScrollPosition((prev) => (prev + 1) % (LOGOS.length * 200));
    }, 50);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative overflow-hidden border rounded-lg bg-muted/30 py-8">
      <div
        className="flex space-x-16 whitespace-nowrap transition-transform duration-1000 ease-linear"
        style={{transform: `translateX(-${scrollPosition}px)`}}
      >
        {LOGOS.map((logo, index) => (
          <div
            key={`${logo}-${index}`}
            className="text-muted-foreground font-semibold text-lg opacity-60"
          >
            {logo}
          </div>
        ))}
      </div>
    </div>
  );
}
