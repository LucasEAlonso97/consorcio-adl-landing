// Logo oficial de Consorcio ADL recreado en SVG vectorial de alta precisión
export const ConsorcioAdlLogo = ({ className = 'h-11', showText = true }) => (
  <div className={`inline-flex items-center gap-2.5 sm:gap-3 select-none ${className}`}>
    <svg
      viewBox="0 0 120 96"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-full w-auto shrink-0"
      aria-hidden="true"
    >
      {/* Persona izquierda (Celeste acero) */}
      <circle cx="33" cy="24" r="10.5" fill="#5B9BD5" />
      <path
        d="M14 55C14 43.5 22.5 36.5 33 36.5C39.2 36.5 44.5 39 48 43L35 53.5V56.5H14V55Z"
        fill="#5B9BD5"
      />

      {/* Persona derecha (Azul pizarra) */}
      <circle cx="87" cy="24" r="10.5" fill="#4A6B82" />
      <path
        d="M106 55C106 43.5 97.5 36.5 87 36.5C80.8 36.5 75.5 39 72 43L85 53.5V56.5H106V55Z"
        fill="#4A6B82"
      />

      {/* Persona central (Verde oliva) */}
      <circle cx="60" cy="17" r="11.5" fill="#6B9E3E" />
      <path
        d="M41 46C42.5 36.5 50.2 30.5 60 30.5C69.8 30.5 77.5 36.5 79 46L60 31.5L41 46Z"
        fill="#6B9E3E"
      />

      {/* Techo a dos aguas */}
      <path
        d="M21 63L60 33L99 63"
        stroke="#6B9E3E"
        strokeWidth="5.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Edificio izquierdo */}
      <rect x="33" y="62" width="14" height="25" rx="1" fill="#5B9BD5" />
      <rect x="36.5" y="66" width="2.8" height="2.8" fill="#FFFFFF" />
      <rect x="41" y="66" width="2.8" height="2.8" fill="#FFFFFF" />
      <rect x="36.5" y="71.5" width="2.8" height="2.8" fill="#FFFFFF" />
      <rect x="41" y="71.5" width="2.8" height="2.8" fill="#FFFFFF" />
      <rect x="36.5" y="77" width="2.8" height="2.8" fill="#FFFFFF" />
      <rect x="41" y="77" width="2.8" height="2.8" fill="#FFFFFF" />

      {/* Edificio central */}
      <rect x="51" y="48" width="18" height="39" rx="1" fill="#6B9E3E" />
      <rect x="55" y="53" width="3.5" height="3.5" fill="#FFFFFF" />
      <rect x="61.5" y="53" width="3.5" height="3.5" fill="#FFFFFF" />
      <rect x="55" y="59.5" width="3.5" height="3.5" fill="#FFFFFF" />
      <rect x="61.5" y="59.5" width="3.5" height="3.5" fill="#FFFFFF" />
      <rect x="55" y="66" width="3.5" height="3.5" fill="#FFFFFF" />
      <rect x="61.5" y="66" width="3.5" height="3.5" fill="#FFFFFF" />
      <rect x="55" y="72.5" width="3.5" height="3.5" fill="#FFFFFF" />
      <rect x="61.5" y="72.5" width="3.5" height="3.5" fill="#FFFFFF" />

      {/* Edificio derecho */}
      <rect x="73" y="57" width="15" height="30" rx="1" fill="#4A6B82" />
      <rect x="76.5" y="61.5" width="3" height="3" fill="#FFFFFF" />
      <rect x="81.5" y="61.5" width="3" height="3" fill="#FFFFFF" />
      <rect x="76.5" y="67.5" width="3" height="3" fill="#FFFFFF" />
      <rect x="81.5" y="67.5" width="3" height="3" fill="#FFFFFF" />
      <rect x="76.5" y="73.5" width="3" height="3" fill="#FFFFFF" />
      <rect x="81.5" y="73.5" width="3" height="3" fill="#FFFFFF" />
    </svg>

    {showText && (
      <div className="flex flex-col leading-none">
        <span className="text-[17px] sm:text-[19px] font-bold tracking-tight text-[#3B596D] whitespace-nowrap">
          Consorcio
        </span>
        <span className="text-[19px] sm:text-[21px] font-extrabold tracking-wide text-[#0F2942] -mt-0.5 whitespace-nowrap">
          ADL
        </span>
      </div>
    )}
  </div>
);
