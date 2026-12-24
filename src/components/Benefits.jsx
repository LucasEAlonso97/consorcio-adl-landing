const BENEFITS = [
  {
    title: 'Los vecinos entran solos',
    text: 'Cada edificio tiene su acceso web por enlace o por código QR en la cartelera. Desde ahí consultan su liquidación y cargan reclamos, sin instalar nada.'
  },
  {
    title: 'La carga inicial la hacemos nosotros',
    text: 'Importamos unidades, titulares y coeficientes desde tus planillas actuales, para que empieces a operar sin volver a tipear todo.'
  },
  {
    title: 'El costo acompaña tu cartera',
    text: 'Sirve desde los primeros consorcios hasta carteras más grandes, sin contratos forzosos ni módulos que no vas a usar.'
  }
];

export function Benefits() {
  return (
    <section id="beneficios" className="bg-paper px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[1fr_1.35fr] lg:gap-16">
        <h2 className="display text-3xl leading-tight text-ink sm:text-[2.75rem]">
          Hecho para administraciones independientes
        </h2>
        <dl className="border-t-2 border-ink">
          {BENEFITS.map((b) => (
            <div key={b.title} className="border-b border-line py-6 sm:py-7">
              <dt className="text-xl font-bold text-ink sm:text-2xl">{b.title}</dt>
              <dd className="mt-2 max-w-xl leading-relaxed text-ink-soft">{b.text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
