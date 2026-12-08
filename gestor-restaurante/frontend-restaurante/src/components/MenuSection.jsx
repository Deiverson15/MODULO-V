import { useState } from 'react';
import { EditarMenuModal } from './EditarMenuModal';

export function MenuSection({
  menus,
  categorias,
  onCrear,
  onActualizar,
  onToggleDisponible,
  onEliminar,
}) {
  const [form, setForm] = useState({ nombre: '', precio: '', categoria: '' });
  const [filtroCat, setFiltroCat] = useState('');
  const [editando, setEditando] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const ok = await onCrear(form);
    if (ok) setForm({ nombre: '', precio: '', categoria: '' });
  };

  const menusFiltrados = filtroCat
    ? menus.filter((m) => (m.categoria?._id || m.categoria) === filtroCat)
    : menus;

  return (
    <>
      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
        <section className="rounded-2xl border border-[#E5DFD3] bg-white p-6 shadow-2xs lg:col-span-4">
          <h2 className="font-serif text-xl font-semibold text-[#1E1B18]">Agregar plato</h2>
          <p className="mt-1 mb-5 text-xs text-[#6B645B]">
            Los platos nuevos entran disponibles automáticamente.
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#5C554C]">
                Plato *
              </label>
              <input
                type="text"
                required
                value={form.nombre}
                onChange={(e) => setForm({ ...form, nombre: e.target.value })}
                placeholder="Ej. Hamburguesa Clásica"
                className="w-full rounded-xl border border-[#DDD6C7] bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#1E1B18] placeholder-[#9A9185] focus:border-[#B84A27] focus:bg-white focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#5C554C]">
                  Precio ($) *
                </label>
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  required
                  value={form.precio}
                  onChange={(e) => setForm({ ...form, precio: e.target.value })}
                  placeholder="9.50"
                  className="w-full rounded-xl border border-[#DDD6C7] bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#1E1B18] placeholder-[#9A9185] focus:border-[#B84A27] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#5C554C]">
                  Categoría *
                </label>
                <select
                  required
                  value={form.categoria}
                  onChange={(e) => setForm({ ...form, categoria: e.target.value })}
                  className="w-full rounded-xl border border-[#DDD6C7] bg-[#FAF7F2] px-3 py-2.5 text-sm text-[#1E1B18] focus:border-[#B84A27] focus:bg-white focus:outline-none"
                >
                  <option value="">Elegir...</option>
                  {categorias.map((cat) => (
                    <option key={cat._id} value={cat._id}>
                      {cat.nombre}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <button
              type="submit"
              className="w-full rounded-xl bg-[#B84A27] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#9E3D1E]"
            >
              Publicar en carta
            </button>
          </form>
        </section>

        <section className="lg:col-span-8">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#E5DFD3] bg-white px-5 py-3.5">
            <span className="text-sm text-[#5C554C]">
              Mostrando <strong className="text-[#1E1B18]">{menusFiltrados.length}</strong>{' '}
              elementos en la carta
            </span>

            <select
              value={filtroCat}
              onChange={(e) => setFiltroCat(e.target.value)}
              className="rounded-xl border border-[#DDD6C7] bg-[#FAF7F2] px-3.5 py-1.5 text-xs font-semibold text-[#1E1B18] focus:border-[#B84A27] focus:outline-none"
            >
              <option value="">Todas las categorías</option>
              {categorias.map((cat) => (
                <option key={cat._id} value={cat._id}>
                  {cat.nombre}
                </option>
              ))}
            </select>
          </div>

          {menusFiltrados.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-[#D6CFC0] bg-white/60 p-12 text-center text-sm text-[#6B645B]">
              No hay platos para mostrar con este filtro.
            </div>
          ) : (
            <div className="divide-y divide-[#EAE4D7] rounded-2xl border border-[#E5DFD3] bg-white shadow-2xs">
              {menusFiltrados.map((item) => (
                <div
                  key={item._id}
                  className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h3 className="font-serif text-lg font-semibold text-[#1E1B18]">
                        {item.nombre}
                      </h3>
                      <span className="rounded-md bg-[#F5EFE6] px-2.5 py-0.5 text-xs font-medium text-[#6B645B]">
                        {item.categoria?.nombre || 'Sin categoría'}
                      </span>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                          item.disponible
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-stone-200 text-stone-700'
                        }`}
                      >
                        {item.disponible ? 'Disponible' : 'Pausado'}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <span className="mr-2 font-mono text-base font-bold text-[#1E1B18]">
                      ${Number(item.precio).toFixed(2)}
                    </span>

                    <button
                      type="button"
                      onClick={() => onToggleDisponible(item)}
                      className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                        item.disponible
                          ? 'border border-amber-300 bg-amber-50 text-amber-900 hover:bg-amber-100'
                          : 'border border-emerald-300 bg-emerald-50 text-emerald-900 hover:bg-emerald-100'
                      }`}
                    >
                      {item.disponible ? 'Desactivar' : 'Reactivar'}
                    </button>

                    <button
                      type="button"
                      onClick={() => setEditando(item)}
                      className="rounded-lg border border-[#DDD6C7] bg-[#FAF7F2] px-3 py-1.5 text-xs font-semibold text-[#1E1B18] transition hover:bg-[#EFE9DD]"
                    >
                      Editar
                    </button>

                    <button
                      type="button"
                      onClick={() => onEliminar(item._id)}
                      className="rounded-lg border border-red-200 bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-700 transition hover:bg-red-100"
                    >
                      Borrar
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>

      <EditarMenuModal
        item={editando}
        categorias={categorias}
        onCerrar={() => setEditando(null)}
        onGuardar={onActualizar}
      />
    </>
  );
}