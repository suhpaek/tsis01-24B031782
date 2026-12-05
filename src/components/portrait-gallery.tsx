"use client";

import { useState } from "react";
import Image from "next/image";

type Portrait = { src: string; alt: string; shape: string };

export function PortraitGallery({ portraits, label }: { portraits: Portrait[]; label: string }) {
  const [unavailable, setUnavailable] = useState<string[]>([]);
  return (
    <div className="portrait-collage" role="group" aria-label={label}>
      <span className="collage-orbit orbit-a" aria-hidden="true" />
      <span className="collage-orbit orbit-b" aria-hidden="true" />
      <span className="collage-spark" aria-hidden="true">✳</span>
      {portraits.map((portrait) => (
        <figure className={`portrait-frame ${portrait.shape}`} key={portrait.src}>
          {!unavailable.includes(portrait.src) && (
            <Image
              src={portrait.src}
              alt={portrait.alt}
              fill
              sizes="(max-width: 560px) 90vw, (max-width: 800px) 48vw, 430px"
              loading={portrait.shape === "portrait-main" ? "eager" : "lazy"}
              onError={() => setUnavailable((items) => [...items, portrait.src])}
            />
          )}
        </figure>
      ))}
      <span className="portrait-caption" aria-hidden="true">ARUZHAN / FIELD NOTES</span>
    </div>
  );
}
