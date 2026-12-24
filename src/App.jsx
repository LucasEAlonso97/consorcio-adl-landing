import { Access } from './components/Access';
import { Benefits } from './components/Benefits';
import { Demo } from './components/Demo';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ConsorcioAdlLogo } from './components/Logo';
import { Modules } from './components/Modules';

const YEAR = new Date().getFullYear();

export default function App() {
  return (
    <div className="min-h-screen overflow-x-clip bg-paper font-sans text-ink antialiased selection:bg-[#C5DDB0]">
      <Header />
      <main>
        <Hero />
        <Demo />
        <Modules />
        <Benefits />
        <Access />
      </main>
      <footer className="border-t-8 border-ink bg-paper px-4 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <ConsorcioAdlLogo className="h-10" />
          <p className="text-sm text-ink-soft">
            © {YEAR} Consorcio ADL. Gestión para administraciones de propiedad horizontal.
          </p>
        </div>
      </footer>
    </div>
  );
}
