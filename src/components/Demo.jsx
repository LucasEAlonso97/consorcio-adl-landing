import { useMemo, useRef, useState } from 'react';
import { Plus, Trash2, X } from 'lucide-react';
import { BUILDINGS } from '../data/buildings';
import { dueInfo, formatARS, formatCoef, formatShort, prorate, sumAmounts } from '../lib/expensas';
import { Facade } from './Facade';
import { ConsorcioAdlLogo } from './Logo';

const TABS = [
  { id: 'liquidacion', name: 'Liquidación' },
  { id: 'reclamos', name: 'Reclamos' },
  { id: 'vencimientos', name: 'Vencimientos' }
];

const HINTS = {
  liquidacion: 'Cada ventana muestra lo que paga esa unidad. Tocá una para ver el detalle.',
  reclamos: 'Las persianas abiertas son las unidades con un reclamo cargado.',
  vencimientos: 'El color marca en qué parte del edificio hay algo por vencer.'
};

const STATUS_ORDER = ['Pendiente', 'En curso', 'Resuelto'];
const STATUS_TONE = {
  Pendiente: { backgroundColor: '#F4CE72', color: '#0F2942' },
  'En curso': { backgroundColor: '#A9CEEF', color: '#0F2942' },
  Resuelto: { backgroundColor: '#C5DDB0', color: '#0F2942' }
};
const DUE_TONE = {
  urgent: { backgroundColor: '#F0A58A', color: '#0F2942' },
  warning: { backgroundColor: '#F4CE72', color: '#0F2942' },
  ok: { backgroundColor: '#C5DDB0', color: '#0F2942' }
};

const field =
  'w-full min-w-0 rounded-md border border-[#A9B4BE] bg-white px-3 py-2.5 text-base text-ink sm:text-sm';

