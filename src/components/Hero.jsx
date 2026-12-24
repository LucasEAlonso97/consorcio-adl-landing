import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { BUILDINGS } from '../data/buildings';
import { formatARS, formatCoef, formatShort, prorate, sumAmounts } from '../lib/expensas';
import { Door, Facade } from './Facade';

const building = BUILDINGS.echeverria;
const total = sumAmounts(building.expenses);
const shares = prorate(total, building.units);

export function Hero() {
  const [selectedId, setSelectedId] = useState('3A');
  const selected = building.units.find((u) => u.id === selectedId);

  return (
    <section className="border-b-8 border-ink bg-stone px-4 pt-10 sm:px-6 sm:pt-14 lg:px-8">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
        <div className="self-center lg:pb-16">
          <h1 className="display text-[2.6rem] leading-[1.02] text-ink sm:text-6xl lg:text-[4.25rem]">
            Liquidá las expensas sin planillas
          </h1>
          <p className="mt-6 max-w-[34rem] text-lg leading-relaxed text-ink-soft">
            Cargás los gastos del edificio y cada unidad recibe lo que le toca según su
            coeficiente. Los reclamos y los vencimientos quedan en el mismo lugar.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#acceso-anticipado"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-clay px-6 py-3.5 font-semibold text-white transition-colors hover:bg-[#a14220]"
            >
              Probar gratis con 2 edificios
              <ArrowRight className="h-4 w-4 shrink-0" />
            </a>
            <a
              href="#demo"
              className="inline-flex items-center justify-center rounded-md border-2 border-ink px-6 py-3 font-semibold text-ink transition-colors hover:bg-ink hover:text-white"
            >
              Usar la demo
            </a>
          </div>
          <p className="mt-8 max-w-[30rem] text-sm leading-relaxed text-ink-soft">
            Para carteras de 3 a 30 edificios en CABA y GBA. Los vecinos entran desde el
            navegador, sin instalar nada.
          </p>
        </div>

        {/* La cuadra: el edificio de ejemplo entre dos medianeras */}
        <div className="relative flex items-end justify-center">
          <div className="absolute bottom-0 left-0 h-[46%] w-1/3 bg-[#DDD6C7]" aria-hidden="true" />
          <div className="absolute bottom-0 right-0 h-[64%] w-1/3 bg-[#E4DED1]" aria-hidden="true" />
          <div className="relative w-full max-w-[23rem]">
            <Facade
              units={building.units}
              selectedId={selectedId}
              onSelect={setSelectedId}
              windowClass="h-13 text-lg font-bold"
              getWindow={(u) => ({
                open: true,
                content: formatShort(shares[u.id]),
                label: `${u.label}, ${u.owner}: ${formatARS(shares[u.id])}`
              })}
              ground={
                <div className="flex items-end gap-3 pt-4">
                  {/* Portero eléctrico: muestra la unidad elegida */}
                  <div className="mb-4 min-w-0 flex-1 rounded bg-[#8EA2B2] p-1.5">
                    <div className="rounded-sm bg-[#EAF2E3] px-3 py-2 text-ink" aria-live="polite">
                      <p className="truncate text-sm">
                        <strong>{selected.label}</strong> {selected.owner}
                      </p>
                      <p className="text-xl font-bold tabular-nums">{formatARS(shares[selectedId])}</p>
                      <p className="text-xs text-ink-soft">
                        {formatCoef(selected.coef)} de {formatARS(total)}
                      </p>
                    </div>
                  </div>
                  <Door />
                </div>
              }
            />
          </div>
        </div>
      </div>
    </section>
  );
}
