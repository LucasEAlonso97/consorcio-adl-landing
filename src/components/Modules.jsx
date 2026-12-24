import { Camera } from 'lucide-react';
import { BUILDINGS } from '../data/buildings';
import { formatARS, formatCoef, prorate, sumAmounts } from '../lib/expensas';

const FLOORS = [
  {
    floor: '3°',
    title: 'La expensa sale calculada',
    text: 'Cargás los gastos ordinarios y extraordinarios del período. El sistema los reparte por coeficiente y arma el resumen de cada unidad, listo para enviar en PDF.',
    Room: Slip
  },
  {
    floor: '2°',
    title: 'El reclamo no se pierde en un chat',
    text: 'Cada reclamo queda con fecha, unidad, foto y proveedor asignado. Propietarios e inquilinos ven en qué estado está sin tener que llamarte.',
    Room: TicketHistory
  },
  {
    floor: '1°',
    title: 'Los vencimientos avisan antes',
    text: 'Matafuegos, tanques, ascensores y seguros, cada uno con su frecuencia. Recibís la alerta con tiempo para contratar el trabajo y evitar multas.',
    Room: YearPlan
  }
];

export function Modules() {
  return (
    <section id="solucion" className="bg-wall text-white">
      <div className="mx-auto max-w-6xl px-4 pt-16 pb-12 sm:px-6 sm:pt-24 sm:pb-16 lg:px-8 xl:px-0">
        <h2 className="display max-w-2xl text-3xl leading-tight sm:text-[2.75rem]">
          Tres tareas de todos los meses, un piso para cada una
        </h2>
      </div>

      <div className="relative">
        {/* Hueco del ascensor: la cabina acompaña el scroll */}
        <div className="pointer-events-none absolute inset-0 hidden lg:block" aria-hidden="true">
          <div className="mx-auto h-full max-w-6xl lg:px-8 xl:px-0">
            <div className="relative h-full w-20 bg-[#0A1D30]">
              <div className="absolute inset-y-0 left-1/2 w-0.5 bg-slab" />
              <div className="sticky top-[45vh] flex h-28 gap-0.5 bg-[#8EA2B2] p-1.5">
                <span className="flex-1 bg-lit" />
                <span className="flex-1 bg-lit" />
              </div>
            </div>
          </div>
        </div>

        {FLOORS.map(({ floor, title, text, Room }) => (
          <div key={floor} className="border-t-[10px] border-slab">
            <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-12 sm:px-6 lg:grid-cols-[5rem_1fr_1.15fr] lg:gap-12 lg:px-8 lg:py-20 xl:px-0">
              <span className="hidden lg:block" />
              <div>
                <p className="display text-2xl text-[#A9BAC8]" aria-hidden="true">
                  {floor}
                </p>
                <h3 className="mt-2 text-2xl leading-tight font-bold text-balance sm:text-3xl">{title}</h3>
                <p className="mt-4 max-w-md leading-relaxed text-[#C9D5DF]">{text}</p>
              </div>
              <div className="min-w-0 bg-lit p-4 text-ink sm:p-8">
                <Room />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Slip() {
  const building = BUILDINGS.echeverria;
  const unit = building.units.find((u) => u.id === '3A');
  const total = sumAmounts(building.expenses);
  // Se reparte la expensa de la unidad entre los rubros para que el detalle cierre
  const share = prorate(total, building.units)[unit.id];
  const parts = prorate(
    share,
    building.expenses.map((e) => ({ id: e.id, coef: (e.amount / total) * 100 }))
  );
  return (
    <div className="mx-auto max-w-md bg-white p-5 shadow-[0_2px_0_#d9c99a] sm:p-6">
      <div className="flex justify-between gap-4 border-b-2 border-ink pb-3">
        <div>
          <p className="font-bold">{building.name}</p>
          <p className="text-sm text-ink-soft">{building.period}</p>
        </div>
        <div className="text-right">
          <p className="font-bold">{unit.label}</p>
          <p className="text-sm text-ink-soft">{formatCoef(unit.coef)}</p>
        </div>
      </div>
      <dl className="text-[15px] tabular-nums">
        {building.expenses.map((e) => (
          <div key={e.id} className="flex justify-between gap-4 border-b border-line py-2.5">
            <dt>{e.concept}</dt>
            <dd className="whitespace-nowrap">{formatARS(parts[e.id])}</dd>
          </div>
        ))}
        <div className="flex items-baseline justify-between gap-4 pt-4">
          <dt className="font-bold">A pagar</dt>
          <dd className="display text-3xl">{formatARS(share)}</dd>
        </div>
      </dl>
    </div>
  );
}

const STEPS = [
  { when: 'Lunes, 9:12', what: 'Ana Fernández reporta una filtración en el baño', tone: '#F4CE72', photo: true },
  { when: 'Lunes, 11:40', what: 'Asignás a Sanitarios Norte SRL', tone: '#A9CEEF' },
  { when: 'Miércoles, 16:05', what: 'El proveedor termina y el reclamo queda resuelto', tone: '#A9CC87' }
];

function TicketHistory() {
  return (
    <div className="mx-auto max-w-md bg-white p-5 shadow-[0_2px_0_#d9c99a] sm:p-6">
      <p className="border-b-2 border-ink pb-3 font-bold">Reclamo del 2° A</p>
      <ol className="mt-5">
        {STEPS.map((s, i) => (
          <li key={s.when} className="relative flex gap-4 pb-6 last:pb-0">
            {i < STEPS.length - 1 && (
              <span className="absolute top-5 bottom-0 left-[9px] w-0.5 bg-line" aria-hidden="true" />
            )}
            <span
              className="relative mt-0.5 h-5 w-5 shrink-0 rounded-full border-2 border-ink"
              style={{ backgroundColor: s.tone }}
              aria-hidden="true"
            />
            <div>
              <p className="text-sm text-ink-soft">{s.when}</p>
              <p className="leading-snug font-semibold">{s.what}</p>
              {s.photo && (
                <p className="mt-2 inline-flex items-center gap-1.5 rounded bg-stone px-2.5 py-1 text-sm">
                  <Camera className="h-4 w-4" />
                  Foto adjunta
                </p>
              )}
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

const MONTHS = ['E', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'];
const PLAN = [
  { name: 'Ascensores', every: 'todos los meses', months: MONTHS.map((_, i) => i), color: '#5B9BD5' },
  { name: 'Tanques de agua', every: 'cada seis meses', months: [0, 6], color: '#4D7C2B' },
  { name: 'Seguro integral', every: 'una vez por año', months: [2], color: '#0F2942' },
  { name: 'Matafuegos', every: 'una vez por año', months: [11], color: '#BC4F28' }
];

function YearPlan() {
  return (
    <div className="bg-white p-5 shadow-[0_2px_0_#d9c99a] sm:p-6">
      <p className="border-b-2 border-ink pb-3 font-bold">El año del edificio</p>
      <div className="mt-4 grid grid-cols-12 gap-1 text-center text-sm text-ink-soft" aria-hidden="true">
        {MONTHS.map((m, i) => (
          <span key={i}>{m}</span>
        ))}
      </div>
      <ul>
        {PLAN.map((p) => (
          <li key={p.name} className="mt-3">
            <div className="grid grid-cols-12 gap-1" aria-hidden="true">
              {MONTHS.map((_, i) => (
                <span
                  key={i}
                  className="h-6 bg-stone"
                  style={p.months.includes(i) ? { backgroundColor: p.color } : undefined}
                />
              ))}
            </div>
            <p className="mt-1 text-[15px]">
              <strong>{p.name}</strong>, {p.every}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
