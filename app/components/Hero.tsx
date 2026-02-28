"use client";

import { useState, useEffect } from "react";
import { heroImages } from "../data/apartments";

export default function Hero() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((c) => (c + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="inicio"
      className="relative w-full h-screen min-h-[600px] flex items-center justify-center overflow-hidden"
    >
      {heroImages.map((src, i) => (
        <div
          key={src}
          className="absolute inset-0 transition-opacity duration-1000"
          style={{ opacity: i === current ? 1 : 0 }}
        >
          <img
            src={encodeURI(src)}
            alt={`El Nido del Chaltén - foto ${i + 1}`}
            className="w-full h-full object-cover"
          />
        </div>
      ))}

      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />

      <div className="relative z-10 text-center text-white px-4 sm:px-6 max-w-4xl mx-auto">
        <p className="text-dorado text-sm md:text-base font-semibold tracking-widest uppercase mb-4">
          El Chaltén · Patagonia Argentina
        </p>
        <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold mb-6 leading-tight">
          El Nido del Chaltén
        </h1>
        <p className="text-lg sm:text-xl md:text-2xl text-white/90 mb-10 max-w-2xl mx-auto leading-relaxed">
          Tu refugio en la capital del trekking patagónico. Cuatro departamentos completamente
          equipados al pie del Fitz Roy.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#departamentos"
            className="bg-dorado hover:bg-dorado-dark text-white px-8 py-3.5 rounded-full font-semibold text-base transition-colors duration-200 w-full sm:w-auto text-center"
          >
            Ver departamentos
          </a>
          <a
            href="#contacto"
            className="border-2 border-white text-white hover:bg-white hover:text-forest px-8 py-3.5 rounded-full font-semibold text-base transition-colors duration-200 w-full sm:w-auto text-center"
          >
            Contactarnos
          </a>
        </div>
      </div>

      <div className="absolute bottom-6 left-0 right-0 flex justify-center gap-2 z-10">
        {heroImages.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              i === current ? "bg-dorado w-8" : "bg-white/50 w-1.5"
            }`}
            aria-label={`Ir a imagen ${i + 1}`}
          />
        ))}
      </div>

      <div className="absolute bottom-16 left-0 right-0 flex justify-center z-10 animate-bounce">
        <a href="#departamentos" aria-label="Scroll hacia abajo">
          <svg className="w-6 h-6 text-white/70" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </a>
      </div>
    </section>
  );
}
