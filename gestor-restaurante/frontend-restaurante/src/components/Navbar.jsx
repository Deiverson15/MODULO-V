export function Navbar({ tab, setTab, totales, totalVentas }) {
  const navItems = [
    { id: 'pedidos', title: 'Comandas & Cocina', badge: totales.pedidos },
    { id: 'menu', title: 'Carta del Día', badge: totales.menus },
    { id: 'categorias', title: 'Categorías', badge: totales.categorias },
  ];

  return (
    <header className="mb-10 border-b border-[#E5DFD3] pb-7">
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#B84A27]">
            Sala &amp; Cocina · Control Operativo
          </p>
          <h1 className="mt-2 font-serif text-4xl font-semibold tracking-tight text-[#1E1B18]">
            La Comanda
          </h1>
          <p className="mt-1 text-sm text-[#6B645B]">
            Gestión de categorías, disponibilidad de platos y seguimiento de pedidos en tiempo real.
          </p>
        </div>

        {/* Resumen rápido tipo pizarra */}
        <div className="flex flex-wrap items-center gap-4 rounded-2xl border border-[#E5DFD3] bg-white px-5 py-3.5 shadow-xs">
          <div>
            <span className="block text-[11px] uppercase tracking-wider text-[#7D756A]">
              Pedidos activos
            </span>
            <span className="text-lg font-bold text-[#1E1B18]">{totales.pedidos}</span>
          </div>
          <div className="h-8 w-px bg-[#E5DFD3]" />
          <div>
            <span className="block text-[11px] uppercase tracking-wider text-[#7D756A]">
              Platos en carta
            </span>
            <span className="text-lg font-bold text-[#1E1B18]">{totales.menus}</span>
          </div>
          <div className="h-8 w-px bg-[#E5DFD3]" />
          <div>
            <span className="block text-[11px] uppercase tracking-wider text-[#7D756A]">
              Monto en pedidos
            </span>
            <span className="text-lg font-bold text-[#B84A27]">
              ${Number(totalVentas || 0).toFixed(2)}
            </span>
          </div>
        </div>
      </div>

      {/* Pestañas estilo separadores de carpeta */}
      <nav className="mt-7 flex flex-wrap gap-2">
        {navItems.map((item) => {
          const activa = tab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`flex items-center gap-2.5 rounded-full px-5 py-2.5 text-sm font-medium transition ${
                activa
                  ? 'bg-[#1E1B18] text-[#FAF7F2] shadow-xs'
                  : 'border border-[#E5DFD3] bg-white text-[#4A443D] hover:border-[#B84A27]/50 hover:text-[#B84A27]'
              }`}
            >
              <span>{item.title}</span>
              <span
                className={`rounded-full px-2 py-0.5 text-xs font-semibold ${
                  activa ? 'bg-[#B84A27] text-white' : 'bg-[#F3EFE6] text-[#5C554C]'
                }`}
              >
                {item.badge}
              </span>
            </button>
          );
        })}
      </nav>
    </header>
  );
}