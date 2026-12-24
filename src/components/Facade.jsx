import { useEffect, useState } from 'react';

const SPOT_COLOR = { urgent: '#F0A58A', warning: '#F4CE72', ok: '#A9CC87' };

// Fachada del edificio. `getWindow(unit)` define qué muestra cada ventana:
// { content, label, open, tone, disabled }
export function Facade({
  units,
  getWindow,
  selectedId,
  onSelect,
  spots = {},
  activeSpot,
  windowClass = 'h-14',
  ground
}) {
  const [raised, setRaised] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setRaised(true), 150);
    return () => clearTimeout(t);
  }, []);

  const floors = [];
  for (const u of units) {
    const last = floors[floors.length - 1];
    if (last?.name === u.floor) last.units.push(u);
    else floors.push({ name: u.floor, units: [u] });
  }
  const lobby = floors.find((f) => f.name === 'PB');
  const upper = floors.filter((f) => f.name !== 'PB');

  const spotStyle = (key) => {
    if (!spots[key]) return undefined;
    return {
      backgroundColor: SPOT_COLOR[spots[key]],
      boxShadow: activeSpot === key ? '0 0 0 3px #FAF9F6, 0 0 0 6px #0F2942' : undefined
    };
  };

  const renderWindow = (u, i, row) => {
    const w = getWindow(u);
    const drop = raised && w.open ? `${8 + ((i * 5 + row * 7) % 4) * 4}%` : '100%';
    return (
      <div key={u.id} className="min-w-0">
        <button
          type="button"
          className={`window ${windowClass}`}
          style={selectedId === u.id ? undefined : w.tone}
          aria-pressed={selectedId === u.id}
          aria-label={w.label}
          disabled={w.disabled}
          onClick={() => onSelect(u.id)}
        >
          <span className="pt-1.5">{w.open ? w.content : null}</span>
          <span
            className="blind"
            style={{ '--drop': drop, '--delay': `${(upper.length - row) * 60 + i * 30}ms` }}
          />
        </button>
        <div className="rail" />
      </div>
    );
  };

  return (
    <div className="w-full">
      {/* Azotea: tanque de agua y sala de máquinas */}
      <div className="flex items-end justify-between px-[12%]" aria-hidden="true">
        <div className="flex flex-col items-center">
          <div
            className="h-9 w-16 rounded-t-md bg-[#8EA2B2] transition-shadow"
            style={spotStyle('tank')}
          />
          <div className="flex w-12 justify-between">
            <span className="h-3 w-1 bg-wall" />
            <span className="h-3 w-1 bg-wall" />
            <span className="h-3 w-1 bg-wall" />
          </div>
        </div>
        <div
          className="flex h-10 w-20 items-end justify-center bg-slab transition-shadow"
          style={spotStyle('lift')}
        >
          <span className="h-6 w-4 bg-wall" />
        </div>
      </div>

      <div
        className="h-3 -mx-1.5 bg-slab transition-shadow"
        style={spotStyle('shell')}
        aria-hidden="true"
      />

      <div className="bg-wall px-3 pt-4 sm:px-4">
        {upper.map((floor, row) => (
          <div key={floor.name} className="flex gap-2 pb-3 sm:gap-3">
            <span className="w-4 shrink-0 pt-1 text-xs font-semibold text-[#A9BAC8]" aria-hidden="true">
              {floor.name}°
            </span>
            <div
              className="grid min-w-0 flex-1 gap-2 sm:gap-3"
              style={{ gridTemplateColumns: `repeat(${floor.units.length}, minmax(0, 1fr))` }}
            >
              {floor.units.map((u, i) => renderWindow(u, i, row))}
            </div>
          </div>
        ))}

        <div className="-mx-3 h-1.5 bg-slab sm:-mx-4" aria-hidden="true" />

        {ground ?? (
          <div className="flex items-end gap-2 pt-4 sm:gap-3">
            <span className="w-4 shrink-0 self-start pt-1 text-xs font-semibold text-[#A9BAC8]" aria-hidden="true">
              PB
            </span>
            <div className="grid flex-1 grid-cols-4 items-end gap-2 sm:gap-3">
              <div className="pb-3">{lobby && renderWindow(lobby.units[0], 0, upper.length)}</div>
              <Door className="col-span-2" style={spotStyle('hall')} />
              <div className="pb-3">{lobby && renderWindow(lobby.units[1], 3, upper.length)}</div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export function Door({ className = '', style }) {
  return (
    <div className={`flex justify-center ${className}`} aria-hidden="true">
      <div className="flex h-20 w-20 gap-0.5 bg-[#8EA2B2] p-1 pb-0 transition-shadow" style={style}>
        <span className="flex flex-1 items-center justify-end bg-wall pr-1">
          <span className="h-5 w-0.5 bg-lit" />
        </span>
        <span className="flex flex-1 items-center bg-wall pl-1">
          <span className="h-5 w-0.5 bg-lit" />
        </span>
      </div>
    </div>
  );
}
