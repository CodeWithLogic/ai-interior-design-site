"use client";

import Image from "next/image";
import { useState } from "react";

type BeforeAfterSliderProps = {
  beforeImage: string;
  afterImage: string;
  beforeAlt: string;
  afterAlt: string;
};

export default function BeforeAfterSlider({
  beforeImage,
  afterImage,
  beforeAlt,
  afterAlt,
}: BeforeAfterSliderProps) {
  const [position, setPosition] = useState(55);

  return (
    <div className="relative overflow-hidden border border-luxury-muted bg-white">
      <div className="relative aspect-[16/10]">
        <Image
          src={afterImage}
          alt={afterAlt}
          fill
          sizes="(max-width: 1024px) 100vw, 960px"
          className="object-cover"
        />
        <div
          className="absolute inset-y-0 left-0 overflow-hidden"
          style={{ width: `${position}%` }}
        >
          <Image
            src={beforeImage}
            alt={beforeAlt}
            fill
            sizes="(max-width: 1024px) 100vw, 960px"
            className="max-w-none object-cover"
          />
        </div>
        <div
          className="absolute inset-y-0 w-px bg-white"
          style={{ left: `${position}%` }}
        />
      </div>
      <div className="p-5">
        <label className="sr-only" htmlFor="before-after-slider">
          Compare before and after
        </label>
        <input
          id="before-after-slider"
          type="range"
          min="15"
          max="85"
          value={position}
          onChange={(event) => setPosition(Number(event.target.value))}
          className="w-full accent-luxury-gold"
        />
      </div>
    </div>
  );
}
