import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';

const WHATSAPP = '5491126887944';
const field =
  'mt-1.5 w-full min-w-0 rounded-md border border-[#A9B4BE] bg-white px-3.5 py-3 text-base text-ink';

const INCLUDED = [
  'Tus primeros 2 edificios, sin cargo',
  'Migración inicial de unidades y coeficientes',
  'Acompañamiento en el primer cierre mensual'
];

export function Access() {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    buildings: '5 a 15 consorcios',
    tool: 'Planillas de Excel o Google Sheets'
  });
  const [ready, setReady] = useState(false);
  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    if (form.name.trim() && form.phone.trim()) setReady(true);
  };

  const message = [
    'Hola, quiero probar Consorcio ADL.',
    `Nombre: ${form.name.trim()}`,
    `Teléfono: ${form.phone.trim()}`,
    `Administro: ${form.buildings}`,
    `Hoy uso: ${form.tool}`
  ].join('\n');

  return (
    <section id="acceso-anticipado" className="bg-stone px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1fr_1.35fr] lg:gap-16">
        <div>
          <h2 className="display text-3xl leading-tight text-ink sm:text-[2.75rem]">
            Probalo gratis con 2 edificios
          </h2>
          <p className="mt-4 max-w-md leading-relaxed text-ink-soft">
            Estamos sumando administraciones de CABA y GBA al programa piloto.
          </p>
          <ul className="mt-6 space-y-3 text-ink">
            {INCLUDED.map((item) => (
              <li key={item} className="flex gap-3">
                <Check className="mt-0.5 h-5 w-5 shrink-0 text-leaf" strokeWidth={3} />
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-ink-soft">Sin permanencia ni tarjeta de crédito.</p>
        </div>

        <div className="border-t-[10px] border-ink bg-white p-5 sm:p-9">
          {ready ? (
            <div aria-live="polite">
              <h3 className="text-2xl font-bold text-ink">Falta un paso: mandanos el mensaje</h3>
              <p className="mt-2 text-ink-soft">
                Ya lo dejamos escrito con tus datos. Al enviarlo por WhatsApp nos llega tu
                solicitud y te respondemos dentro de las 24 horas hábiles.
              </p>
              <p className="mt-5 rounded-md bg-[#EAF2E3] px-4 py-3 leading-relaxed whitespace-pre-line text-ink [overflow-wrap:anywhere]">
                {message}
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <a
                  href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-md bg-clay px-6 py-3.5 font-semibold text-white hover:bg-[#a14220]"
                >
                  Enviar por WhatsApp
                  <ArrowRight className="h-4 w-4" />
                </a>
                <button
                  type="button"
                  onClick={() => setReady(false)}
                  className="cursor-pointer rounded-md border-2 border-ink px-6 py-3 font-semibold text-ink hover:bg-ink hover:text-white"
                >
                  Corregir datos
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={submit} className="grid gap-5 text-sm font-semibold text-ink sm:grid-cols-2">
              <label>
                Nombre o estudio
                <input
                  required
                  autoComplete="name"
                  value={form.name}
                  onChange={set('name')}
                  className={`${field} font-normal`}
                />
              </label>
              <label>
                WhatsApp
                <input
                  required
                  type="tel"
                  autoComplete="tel"
                  placeholder="11 4567-8901"
                  value={form.phone}
                  onChange={set('phone')}
                  className={`${field} font-normal`}
                />
              </label>
              <label>
                Consorcios que administrás
                <select value={form.buildings} onChange={set('buildings')} className={`${field} font-normal`}>
                  <option>1 a 4 consorcios</option>
                  <option>5 a 15 consorcios</option>
                  <option>16 a 30 consorcios</option>
                  <option>Más de 30 consorcios</option>
                </select>
              </label>
              <label>
                Cómo liquidás hoy
                <select value={form.tool} onChange={set('tool')} className={`${field} font-normal`}>
                  <option>Planillas de Excel o Google Sheets</option>
                  <option>Otro sistema de gestión</option>
                  <option>A mano o con un estudio contable</option>
                </select>
              </label>
              <button
                type="submit"
                className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-md bg-clay px-6 py-3.5 text-base text-white hover:bg-[#a14220] sm:col-span-2"
              >
                Solicitar acceso
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
