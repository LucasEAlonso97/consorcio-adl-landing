import React, { useState, useMemo } from 'react';
import {
  Building2,
  Calculator,
  Wrench,
  ShieldAlert,
  CheckCircle2,
  ArrowRight,
  Plus,
  Trash2,
  FileText,
  Clock,
  AlertTriangle,
  Phone,
  Check,
  Sparkles,
  Users,
  Layers,
  Eye,
  X,
  Download,
  ChevronRight,
  SlidersHorizontal
} from 'lucide-react';

// Logo oficial de Consorcio ADL recreado en SVG vectorial de alta precisión
const ConsorcioAdlLogo = ({ className = 'h-11', showText = true }) => (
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

const INITIAL_BUILDINGS = {
  cabildo: {
    id: 'cabildo',
    name: 'Consorcio Av. Cabildo 2450',
    neighborhood: 'Belgrano, CABA',
    cuit: '30-71548920-4',
    unitsCount: 18,
    period: 'Noviembre 2026',
    units: [
      { uf: 'UF 01', label: 'PB "A"', owner: 'Martínez, Roberto', coef: 12.5 },
      { uf: 'UF 02', label: '1° "A"', owner: 'Gómez, Laura', coef: 18.0 },
      { uf: 'UF 03', label: '1° "B"', owner: 'Suárez, Carlos', coef: 16.5 },
      { uf: 'UF 04', label: '2° "A"', owner: 'Fernández, Ana', coef: 26.5 },
      { uf: 'UF 05', label: '2° "B"', owner: 'Pereyra, Diego', coef: 26.5 }
    ],
    expenses: [
      { id: 1, concept: 'Abono mensual mantenimiento ascensor (Otis)', category: 'Ordinaria A', amount: 195000 },
      { id: 2, concept: 'Limpieza de espacios comunes y palieres', category: 'Ordinaria A', amount: 260000 },
      { id: 3, concept: 'Seguro integral de consorcio - Cuota 06/12', category: 'Ordinaria A', amount: 142000 },
      { id: 4, concept: 'Impermeabilización preventiva terraza sector B', category: 'Extraordinaria', amount: 310000 }
    ]
  },
  echeverria: {
    id: 'echeverria',
    name: 'Edificio Echeverría 1820',
    neighborhood: 'Núñez, CABA',
    cuit: '30-71892341-9',
    unitsCount: 12,
    period: 'Noviembre 2026',
    units: [
      { uf: 'UF 01', label: 'PB "1"', owner: 'Roldán, Patricia', coef: 21.0 },
      { uf: 'UF 02', label: '1° "1"', owner: 'Benítez, Mariano', coef: 27.5 },
      { uf: 'UF 03', label: '2° "1"', owner: 'Sosa, Valeria', coef: 25.5 },
      { uf: 'UF 04', label: '3° "1"', owner: 'Acosta, Hernán', coef: 26.0 }
    ],
    expenses: [
      { id: 11, concept: 'Servicio de limpieza semanal y vereda', category: 'Ordinaria A', amount: 185000 },
      { id: 12, concept: 'Mantenimiento bomba elevadora de agua', category: 'Ordinaria A', amount: 98000 },
      { id: 13, concept: 'Suministro eléctrico espacios comunes (Edenor)', category: 'Ordinaria A', amount: 74500 }
    ]
  }
};

const INITIAL_TICKETS = [
  {
    id: 'REC-104',
    unit: '2° "A"',
    resident: 'Ana Fernández',
    title: 'Filtración en cielorraso de baño principal',
    category: 'Plomería',
    status: 'En curso',
    provider: 'Sanitarios Norte SRL',
    date: 'Hace 2 horas',
    hasPhoto: true
  },
  {
    id: 'REC-103',
    unit: 'PB "A"',
    resident: 'Roberto Martínez',
    title: 'Cerradura electromagnética de hall sin retención',
    category: 'Cerrajería / Accesos',
    status: 'Pendiente',
    provider: 'Sin asignar',
    date: 'Ayer, 19:40',
    hasPhoto: true
  },
  {
    id: 'REC-101',
    unit: '1° "B"',
    resident: 'Carlos Suárez',
    title: 'Luminaria de emergencia quemada en descanso 1° piso',
    category: 'Electricidad',
    status: 'Resuelto',
    provider: 'ElectroGBA Matriculados',
    date: '14 Nov',
    hasPhoto: false
  }
];

const COMPLIANCE_ITEMS = [
  {
    id: 1,
    item: 'Recarga y control de matafuegos (Ley 2231 / IRAM 3517)',
    building: 'Av. Cabildo 2450',
    dueDate: '28 Dic 2026',
    daysLeft: 12,
    status: 'urgent',
    norm: 'Obligatorio GCBA'
  },
  {
    id: 2,
    item: 'Limpieza y desinfección semestral de tanques de agua',
    building: 'Av. Cabildo 2450',
    dueDate: '15 Ene 2027',
    daysLeft: 30,
    status: 'warning',
    norm: 'Ord. 45.593'
  },
  {
    id: 3,
    item: 'Oblea y conservación mensual de ascensores',
    building: 'Echeverría 1820',
    dueDate: '05 Feb 2027',
    daysLeft: 51,
    status: 'ok',
    norm: 'Ley 161'
  },
  {
    id: 4,
    item: 'Renovación póliza Seguro Integral de Consorcio',
    building: 'Av. Cabildo 2450',
    dueDate: '20 Mar 2027',
    daysLeft: 94,
    status: 'ok',
    norm: 'Art. 2067 CCyC'
  }
];

export default function App() {
  const [activeTab, setActiveTab] = useState('liquidacion');
  const [selectedBuildingKey, setSelectedBuildingKey] = useState('cabildo');
  const [buildingsData, setBuildingsData] = useState(INITIAL_BUILDINGS);

  const [newConcept, setNewConcept] = useState('');
  const [newAmount, setNewAmount] = useState('');
  const [newCategory, setNewCategory] = useState('Ordinaria A');
  const [showPdfPreview, setShowPdfPreview] = useState(false);

  const [tickets, setTickets] = useState(INITIAL_TICKETS);
  const [ticketFilter, setTicketFilter] = useState('Todos');

  const [leadForm, setLeadForm] = useState({
    name: '',
    whatsapp: '',
    buildingsCount: '5 a 15 consorcios',
    currentTool: 'Planillas de Excel / Google Sheets'
  });
  const [submitted, setSubmitted] = useState(false);

  const currentBuilding = buildingsData[selectedBuildingKey];

  const totalExpenses = useMemo(
    () => currentBuilding.expenses.reduce((acc, item) => acc + item.amount, 0),
    [currentBuilding]
  );

  const ordinaryTotal = useMemo(
    () =>
      currentBuilding.expenses
        .filter((e) => e.category !== 'Extraordinaria')
        .reduce((acc, item) => acc + item.amount, 0),
    [currentBuilding]
  );

  const extraordinaryTotal = totalExpenses - ordinaryTotal;

  const formatARS = (value) =>
    new Intl.NumberFormat('es-AR', {
      style: 'currency',
      currency: 'ARS',
      maximumFractionDigits: 0
    }).format(value);

  const handleAddExpense = (e) => {
    e.preventDefault();
    const numericAmount = Number(newAmount);
    if (!newConcept.trim() || !numericAmount || numericAmount <= 0) return;

    setBuildingsData((prev) => ({
      ...prev,
      [selectedBuildingKey]: {
        ...prev[selectedBuildingKey],
        expenses: [
          ...prev[selectedBuildingKey].expenses,
          {
            id: Date.now(),
            concept: newConcept.trim(),
            category: newCategory,
            amount: numericAmount
          }
        ]
      }
    }));
    setNewConcept('');
    setNewAmount('');
  };

  const handleRemoveExpense = (id) => {
    setBuildingsData((prev) => ({
      ...prev,
      [selectedBuildingKey]: {
        ...prev[selectedBuildingKey],
        expenses: prev[selectedBuildingKey].expenses.filter((item) => item.id !== id)
      }
    }));
  };

  const handleCycleTicketStatus = (id) => {
    const order = ['Pendiente', 'En curso', 'Resuelto'];
    setTickets((prev) =>
      prev.map((t) => {
        if (t.id !== id) return t;
        const nextStatus = order[(order.indexOf(t.status) + 1) % order.length];
        return {
          ...t,
          status: nextStatus,
          provider:
            nextStatus !== 'Pendiente' && t.provider === 'Sin asignar'
              ? 'Mantenimiento Integral CABA'
              : t.provider
        };
      })
    );
  };

  const filteredTickets = useMemo(() => {
    if (ticketFilter === 'Todos') return tickets;
    return tickets.filter((t) => t.status === ticketFilter);
  }, [tickets, ticketFilter]);

  const handleLeadSubmit = (e) => {
    e.preventDefault();
    if (!leadForm.name.trim() || !leadForm.whatsapp.trim()) return;
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen overflow-x-clip bg-[#FAF9F6] text-[#1E293B] font-sans antialiased selection:bg-[#6B9E3E]/20 selection:text-[#0F2942]">
      {/* Header / Navbar */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#E5E1D8]">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-2 sm:gap-4">
          <a href="#" className="focus:outline-none shrink-0">
            <ConsorcioAdlLogo className="h-9 sm:h-11" />
          </a>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-[#475569]">
            <a
              href="#solucion"
              className="hover:text-[#0F2942] transition-colors whitespace-nowrap"
            >
              Módulos
            </a>
            <a
              href="#demo"
              className="hover:text-[#0F2942] transition-colors whitespace-nowrap"
            >
              Demo interactiva
            </a>
            <a
              href="#beneficios"
              className="hover:text-[#0F2942] transition-colors whitespace-nowrap"
            >
              Beneficios
            </a>
          </nav>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <a
              href="#acceso-anticipado"
              className="inline-flex items-center gap-1.5 sm:gap-2 px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-lg bg-[#0F2942] text-white text-xs sm:text-sm font-semibold hover:bg-[#193B5C] transition-all shadow-sm whitespace-nowrap"
            >
              Solicitar acceso
              <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
            </a>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-12 pb-14 sm:pt-20 sm:pb-24 px-4 sm:px-6 lg:px-8 border-b border-[#E5E1D8] bg-gradient-to-b from-white via-[#FAF9F6] to-[#F4F1EA]">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#DCE4D5] text-xs font-semibold text-[#3F6212] mb-6 sm:mb-7 shadow-xs">
              <span className="w-2 h-2 rounded-full bg-[#6B9E3E] shrink-0" />
              <span>Plataforma integral para administradores de consorcios</span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-[54px] font-bold tracking-tight text-[#0F172A] leading-[1.14] sm:leading-[1.12]">
              Administración de consorcios clara, trazable y{' '}
              <span className="text-[#4D7C2B]">sin planillas manuales</span>
            </h1>

            <p className="mt-5 sm:mt-6 text-base sm:text-xl text-[#475569] leading-relaxed max-w-2xl mx-auto font-normal">
              Automatizá la liquidación mensual de expensas por coeficiente, centralizá los
              reclamos de propietarios con respaldo fotográfico y controlá los vencimientos
              obligatorios de cada edificio desde un único entorno web.
            </p>

            <div className="mt-8 sm:mt-9 flex flex-col sm:flex-row items-center justify-center gap-3.5">
              <a
                href="#acceso-anticipado"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3.5 rounded-lg bg-[#C85A32] text-white font-semibold text-sm sm:text-base hover:bg-[#B24D28] transition-all shadow-sm"
              >
                <span>Solicitar prueba gratuita (2 edificios)</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </a>
              <a
                href="#demo"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-3.5 rounded-lg bg-white border border-[#CBD5E1] text-[#1E293B] font-semibold text-sm sm:text-base hover:border-[#94A3B8] hover:bg-[#F8FAFC] transition-colors"
              >
                Explorar demostración
              </a>
            </div>

            {/* Indicadores clave */}
            <div className="mt-10 sm:mt-12 pt-8 border-t border-[#E5E1D8] grid grid-cols-1 sm:grid-cols-3 gap-5 sm:gap-6 text-left sm:text-center">
              <div>
                <p className="text-xs uppercase tracking-wider font-semibold text-[#64748B]">
                  Enfoque operativo
                </p>
                <p className="mt-1 text-sm font-semibold text-[#0F172A]">
                  Carteras de 3 a 30 edificios
                </p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider font-semibold text-[#64748B]">
                  Acceso para vecinos
                </p>
                <p className="mt-1 text-sm font-semibold text-[#0F172A]">
                  Portal web sin descarga de aplicaciones
                </p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider font-semibold text-[#64748B]">
                  Cumplimiento normativo
                </p>
                <p className="mt-1 text-sm font-semibold text-[#0F172A]">
                  Alertas preventivas CABA y GBA
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Product Preview */}
      <section id="demo" className="py-12 sm:py-20 px-3 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6 sm:mb-8">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#5B9BD5]">
                Vista previa interactiva
              </span>
              <h2 className="mt-1.5 text-2xl sm:text-3xl font-bold text-[#0F172A]">
                Operá un consorcio de ejemplo en tiempo real
              </h2>
            </div>
            <p className="text-sm text-[#475569] max-w-md">
              Probá el prorrateo automático de gastos, el seguimiento de órdenes de trabajo y el
              calendario legal de mantenimiento.
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-[#DCE1E7] shadow-[0_20px_50px_rgba(15,23,42,0.06)] overflow-hidden">
            {/* Barra superior de aplicación */}
            <div className="bg-[#F8FAFC] border-b border-[#E2E8F0] px-3.5 sm:px-6 py-3.5 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
                <div className="hidden sm:flex items-center gap-1.5 shrink-0">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#CBD5E1]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#CBD5E1]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#CBD5E1]" />
                </div>
                <div className="hidden sm:block h-4 w-px bg-[#CBD5E1] shrink-0" />
                <div className="flex items-center gap-2 min-w-0">
                  <Building2 className="w-4 h-4 text-[#6B9E3E] shrink-0" />
                  <select
                    value={selectedBuildingKey}
                    onChange={(e) => setSelectedBuildingKey(e.target.value)}
                    aria-label="Seleccionar consorcio de demostración"
                    className="bg-white border border-[#CBD5E1] rounded-md px-2 sm:px-2.5 py-1 text-xs font-semibold text-[#0F172A] focus:outline-none focus:border-[#5B9BD5] max-w-full truncate"
                  >
                    <option value="cabildo">
                      Consorcio Av. Cabildo 2450 (18 UF)
                    </option>
                    <option value="echeverria">
                      Edificio Echeverría 1820 (12 UF)
                    </option>
                  </select>
                </div>
              </div>

              <div className="flex items-center gap-3 text-xs text-[#64748B] shrink-0">
                <span className="hidden sm:inline">CUIT {currentBuilding.cuit}</span>
                <span className="px-2.5 py-1 rounded-md bg-[#EEF5E8] text-[#3F6212] font-semibold">
                  Período: {currentBuilding.period}
                </span>
              </div>
            </div>

            {/* Navegación de módulos */}
            <div className="grid grid-cols-3 border-b border-[#E2E8F0] bg-[#FAF9F6]">
              <button
                onClick={() => setActiveTab('liquidacion')}
                className={`py-3 sm:py-4 px-2 sm:px-6 text-[11px] sm:text-sm font-semibold flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 border-b-2 transition-all cursor-pointer text-center ${
                  activeTab === 'liquidacion'
                    ? 'border-[#6B9E3E] text-[#0F172A] bg-white'
                    : 'border-transparent text-[#64748B] hover:text-[#1E293B]'
                }`}
              >
                <Calculator className="w-4 h-4 text-[#6B9E3E] shrink-0" />
                <span>Liquidación</span>
              </button>

              <button
                onClick={() => setActiveTab('reclamos')}
                className={`py-3 sm:py-4 px-2 sm:px-6 text-[11px] sm:text-sm font-semibold flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 border-b-2 transition-all cursor-pointer text-center ${
                  activeTab === 'reclamos'
                    ? 'border-[#5B9BD5] text-[#0F172A] bg-white'
                    : 'border-transparent text-[#64748B] hover:text-[#1E293B]'
                }`}
              >
                <Wrench className="w-4 h-4 text-[#5B9BD5] shrink-0" />
                <span>Reclamos</span>
                <span className="hidden sm:inline-flex items-center justify-center px-2 py-0.5 text-[11px] rounded-full bg-[#E0F2FE] text-[#0369A1]">
                  {tickets.filter((t) => t.status !== 'Resuelto').length}
                </span>
              </button>

              <button
                onClick={() => setActiveTab('vencimientos')}
                className={`py-3 sm:py-4 px-2 sm:px-6 text-[11px] sm:text-sm font-semibold flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 border-b-2 transition-all cursor-pointer text-center ${
                  activeTab === 'vencimientos'
                    ? 'border-[#C85A32] text-[#0F172A] bg-white'
                    : 'border-transparent text-[#64748B] hover:text-[#1E293B]'
                }`}
              >
                <ShieldAlert className="w-4 h-4 text-[#C85A32] shrink-0" />
                <span>Vencimientos</span>
              </button>
            </div>

            {/* Contenido de pestañas */}
            <div className="p-4 sm:p-8 bg-white">
              {activeTab === 'liquidacion' && (
                <div className="space-y-6">
                  {/* KPIs superiores */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
                    <div className="p-4 rounded-xl bg-[#FAF9F6] border border-[#E5E1D8] min-w-0">
                      <p className="text-xs font-medium text-[#64748B]">
                        Total gastos del período
                      </p>
                      <p className="mt-1 text-xl sm:text-2xl font-bold text-[#0F172A]">
                        {formatARS(totalExpenses)}
                      </p>
                    </div>
                    <div className="p-4 rounded-xl bg-[#FAF9F6] border border-[#E5E1D8] min-w-0">
                      <p className="text-xs font-medium text-[#64748B]">
                        Expensas Ordinarias (A)
                      </p>
                      <p className="mt-1 text-xl sm:text-2xl font-bold text-[#3F6212]">
                        {formatARS(ordinaryTotal)}
                      </p>
                    </div>
                    <div className="p-4 rounded-xl bg-[#FAF9F6] border border-[#E5E1D8] min-w-0">
                      <p className="text-xs font-medium text-[#64748B]">
                        Expensas Extraordinarias
                      </p>
                      <p className="mt-1 text-xl sm:text-2xl font-bold text-[#3B596D]">
                        {formatARS(extraordinaryTotal)}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-7">
                    {/* Columna izquierda: Gastos */}
                    <div className="lg:col-span-6 min-w-0 space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="text-sm font-bold text-[#0F172A]">
                          Comprobantes imputados ({currentBuilding.expenses.length})
                        </h3>
                        <span className="text-xs text-[#64748B]">
                          Rubros según Mis Expensas
                        </span>
                      </div>

                      <div className="space-y-2.5">
                        {currentBuilding.expenses.map((exp) => (
                          <div
                            key={exp.id}
                            className="flex flex-col sm:flex-row sm:items-center justify-between p-3.5 rounded-xl bg-[#FAF9F6] border border-[#E5E1D8] gap-2.5"
                          >
                            <div className="min-w-0">
                              <p className="text-sm font-medium text-[#1E293B] break-words">
                                {exp.concept}
                              </p>
                              <span
                                className={`inline-block mt-1 text-[11px] font-semibold px-2 py-0.5 rounded ${
                                  exp.category === 'Extraordinaria'
                                    ? 'bg-[#E0F2FE] text-[#0369A1]'
                                    : 'bg-[#EEF5E8] text-[#3F6212]'
                                }`}
                              >
                                {exp.category}
                              </span>
                            </div>
                            <div className="flex items-center justify-between sm:justify-end gap-3 pt-2 sm:pt-0 border-t sm:border-t-0 border-[#E5E1D8] shrink-0">
                              <span className="text-sm font-bold text-[#0F172A]">
                                {formatARS(exp.amount)}
                              </span>
                              {currentBuilding.expenses.length > 1 && (
                                <button
                                  type="button"
                                  onClick={() => handleRemoveExpense(exp.id)}
                                  title="Quitar comprobante"
                                  className="text-[#94A3B8] hover:text-[#DC2626] transition-colors cursor-pointer"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Formulario para agregar gasto */}
                      <form
                        onSubmit={handleAddExpense}
                        className="p-3.5 sm:p-4 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] space-y-3"
                      >
                        <p className="text-xs font-semibold text-[#475569]">
                          Simular carga de nuevo comprobante:
                        </p>
                        <div className="grid grid-cols-1 sm:grid-cols-12 gap-2">
                          <input
                            type="text"
                            placeholder="Ej: Reparación portero eléctrico"
                            value={newConcept}
                            onChange={(e) => setNewConcept(e.target.value)}
                            className="w-full sm:col-span-6 px-3 py-2 text-sm bg-white border border-[#CBD5E1] rounded-lg focus:outline-none focus:border-[#5B9BD5]"
                          />
                          <select
                            value={newCategory}
                            onChange={(e) => setNewCategory(e.target.value)}
                            className="w-full sm:col-span-3 px-2.5 py-2 text-xs font-medium bg-white border border-[#CBD5E1] rounded-lg focus:outline-none focus:border-[#5B9BD5]"
                          >
                            <option value="Ordinaria A">Ordinaria A</option>
                            <option value="Extraordinaria">Extraordinaria</option>
                          </select>
                          <input
                            type="number"
                            placeholder="Monto ($)"
                            value={newAmount}
                            onChange={(e) => setNewAmount(e.target.value)}
                            className="w-full sm:col-span-3 px-3 py-2 text-sm bg-white border border-[#CBD5E1] rounded-lg focus:outline-none focus:border-[#5B9BD5]"
                          />
                        </div>
                        <button
                          type="submit"
                          className="w-full py-2.5 px-3 rounded-lg bg-[#0F2942] text-white text-xs font-semibold hover:bg-[#193B5C] transition-colors inline-flex items-center justify-center gap-1.5 cursor-pointer text-center"
                        >
                          <Plus className="w-4 h-4 shrink-0" />
                          <span>Agregar y recalcular prorrateo</span>
                        </button>
                      </form>
                    </div>

                    {/* Columna derecha: Prorrateo por Unidad Funcional */}
                    <div className="lg:col-span-6 min-w-0 flex flex-col justify-between bg-[#FAF9F6] rounded-xl p-4 sm:p-5 border border-[#E5E1D8]">
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                          <div>
                            <h3 className="text-sm font-bold text-[#0F172A]">
                              Prorrateo por Unidad Funcional
                            </h3>
                            <p className="text-xs text-[#64748B]">
                              Cálculo automático según reglamento de copropiedad
                            </p>
                          </div>
                          <span className="text-xs font-semibold px-2.5 py-1 rounded bg-white border border-[#E2E8F0] text-[#334155] shrink-0">
                            100% Coef.
                          </span>
                        </div>

                        <div className="overflow-x-auto bg-white rounded-lg border border-[#E2E8F0]">
                          <table className="w-full text-left text-xs sm:text-sm">
                            <thead>
                              <tr className="border-b border-[#E2E8F0] bg-[#F8FAFC] text-[#64748B] text-[11px] sm:text-xs">
                                <th className="py-2.5 px-2.5 sm:px-3 font-semibold whitespace-nowrap">
                                  Unidad
                                </th>
                                <th className="py-2.5 px-2.5 sm:px-3 font-semibold whitespace-nowrap">
                                  Titular
                                </th>
                                <th className="py-2.5 px-2 sm:px-3 font-semibold text-right whitespace-nowrap">
                                  %
                                </th>
                                <th className="py-2.5 px-2.5 sm:px-3 font-semibold text-right whitespace-nowrap">
                                  A abonar
                                </th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-[#F1F5F9]">
                              {currentBuilding.units.map((u) => {
                                const share = Math.round((totalExpenses * u.coef) / 100);
                                return (
                                  <tr key={u.uf} className="hover:bg-[#F8FAFC]">
                                    <td className="py-2.5 px-2.5 sm:px-3 font-semibold text-[#0F172A] whitespace-nowrap">
                                      {u.label}
                                    </td>
                                    <td className="py-2.5 px-2.5 sm:px-3 text-[#475569] whitespace-nowrap">
                                      {u.owner}
                                    </td>
                                    <td className="py-2.5 px-2 sm:px-3 text-right text-[#64748B] font-mono text-xs whitespace-nowrap">
                                      {u.coef.toFixed(1)}%
                                    </td>
                                    <td className="py-2.5 px-2.5 sm:px-3 text-right font-bold text-[#0F172A] whitespace-nowrap">
                                      {formatARS(share)}
                                    </td>
                                  </tr>
                                );
                              })}
                            </tbody>
                          </table>
                        </div>
                      </div>

                      <div className="mt-5 pt-4 border-t border-[#E5E1D8] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <p className="text-xs text-[#64748B]">
                          Formato listo para distribución digital y cobranza.
                        </p>
                        <button
                          type="button"
                          onClick={() => setShowPdfPreview(true)}
                          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#6B9E3E] text-white text-xs font-semibold hover:bg-[#5B8734] transition-colors cursor-pointer shrink-0"
                        >
                          <Eye className="w-4 h-4 shrink-0" />
                          <span>Previsualizar PDF</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'reclamos' && (
                <div className="space-y-5">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <h3 className="text-base font-bold text-[#0F172A]">
                        Bandeja centralizada de novedades y órdenes de trabajo
                      </h3>
                      <p className="text-xs text-[#64748B]">
                        Los consorcistas reportan incidencias desde un enlace web con evidencia
                        fotográfica, sin canales informales.
                      </p>
                    </div>

                    <div className="inline-flex flex-wrap rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-1 self-start">
                      {['Todos', 'Pendiente', 'En curso', 'Resuelto'].map((status) => (
                        <button
                          key={status}
                          type="button"
                          onClick={() => setTicketFilter(status)}
                          className={`px-2.5 sm:px-3 py-1 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                            ticketFilter === status
                              ? 'bg-white text-[#0F172A] shadow-xs'
                              : 'text-[#64748B] hover:text-[#1E293B]'
                          }`}
                        >
                          {status}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {filteredTickets.map((ticket) => {
                      const badgeStyles =
                        ticket.status === 'Resuelto'
                          ? 'bg-[#EEF5E8] text-[#3F6212] border-[#D5E6C5]'
                          : ticket.status === 'En curso'
                          ? 'bg-[#E0F2FE] text-[#0369A1] border-[#BAE6FD]'
                          : 'bg-[#FEF3C7] text-[#92400E] border-[#FDE68A]';

                      return (
                        <div
                          key={ticket.id}
                          className="p-4 sm:p-5 rounded-xl bg-[#FAF9F6] border border-[#E5E1D8] flex flex-col justify-between gap-4 min-w-0"
                        >
                          <div>
                            <div className="flex items-center justify-between gap-2 mb-3">
                              <span className="text-xs font-mono font-bold text-[#475569]">
                                {ticket.id} · {ticket.unit}
                              </span>
                              <span
                                className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full border shrink-0 ${badgeStyles}`}
                              >
                                {ticket.status}
                              </span>
                            </div>

                            <h4 className="font-bold text-sm text-[#0F172A] leading-snug">
                              {ticket.title}
                            </h4>

                            <div className="mt-3 space-y-1 text-xs text-[#64748B]">
                              <p>
                                <span className="font-medium text-[#334155]">Reportó:</span>{' '}
                                {ticket.resident} ({ticket.date})
                              </p>
                              <p>
                                <span className="font-medium text-[#334155]">Proveedor:</span>{' '}
                                {ticket.provider}
                              </p>
                            </div>

                            {ticket.hasPhoto && (
                              <span className="mt-3 inline-flex items-center gap-1.5 text-[11px] font-medium text-[#0369A1] bg-white px-2.5 py-1 rounded border border-[#E2E8F0]">
                                <FileText className="w-3.5 h-3.5 shrink-0" />
                                <span>Fotografía adjunta verificada</span>
                              </span>
                            )}
                          </div>

                          <button
                            type="button"
                            onClick={() => handleCycleTicketStatus(ticket.id)}
                            className="w-full py-2 px-3 rounded-lg bg-white border border-[#CBD5E1] text-xs font-semibold text-[#1E293B] hover:border-[#0F2942] hover:text-[#0F2942] transition-colors cursor-pointer flex items-center justify-center gap-1.5"
                          >
                            <span>Actualizar estado</span>
                            <ChevronRight className="w-3.5 h-3.5 shrink-0" />
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {activeTab === 'vencimientos' && (
                <div className="space-y-5">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <h3 className="text-base font-bold text-[#0F172A]">
                        Calendario de mantenimiento preventivo y obligaciones legales
                      </h3>
                      <p className="text-xs text-[#64748B]">
                        Control centralizado de certificaciones periódicas para evitar
                        infracciones y garantizar cobertura de seguros.
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-3 text-xs">
                      <span className="inline-flex items-center gap-1.5 text-[#991B1B] font-semibold">
                        <span className="w-2 h-2 rounded-full bg-[#DC2626]" />1 Próximo
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-[#92400E] font-semibold">
                        <span className="w-2 h-2 rounded-full bg-[#D97706]" />1 En atención
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-[#3F6212] font-semibold">
                        <span className="w-2 h-2 rounded-full bg-[#6B9E3E]" />2 Vigentes
                      </span>
                    </div>
                  </div>

                  <div className="divide-y divide-[#E2E8F0] border border-[#E2E8F0] rounded-xl overflow-hidden">
                    {COMPLIANCE_ITEMS.map((c) => {
                      const isUrgent = c.status === 'urgent';
                      const isWarning = c.status === 'warning';
                      return (
                        <div
                          key={c.id}
                          className="p-4 bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-[#FAF9F6] transition-colors"
                        >
                          <div className="flex items-start gap-3 min-w-0">
                            <div
                              className={`mt-0.5 p-2 rounded-lg shrink-0 ${
                                isUrgent
                                  ? 'bg-[#FEE2E2] text-[#DC2626]'
                                  : isWarning
                                  ? 'bg-[#FEF3C7] text-[#D97706]'
                                  : 'bg-[#EEF5E8] text-[#3F6212]'
                              }`}
                            >
                              {isUrgent ? (
                                <AlertTriangle className="w-4 h-4" />
                              ) : isWarning ? (
                                <Clock className="w-4 h-4" />
                              ) : (
                                <CheckCircle2 className="w-4 h-4" />
                              )}
                            </div>
                            <div className="min-w-0">
                              <p className="text-sm font-bold text-[#0F172A]">{c.item}</p>
                              <p className="text-xs text-[#64748B] mt-0.5">
                                {c.building} · Marco: {c.norm}
                              </p>
                            </div>
                          </div>

                          <div className="flex items-center justify-between sm:justify-end gap-4 pl-11 sm:pl-0 shrink-0">
                            <div className="text-left sm:text-right">
                              <p className="text-xs font-bold text-[#0F172A]">
                                Vence: {c.dueDate}
                              </p>
                              <p
                                className={`text-[11px] font-semibold ${
                                  isUrgent
                                    ? 'text-[#DC2626]'
                                    : isWarning
                                    ? 'text-[#B45309]'
                                    : 'text-[#3F6212]'
                                }`}
                              >
                                En {c.daysLeft} días
                              </p>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Módulos del MVP */}
      <section id="solucion" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 border-t border-[#E5E1D8] bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-widest text-[#6B9E3E]">
              Alcance funcional
            </span>
            <h2 className="mt-2 text-2xl sm:text-4xl font-bold text-[#0F172A]">
              Tres pilares para profesionalizar la gestión diaria
            </h2>
            <p className="mt-3 text-[#475569] text-sm sm:text-base leading-relaxed">
              Sin módulos innecesarios ni curvas de aprendizaje extensas. Diseñado para resolver
              las tareas administrativas que mayor carga operativa generan cada mes.
            </p>
          </div>

          <div className="mt-10 sm:mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-7">
            <div className="p-6 sm:p-7 rounded-2xl bg-[#FAF9F6] border border-[#E5E1D8] flex flex-col justify-between">
              <div>
                <div className="w-11 h-11 rounded-xl bg-[#EEF5E8] text-[#3F6212] flex items-center justify-center mb-5">
                  <Calculator className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-[#0F172A]">
                  Liquidación y prorrateo automático
                </h3>
                <p className="mt-2.5 text-sm text-[#475569] leading-relaxed">
                  Cargá los gastos ordinarios y extraordinarios del período, asigná rubros y
                  obtené el cálculo exacto por porcentaje de unidad funcional y el resumen listo
                  para enviar en PDF.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-[#E5E1D8] text-xs font-semibold text-[#3F6212]">
                Elimina errores de fórmulas en planillas
              </div>
            </div>

            <div className="p-6 sm:p-7 rounded-2xl bg-[#FAF9F6] border border-[#E5E1D8] flex flex-col justify-between">
              <div>
                <div className="w-11 h-11 rounded-xl bg-[#E0F2FE] text-[#0369A1] flex items-center justify-center mb-5">
                  <Wrench className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-[#0F172A]">
                  Gestión trazable de reclamos
                </h3>
                <p className="mt-2.5 text-sm text-[#475569] leading-relaxed">
                  Cada incidencia queda registrada con fecha, unidad, categoría, evidencia
                  fotográfica y proveedor asignado, manteniendo informados a propietarios e
                  inquilinos sin llamadas reiteradas.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-[#E5E1D8] text-xs font-semibold text-[#0369A1]">
                Historial auditado por unidad y edificio
              </div>
            </div>

            <div className="p-6 sm:p-7 rounded-2xl bg-[#FAF9F6] border border-[#E5E1D8] flex flex-col justify-between">
              <div>
                <div className="w-11 h-11 rounded-xl bg-[#FCECE6] text-[#C85A32] flex items-center justify-center mb-5">
                  <ShieldAlert className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-[#0F172A]">
                  Control de vencimientos obligatorios
                </h3>
                <p className="mt-2.5 text-sm text-[#475569] leading-relaxed">
                  Alertas anticipadas para recarga de matafuegos, limpieza de tanques de agua,
                  conservación de ascensores, seguros y certificaciones exigidas por normativa
                  vigente.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-[#E5E1D8] text-xs font-semibold text-[#C85A32]">
                Prevención de multas y observaciones
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Beneficios operativos */}
      <section
        id="beneficios"
        className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#F4F1EA] border-t border-[#E5E1D8]"
      >
        <div className="max-w-7xl mx-auto">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-widest text-[#3B596D]">
              Ventajas competitivas
            </span>
            <h2 className="mt-2 text-2xl sm:text-4xl font-bold text-[#0F172A]">
              Pensado para la realidad de las administraciones independientes
            </h2>
            <p className="mt-3 text-[#475569] text-sm sm:text-base leading-relaxed">
              Una solución enfocada en resolver los procesos críticos del día a día, con rápida
              adopción por parte de tu equipo y de los consorcistas.
            </p>
          </div>

          <div className="mt-10 sm:mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-7">
            <div className="p-6 sm:p-7 rounded-2xl bg-white border border-[#E2DDD3] shadow-xs">
              <div className="w-11 h-11 rounded-xl bg-[#EEF5E8] text-[#3F6212] flex items-center justify-center mb-5">
                <Users className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-[#0F172A]">
                Portal web directo para consorcistas
              </h3>
              <p className="mt-2.5 text-sm text-[#475569] leading-relaxed">
                Cada edificio cuenta con un acceso web propio mediante enlace o código QR en
                cartelera. Los propietarios consultan sus liquidaciones y reportan novedades desde
                cualquier navegador, sin descargar aplicaciones.
              </p>
            </div>

            <div className="p-6 sm:p-7 rounded-2xl bg-white border border-[#E2DDD3] shadow-xs">
              <div className="w-11 h-11 rounded-xl bg-[#E0F2FE] text-[#0369A1] flex items-center justify-center mb-5">
                <Layers className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-[#0F172A]">Puesta en marcha asistida</h3>
              <p className="mt-2.5 text-sm text-[#475569] leading-relaxed">
                Importamos la estructura de unidades funcionales, titulares y porcentuales desde
                tus planillas actuales para que comiences a operar de inmediato sin carga manual
                repetitiva.
              </p>
            </div>

            <div className="p-6 sm:p-7 rounded-2xl bg-white border border-[#E2DDD3] shadow-xs">
              <div className="w-11 h-11 rounded-xl bg-[#FCECE6] text-[#C85A32] flex items-center justify-center mb-5">
                <SlidersHorizontal className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-[#0F172A]">Estructura de costos previsible</h3>
              <p className="mt-2.5 text-sm text-[#475569] leading-relaxed">
                Modelo flexible diseñado para acompañarte desde tus primeros consorcios hasta
                carteras de mayor volumen, sin contratos forzosos ni módulos innecesarios.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Formulario de Acceso Anticipado */}
      <section
        id="acceso-anticipado"
        className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 border-t border-[#E5E1D8] bg-white"
      >
        <div className="max-w-5xl mx-auto">
          <div className="bg-[#FAF9F6] rounded-2xl border border-[#DFDBD0] shadow-sm overflow-hidden grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-5 p-6 sm:p-10 bg-[#F3F6F0] border-b lg:border-b-0 lg:border-r border-[#DFE5D8] flex flex-col justify-between">
              <div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-[#D4E0CA] text-xs font-semibold text-[#3F6212]">
                  <Sparkles className="w-3.5 h-3.5 shrink-0" />
                  <span>Programa piloto</span>
                </span>
                <h2 className="mt-4 text-2xl sm:text-3xl font-bold text-[#0F172A] leading-tight">
                  Evaluá Consorcio ADL en tu administración sin cargo
                </h2>
                <p className="mt-3 text-sm text-[#475569] leading-relaxed">
                  Estamos incorporando administraciones de CABA y GBA a nuestro programa inicial
                  para operar hasta 2 consorcios de forma gratuita.
                </p>

                <ul className="mt-6 space-y-3 text-sm text-[#1E293B]">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#6B9E3E] shrink-0 mt-0.5" />
                    <span>Licencia sin cargo para tus primeros 2 edificios.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#6B9E3E] shrink-0 mt-0.5" />
                    <span>Migración inicial de unidades y coeficientes incluida.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#6B9E3E] shrink-0 mt-0.5" />
                    <span>Acompañamiento directo durante el primer cierre mensual.</span>
                  </li>
                </ul>
              </div>

              <div className="mt-8 pt-5 border-t border-[#DCE3D5] text-xs text-[#64748B]">
                Sin compromiso de permanencia ni requerimiento de tarjeta de crédito.
              </div>
            </div>

            <div className="lg:col-span-7 p-6 sm:p-10 bg-white">
              {submitted ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-6">
                  <div className="w-14 h-14 rounded-full bg-[#EEF5E8] text-[#3F6212] flex items-center justify-center mb-4">
                    <Check className="w-7 h-7" />
                  </div>
                  <h3 className="text-2xl font-bold text-[#0F172A]">
                    Solicitud registrada correctamente
                  </h3>
                  <p className="mt-2.5 text-sm text-[#475569] max-w-md leading-relaxed">
                    Muchas gracias, <span className="font-semibold text-[#0F172A]">{leadForm.name}</span>.
                    Nuestro equipo se pondrá en contacto a la brevedad para coordinar una breve
                    presentación y configurar tu entorno de prueba.
                  </p>
                  <div className="mt-7 flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
                    <a
                      href={`https://wa.me/5491126887944?text=${encodeURIComponent(
                        `Hola, soy ${leadForm.name}. Me gustaría coordinar una demostración de Consorcio ADL (administro ${leadForm.buildingsCount}).`
                      )}`}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#6B9E3E] text-white text-sm font-semibold hover:bg-[#5B8734] transition-colors"
                    >
                      <Phone className="w-4 h-4 shrink-0" />
                      <span>Contactar por WhatsApp ahora</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="px-4 py-3 rounded-lg border border-[#CBD5E1] text-sm font-medium text-[#475569] hover:text-[#0F172A] cursor-pointer"
                    >
                      Modificar datos
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleLeadSubmit} className="space-y-5">
                  <div>
                    <h3 className="text-lg font-bold text-[#0F172A]">
                      Completá los datos de tu administración
                    </h3>
                    <p className="text-xs text-[#64748B] mt-1">
                      Te contactaremos dentro de las próximas 24 horas hábiles.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#334155] mb-1.5">
                        Nombre y apellido / Estudio *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Ej: Estudio Pérez & Asoc."
                        value={leadForm.name}
                        onChange={(e) => setLeadForm({ ...leadForm, name: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-lg bg-[#FAF9F6] border border-[#CBD5E1] text-sm focus:outline-none focus:border-[#0F2942] focus:bg-white"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#334155] mb-1.5">
                        Teléfono / WhatsApp de contacto *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="Ej: 11 4567-8901"
                        value={leadForm.whatsapp}
                        onChange={(e) => setLeadForm({ ...leadForm, whatsapp: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-lg bg-[#FAF9F6] border border-[#CBD5E1] text-sm focus:outline-none focus:border-[#0F2942] focus:bg-white"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#334155] mb-1.5">
                        Cantidad de consorcios administrados
                      </label>
                      <select
                        value={leadForm.buildingsCount}
                        onChange={(e) =>
                          setLeadForm({ ...leadForm, buildingsCount: e.target.value })
                        }
                        className="w-full px-3.5 py-2.5 rounded-lg bg-[#FAF9F6] border border-[#CBD5E1] text-sm focus:outline-none focus:border-[#0F2942] focus:bg-white"
                      >
                        <option>1 a 4 consorcios</option>
                        <option>5 a 15 consorcios</option>
                        <option>16 a 30 consorcios</option>
                        <option>Más de 30 consorcios</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#334155] mb-1.5">
                        Herramienta actual de liquidación
                      </label>
                      <select
                        value={leadForm.currentTool}
                        onChange={(e) =>
                          setLeadForm({ ...leadForm, currentTool: e.target.value })
                        }
                        className="w-full px-3.5 py-2.5 rounded-lg bg-[#FAF9F6] border border-[#CBD5E1] text-sm focus:outline-none focus:border-[#0F2942] focus:bg-white"
                      >
                        <option>Planillas de Excel / Google Sheets</option>
                        <option>Sistema de gestión tradicional</option>
                        <option>Procesamiento manual / Estudio contable</option>
                      </select>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 px-4 rounded-lg bg-[#C85A32] text-white font-semibold text-sm hover:bg-[#B24D28] transition-all shadow-sm flex items-center justify-center gap-2 cursor-pointer text-center"
                  >
                    <span>Solicitar acceso al programa piloto</span>
                    <ArrowRight className="w-4 h-4 shrink-0" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#E5E1D8] bg-[#FAF9F6] py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <ConsorcioAdlLogo className="h-9" />
          <p className="text-xs text-[#64748B] text-center sm:text-right">
            © {new Date().getFullYear()} Consorcio ADL · Plataforma de gestión para administraciones de propiedad horizontal.
          </p>
        </div>
      </footer>

      {/* Modal de Previsualización de Liquidación PDF */}
      {showPdfPreview && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full border border-[#CBD5E1] shadow-2xl overflow-hidden">
            <div className="px-4 sm:px-6 py-4 bg-[#F8FAFC] border-b border-[#E2E8F0] flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5 min-w-0">
                <FileText className="w-5 h-5 text-[#6B9E3E] shrink-0" />
                <span className="text-xs sm:text-sm font-bold text-[#0F172A] truncate">
                  Vista previa · Liquidación ({currentBuilding.period})
                </span>
              </div>
              <button
                type="button"
                onClick={() => setShowPdfPreview(false)}
                className="text-[#64748B] hover:text-[#0F172A] cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 sm:p-8 max-h-[75vh] overflow-y-auto space-y-6 text-sm">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#E2E8F0]">
                <ConsorcioAdlLogo className="h-10" />
                <div className="sm:text-right text-xs text-[#475569]">
                  <p className="font-bold text-[#0F172A] text-sm">{currentBuilding.name}</p>
                  <p>{currentBuilding.neighborhood}</p>
                  <p>CUIT: {currentBuilding.cuit}</p>
                </div>
              </div>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#64748B] mb-2">
                  Detalle de gastos del período
                </h4>
                <div className="overflow-x-auto border border-[#E2E8F0] rounded-lg">
                  <table className="w-full text-xs">
                    <thead className="bg-[#F8FAFC] text-[#64748B] border-b border-[#E2E8F0]">
                      <tr>
                        <th className="py-2 px-3 text-left">Concepto</th>
                        <th className="py-2 px-3 text-left whitespace-nowrap">Rubro</th>
                        <th className="py-2 px-3 text-right whitespace-nowrap">Importe</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#F1F5F9]">
                      {currentBuilding.expenses.map((exp) => (
                        <tr key={exp.id}>
                          <td className="py-2 px-3 text-[#1E293B]">{exp.concept}</td>
                          <td className="py-2 px-3 text-[#64748B] whitespace-nowrap">
                            {exp.category}
                          </td>
                          <td className="py-2 px-3 text-right font-semibold text-[#0F172A] whitespace-nowrap">
                            {formatARS(exp.amount)}
                          </td>
                        </tr>
                      ))}
                      <tr className="bg-[#FAF9F6] font-bold">
                        <td colSpan={2} className="py-2.5 px-3 text-[#0F172A]">
                          TOTAL A PRORRATEAR
                        </td>
                        <td className="py-2.5 px-3 text-right text-[#0F172A] whitespace-nowrap">
                          {formatARS(totalExpenses)}
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#64748B] mb-2">
                  Estado de cuenta por Unidad Funcional
                </h4>
                <div className="overflow-x-auto border border-[#E2E8F0] rounded-lg">
                  <table className="w-full text-xs">
                    <thead className="bg-[#F8FAFC] text-[#64748B] border-b border-[#E2E8F0]">
                      <tr>
                        <th className="py-2 px-3 text-left whitespace-nowrap">UF</th>
                        <th className="py-2 px-3 text-left whitespace-nowrap">Propietario</th>
                        <th className="py-2 px-3 text-right whitespace-nowrap">Coef.</th>
                        <th className="py-2 px-3 text-right whitespace-nowrap">Total Expensa</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#F1F5F9]">
                      {currentBuilding.units.map((u) => (
                        <tr key={u.uf}>
                          <td className="py-2 px-3 font-semibold whitespace-nowrap">{u.label}</td>
                          <td className="py-2 px-3 whitespace-nowrap">{u.owner}</td>
                          <td className="py-2 px-3 text-right whitespace-nowrap">
                            {u.coef.toFixed(1)}%
                          </td>
                          <td className="py-2 px-3 text-right font-bold text-[#0F172A] whitespace-nowrap">
                            {formatARS(Math.round((totalExpenses * u.coef) / 100))}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            <div className="px-4 sm:px-6 py-4 bg-[#FAF9F6] border-t border-[#E2E8F0] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <span className="text-xs text-[#64748B]">
                Documento generado automáticamente por Consorcio ADL
              </span>
              <button
                type="button"
                onClick={() => setShowPdfPreview(false)}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-[#0F2942] text-white text-xs font-semibold hover:bg-[#193B5C] cursor-pointer"
              >
                <Download className="w-3.5 h-3.5 shrink-0" />
                <span>Cerrar vista previa</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}