import { useState } from 'react';

const ESTADOS = [
  { value: 'PENDIENTE', label: 'Pendiente', accent: 'border-t-amber-500', pill: 'bg-amber-100 text-amber-900' },
  { value: 'EN_PREPARACION', label: 'En preparación', accent: 'border-t-sky-600', pill: 'bg-sky-100 text-sky-900' },
  { value: 'LISTO', label: 'Listo', accent: 'border-t-indigo-600', pill: 'bg-indigo-100 text-indigo-900' },
  { value: 'ENTREGADO', label: 'Entregado', accent: 'border-t-emerald-600', pill: 'bg-emerald-100 text-emerald-900' },
  { value: 'CANCELADO', label: 'Cancelado', accent: 'border-t-rose-600', pill: 'bg-rose-100 text-rose-900' },
];

export function PedidosSection({
  menus,
  pedidos,
  onCrearPedido,
  onCambiarEstado,
  onEliminarPedido,
}) {
  const [seleccion, setSeleccion] = useState({});
  const [observaciones, setObservaciones] = useState('');
  const [filtroEstado, setFiltroEstado] = useState('');

  const menusDisponibles = menus.filter((m) => m.disponible);

  const cambiarCantidad = (id, delta) => {
    setSeleccion((prev) => {
      const actual = prev[id] || 0;
      const siguiente = Math.max(0, actual + delta);
      const copia = { ...prev };
      if (siguiente === 0) delete copia[id];
      else copia[id] = siguiente;
      return copia;
    });
  };

  const totalEstimado = Object.entries(seleccion).reduce((acc, [id, cant]) => {
    const plato = menus.find((m) => m._id === id);
    return acc + (plato ? plato.precio * cant : 0);
  }, 0);

  const handleCrearPedido = async (e) => {
    e.preventDefault();
    const menusIds = Object.entries(seleccion).flatMap(([id, cant]) =>
      Array.from({ length: cant }, () => id)
    );
    const ok = await onCrearPedido({ menusIds, observaciones });
    if (ok) {
      setSeleccion({});
      setObservaciones('');
    }
  };

  const pedidosFiltrados = filtroEstado
    ? pedidos.filter((p) => p.estado === filtroEstado)
    : pedidos;

  return (
    <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
      {/* Tomar pedido */}
      <section className="rounded-2xl border border-[#E5DFD3] bg-white p-6 shadow-2xs lg:col-span-5">
        <h2 className="font-serif text-xl font-semibold text-[#1E1B18]">Tomar pedido</h2>
        <p className="mt-1 mb-5 text-xs text-[#6B645B]">
          Selecciona platos disponibles. Se registrará en estado Pendiente.
        </p>

        <form onSubmit={handleCrearPedido} className="space-y-4">
          <div className="max-h-72 space-y-2 overflow-y-auto pr-1">
            {menusDisponibles.length === 0 ? (
              <div className="rounded-xl border border-dashed border-[#D6CFC0] bg-[#FAF7F2] p-5 text-center text-xs text-[#6B645B]">
                No hay platos disponibles en la carta ahora mismo.
              </div>
            ) : (
              menusDisponibles.map((item) => {
                const cant = seleccion[item._id] || 0;
                return (
                  <div
                    key={item._id}
                    className="flex items-center justify-between gap-3 rounded-xl border border-[#EAE4D7] bg-[#FAF7F2] px-3.5 py-2.5"
                  >
                    <div>
                      <p className="text-sm font-semibold text-[#1E1B18]">{item.nombre}</p>
                      <p className="text-xs text-[#6B645B]">
                        {item.categoria?.nombre} ·{' '}
                        <span className="font-mono font-semibold text-[#B84A27]">
                          ${Number(item.precio).toFixed(2)}
                        </span>
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => cambiarCantidad(item._id, -1)}
                        className="flex h-7 w-7 items-center justify-center rounded-lg border border-[#D6CFC0] bg-white text-sm font-bold text-[#1E1B18] hover:bg-[#F3EFE6]"
                      >
                        −
                      </button>
                      <span className="w-5 text-center font-mono text-xs font-bold text-[#1E1B18]">
                        {cant}
                      </span>
                      <button
                        type="button"
                        onClick={() => cambiarCantidad(item._id, 1)}
                        className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#1E1B18] text-sm font-bold text-white hover:bg-[#B84A27]"
                      >
                        +
                      </button>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#5C554C]">
              Observaciones de cocina
            </label>
            <textarea
              rows={2}
              value={observaciones}
              onChange={(e) => setObservaciones(e.target.value)}
              placeholder="Ej. Sin picante, extra queso..."
              className="w-full rounded-xl border border-[#DDD6C7] bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#1E1B18] placeholder-[#9A9185] focus:border-[#B84A27] focus:bg-white focus:outline-none"
            />
          </div>

          <div className="flex items-center justify-between rounded-xl bg-[#F5EFE6] px-4 py-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#5C554C]">
              Total del pedido
            </span>
            <span className="font-mono text-lg font-bold text-[#1E1B18]">
              ${totalEstimado.toFixed(2)}
            </span>
          </div>

          <button
            type="submit"
            disabled={Object.keys(seleccion).length === 0}
            className="w-full rounded-xl bg-[#B84A27] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#9E3D1E] disabled:cursor-not-allowed disabled:opacity-40"
          >
            Registrar pedido
          </button>
        </form>
      </section>

      {/* Comandas en cocina */}
      <section className="lg:col-span-7">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#E5DFD3] bg-white px-5 py-3.5">
          <span className="text-sm text-[#5C554C]">
            Comandas registradas: <strong className="text-[#1E1B18]">{pedidosFiltrados.length}</strong>
          </span>

          <select
            value={filtroEstado}
            onChange={(e) => setFiltroEstado(e.target.value)}
            className="rounded-xl border border-[#DDD6C7] bg-[#FAF7F2] px-3.5 py-1.5 text-xs font-semibold text-[#1E1B18] focus:border-[#B84A27] focus:outline-none"
          >
            <option value="">Todos los estados</option>
            {ESTADOS.map((est) => (
              <option key={est.value} value={est.value}>
                {est.label}
              </option>
            ))}
          </select>
        </div>

        {pedidosFiltrados.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[#D6CFC0] bg-white/60 p-12 text-center text-sm text-[#6B645B]">
            No hay comandas para mostrar en este momento.
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {pedidosFiltrados.map((pedido) => {
              const cfg = ESTADOS.find((e) => e.value === pedido.estado) || ESTADOS[0];

              const agrupados = (pedido.menus || []).reduce((acc, m) => {
                const key = m._id || m.nombre;
                if (!acc[key]) acc[key] = { nombre: m.nombre, precio: m.precio, cantidad: 0 };
                acc[key].cantidad += 1;
                return acc;
              }, {});

              return (
                <article
                  key={pedido._id}
                  className={`flex flex-col justify-between rounded-2xl border border-[#E5DFD3] border-t-4 ${cfg.accent} bg-white p-5 shadow-2xs`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 border-b border-[#F0ECE3] pb-3">
                      <span className="font-mono text-xs font-semibold text-[#6B645B]">
                        COMANDA #{pedido._id.slice(-5).toUpperCase()}
                      </span>
                      <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${cfg.pill}`}>
                        {cfg.label}
                      </span>
                    </div>

                    <ul className="mt-3.5 space-y-1.5 text-sm text-[#1E1B18]">
                      {Object.values(agrupados).map((p, idx) => (
                        <li key={idx} className="flex items-baseline justify-between gap-2">
                          <span>
                            <span className="font-mono font-bold text-[#B84A27]">{p.cantidad}x</span>{' '}
                            {p.nombre}
                          </span>
                          <span className="font-mono text-xs text-[#6B645B]">
                            ${(p.precio * p.cantidad).toFixed(2)}
                          </span>
                        </li>
                      ))}
                    </ul>

                    {pedido.observaciones && (
                      <p className="mt-3.5 rounded-lg bg-[#FAF7F2] px-3 py-2 text-xs italic text-[#5C554C]">
                        “{pedido.observaciones}”
                      </p>
                    )}
                  </div>

                  <div className="mt-4 border-t border-[#F0ECE3] pt-3.5">
                    <div className="mb-3 flex items-center justify-between">
                      <span className="text-xs font-semibold uppercase tracking-wider text-[#6B645B]">
                        Total
                      </span>
                      <span className="font-mono text-base font-bold text-[#1E1B18]">
                        ${Number(pedido.total).toFixed(2)}
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-2">
                      <select
                        value={pedido.estado}
                        onChange={(e) => onCambiarEstado(pedido._id, e.target.value)}
                        className="flex-1 rounded-lg border border-[#DDD6C7] bg-[#FAF7F2] px-2.5 py-1.5 text-xs font-semibold text-[#1E1B18] focus:border-[#B84A27] focus:outline-none"
                      >
                        {ESTADOS.map((est) => (
                          <option key={est.value} value={est.value}>
                            {est.label}
                          </option>
                        ))}
                      </select>

                      <button
                        type="button"
                        onClick={() => onEliminarPedido(pedido._id)}
                        className="rounded-lg border border-red-200 bg-red-50 px-2.5 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-100"
                      >
                        Eliminar
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}