export function Demo() {
  const [tab, setTab] = useState('liquidacion');
  const [buildingKey, setBuildingKey] = useState('cabildo');
  const [data, setData] = useState(BUILDINGS);
  const [unitId, setUnitId] = useState('2A');
  const [spot, setSpot] = useState(null);
  const dialogRef = useRef(null);

  const building = data[buildingKey];
  const total = sumAmounts(building.expenses);
  const shares = useMemo(() => prorate(total, building.units), [total, building.units]);
  const unit = building.units.find((u) => u.id === unitId);

  const patch = (changes) =>
    setData((prev) => ({ ...prev, [buildingKey]: { ...prev[buildingKey], ...changes } }));

  const changeBuilding = (key) => {
    setBuildingKey(key);
    setSpot(null);
    setUnitId('2A');
  };

  const getWindow = (u) => {
    if (tab === 'liquidacion') {
      return {
        open: true,
        content: formatShort(shares[u.id]),
        label: `${u.label}, ${u.owner}: ${formatARS(shares[u.id])}`
      };
    }
    if (tab === 'reclamos') {
      const ticket = building.tickets.find((t) => t.unitId === u.id);
      return ticket
        ? {
            open: true,
            content: u.label,
            tone: STATUS_TONE[ticket.status],
            label: `${u.label}, reclamo ${ticket.status.toLowerCase()}: ${ticket.title}`
          }
        : { open: false, disabled: true, label: `${u.label}, sin reclamos` };
    }
    return { open: false, disabled: true, label: u.label };
  };

  const spots =
    tab === 'vencimientos'
      ? Object.fromEntries(building.dues.map((d) => [d.spot, dueInfo(d.daysLeft).status]))
      : {};

  return (
    <section id="demo" className="px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <h2 className="display max-w-2xl text-3xl leading-tight text-ink sm:text-[2.75rem]">
          Un edificio entero, de un vistazo
        </h2>
        <p className="mt-3 max-w-xl text-ink-soft">
          Cargá un gasto, avanzá un reclamo o revisá qué vence. El edificio de ejemplo responde en
          el momento.
        </p>

        <div className="mt-8 flex flex-col gap-4 border-b-2 border-ink sm:mt-10 md:flex-row-reverse md:items-end md:justify-between">
          <label className="flex items-center gap-2 text-sm text-ink-soft md:pb-3">
            Edificio
            <select
              value={buildingKey}
              onChange={(e) => changeBuilding(e.target.value)}
              className={`${field} font-semibold`}
            >
              {Object.entries(data).map(([key, b]) => (
                <option key={key} value={key}>
                  {b.name} ({b.units.length} unidades)
                </option>
              ))}
            </select>
          </label>
          <div className="flex" role="group" aria-label="Módulos de la demo">
            {TABS.map((t) => (
              <button
                key={t.id}
                type="button"
                aria-pressed={tab === t.id}
                onClick={() => setTab(t.id)}
                className={`flex-1 cursor-pointer rounded-t-md px-2 py-3 text-sm font-semibold transition-colors sm:flex-none sm:px-6 sm:text-base ${
                  tab === t.id ? 'bg-ink text-white' : 'text-ink-soft hover:text-ink'
                }`}
              >
                {t.name}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 grid gap-10 lg:grid-cols-[27rem_minmax(0,1fr)] lg:gap-14">
          <div>
            <p className="mb-6 min-h-10 text-sm text-ink-soft">{HINTS[tab]}</p>
            <div className="border-b-4 border-ink px-1.5">
              <Facade
                key={buildingKey}
                units={building.units}
                selectedId={tab === 'liquidacion' ? unitId : null}
                onSelect={setUnitId}
                getWindow={getWindow}
                spots={spots}
                activeSpot={spot}
                windowClass="h-13 text-[13px] font-bold sm:text-sm"
              />
            </div>
          </div>

          <div className="min-w-0">
            {tab === 'liquidacion' && (
              <Settlement
                key={buildingKey}
                building={building}
                total={total}
                unit={unit}
                share={shares[unitId]}
                onChange={(expenses) => patch({ expenses })}
                onPreview={() => dialogRef.current.showModal()}
              />
            )}
            {tab === 'reclamos' && (
              <Tickets
                building={building}
                activeId={unitId}
                onChange={(tickets) => patch({ tickets })}
              />
            )}
            {tab === 'vencimientos' && (
              <Dues dues={building.dues} activeSpot={spot} onSpot={setSpot} />
            )}
          </div>
        </div>
      </div>

      <Preview ref={dialogRef} building={building} total={total} shares={shares} />
    </section>
  );
}

function Settlement({ building, total, unit, share, onChange, onPreview }) {
  const [concept, setConcept] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('Ordinaria A');
  const extra = sumAmounts(building.expenses.filter((e) => e.category === 'Extraordinaria'));

  const add = (e) => {
    e.preventDefault();
    const value = Math.round(Number(amount));
    if (!concept.trim() || !(value > 0)) return;
    onChange([
      ...building.expenses,
      { id: Date.now(), concept: concept.trim(), category, amount: value }
    ]);
    setConcept('');
    setAmount('');
  };

  return (
    <div className="flex flex-col">
      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
        <div>
          <p className="text-sm text-ink-soft">Gastos de {building.period.toLowerCase()}</p>
          <p className="display text-4xl text-ink tabular-nums">{formatARS(total)}</p>
        </div>
        <p className="text-sm text-ink-soft tabular-nums">
          Ordinarias {formatARS(total - extra)}
          <br />
          Extraordinarias {formatARS(extra)}
        </p>
      </div>

      <ul className="mt-5 divide-y divide-line border-y border-line">
        {building.expenses.map((exp) => (
          <li key={exp.id} className="flex items-center gap-3 py-2.5">
            <div className="min-w-0 flex-1">
              <p className="text-[15px] leading-snug text-ink [overflow-wrap:anywhere]">{exp.concept}</p>
              {exp.category === 'Extraordinaria' && (
                <p className="text-xs text-ink-soft">Extraordinaria</p>
              )}
            </div>
            <span className="font-semibold text-ink tabular-nums">{formatARS(exp.amount)}</span>
            <button
              type="button"
              aria-label={`Quitar ${exp.concept}`}
              disabled={building.expenses.length === 1}
              onClick={() => onChange(building.expenses.filter((e) => e.id !== exp.id))}
              className="-mr-2 cursor-pointer p-2 text-[#6F8699] hover:text-clay disabled:invisible"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </li>
        ))}
      </ul>

      <form onSubmit={add} className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-[1fr_9rem_8rem_auto]">
        <input
          aria-label="Concepto del gasto"
          placeholder="Agregar un gasto"
          required
          value={concept}
          onChange={(e) => setConcept(e.target.value)}
          className={`${field} col-span-2 sm:col-span-1`}
        />
        <select
          aria-label="Tipo de gasto"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className={field}
        >
          <option value="Ordinaria A">Ordinaria</option>
          <option>Extraordinaria</option>
        </select>
        <input
          aria-label="Monto en pesos"
          type="number"
          min="1"
          inputMode="numeric"
          placeholder="Monto"
          required
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className={field}
        />
        <button
          type="submit"
          className="col-span-2 inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-md bg-ink px-4 py-2.5 text-sm font-semibold text-white hover:bg-slab sm:col-span-1"
        >
          <Plus className="h-4 w-4" />
          Agregar
        </button>
      </form>

      <div className="order-first -mt-4 mb-8 flex flex-wrap items-center justify-between gap-4 rounded-md bg-leaf px-5 py-4 text-white lg:order-none lg:mt-6 lg:mb-0">
        <div aria-live="polite">
          <p className="text-sm">
            <strong>{unit.label}</strong> {unit.owner}, {formatCoef(unit.coef)}
          </p>
          <p className="text-2xl font-bold tabular-nums">{formatARS(share)}</p>
        </div>
        <button
          type="button"
          onClick={onPreview}
          className="cursor-pointer rounded-md bg-white px-4 py-2.5 text-sm font-semibold text-ink hover:bg-[#EAF2E3]"
        >
          Ver la liquidación
        </button>
      </div>
    </div>
  );
}

function Tickets({ building, activeId, onChange }) {
  const advance = (id) =>
    onChange(
      building.tickets.map((t) => {
        if (t.id !== id) return t;
        const status = STATUS_ORDER[(STATUS_ORDER.indexOf(t.status) + 1) % STATUS_ORDER.length];
        return {
          ...t,
          status,
          provider: status === 'Pendiente' ? t.provider : t.provider ?? 'Mantenimiento Integral CABA'
        };
      })
    );

  return (
    <ul className="divide-y divide-line border-y border-line">
      {building.tickets.map((t) => {
        const unit = building.units.find((u) => u.id === t.unitId);
        return (
          <li
            key={t.id}
            className={`flex flex-col gap-3 px-3 py-5 sm:flex-row sm:items-center sm:justify-between ${
              activeId === t.unitId ? 'bg-stone' : ''
            }`}
          >
            <div className="min-w-0">
              <p className="flex items-center gap-2 text-sm text-ink-soft">
                <span className="rounded px-2 py-0.5 text-xs font-bold" style={STATUS_TONE[t.status]}>
                  {t.status}
                </span>
                {unit.label}, {t.date}
              </p>
              <p className="mt-1.5 text-lg font-semibold leading-snug text-ink">{t.title}</p>
              <p className="mt-0.5 text-sm text-ink-soft">
                {t.resident}. {t.provider ? `Lo atiende ${t.provider}.` : 'Sin proveedor asignado.'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => advance(t.id)}
              className="shrink-0 cursor-pointer self-start rounded-md border-2 border-ink px-4 py-2 text-sm font-semibold text-ink hover:bg-ink hover:text-white sm:self-center"
            >
              {t.status === 'Pendiente' ? 'Asignar' : t.status === 'En curso' ? 'Resolver' : 'Reabrir'}
            </button>
          </li>
        );
      })}
    </ul>
  );
}

function Dues({ dues, activeSpot, onSpot }) {
  return (
    <ul className="divide-y divide-line border-y border-line">
      {dues.map((d) => {
        const { label, status } = dueInfo(d.daysLeft);
        return (
          <li key={d.id}>
            <button
              type="button"
              aria-pressed={activeSpot === d.spot}
              onClick={() => onSpot(d.spot)}
              onMouseEnter={() => onSpot(d.spot)}
              className={`flex w-full cursor-pointer items-center gap-4 px-3 py-4 text-left ${
                activeSpot === d.spot ? 'bg-stone' : ''
              }`}
            >
              <span
                className="flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded"
                style={DUE_TONE[status]}
              >
                <span className="text-xl font-bold leading-none tabular-nums">{d.daysLeft}</span>
                <span className="mt-0.5 text-xs">días</span>
              </span>
              <span className="min-w-0">
                <span className="block text-lg font-semibold leading-snug text-ink">{d.item}</span>
                <span className="block text-sm text-ink-soft">
                  Vence el {label}. {d.norm}
                </span>
              </span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}

function Preview({ ref, building, total, shares }) {
  const close = () => ref.current.close();
  return (
    <dialog
      ref={ref}
      aria-label="Vista previa de la liquidación"
      onClick={(e) => e.target === e.currentTarget && close()}
      className="m-auto max-h-[88dvh] w-[min(42rem,calc(100%-1.5rem))] overflow-y-auto bg-white text-ink shadow-2xl backdrop:bg-ink/70"
    >
      <div className="p-5 text-sm sm:p-9">
        <div className="flex items-start justify-between gap-4 border-b-2 border-ink pb-5">
          <div>
            <ConsorcioAdlLogo className="h-10" />
            <p className="mt-4 text-lg font-bold">{building.name}</p>
            <p className="text-ink-soft">
              {building.neighborhood}. CUIT {building.cuit}
            </p>
            <p className="text-ink-soft">Liquidación de {building.period.toLowerCase()}</p>
          </div>
          <button type="button" aria-label="Cerrar" onClick={close} className="-m-2 cursor-pointer p-2">
            <X className="h-5 w-5" />
          </button>
        </div>

        <table className="mt-5 w-full tabular-nums">
          <tbody>
            {building.expenses.map((e) => (
              <tr key={e.id} className="border-b border-line">
                <td className="py-2 pr-3 [overflow-wrap:anywhere]">{e.concept}</td>
                <td className="py-2 text-right whitespace-nowrap">{formatARS(e.amount)}</td>
              </tr>
            ))}
            <tr className="font-bold">
              <td className="py-2.5">Total a prorratear</td>
              <td className="py-2.5 text-right whitespace-nowrap">{formatARS(total)}</td>
            </tr>
          </tbody>
        </table>

        <table className="mt-6 w-full tabular-nums">
          <thead>
            <tr className="border-b-2 border-ink text-left">
              <th className="py-2 pr-2">Unidad</th>
              <th className="py-2 pr-2">Titular</th>
              <th className="py-2 pr-2 text-right">Coef.</th>
              <th className="py-2 text-right">A pagar</th>
            </tr>
          </thead>
          <tbody>
            {building.units.map((u) => (
              <tr key={u.id} className="border-b border-line">
                <td className="py-2 pr-2 font-semibold whitespace-nowrap">{u.label}</td>
                <td className="py-2 pr-2">{u.owner}</td>
                <td className="py-2 pr-2 text-right">{formatCoef(u.coef)}</td>
                <td className="py-2 text-right font-semibold whitespace-nowrap">{formatARS(shares[u.id])}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </dialog>
  );
}
