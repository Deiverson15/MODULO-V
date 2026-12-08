import { useState } from 'react';

export function CategoriasSection({ categorias, onCrear, onEliminar }) {
  const [form, setForm] = useState({ nombre: '', descripcion: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const ok = await onCrear(form);
    if (ok) setForm({ nombre: '', descripcion: '' });
  };

  return (
    <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
      <section className="rounded-2xl border border-[#E5DFD3] bg-white p-6 shadow-2xs lg:col-span-4">
        <h2 className="font-serif text-xl font-semibold text-[#1E1B18]">Crear categoría</h2>
        <p className="mt-1 mb-5 text-xs text-[#6B645B]">
          Agrupa los platos por tipo: Pizzas, Hamburguesas, Pastas...
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#5C554C]">
              Nombre *
            </label>
            <input
              type="text"
              required
              value={form.nombre}
              onChange={(e) => setForm({ ...form, nombre: e.target.value })}
              placeholder="Ej. Pizzas"
              className="w-full rounded-xl border border-[#DDD6C7] bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#1E1B18] placeholder-[#9A9185] focus:border-[#B84A27] focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#5C554C]">
              Descripción
            </label>
            <textarea
              rows={3}
              value={form.descripcion}
              onChange={(e) => setForm({ ...form, descripcion: e.target.value })}
              placeholder="Ej. Masa artesanal horneada a la piedra"
              className="w-full rounded-xl border border-[#DDD6C7] bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#1E1B18] placeholder-[#9A9185] focus:border-[#B84A27] focus:bg-white focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-xl bg-[#B84A27] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#9E3D1E]"
          >
            Añadir categoría
          </button>
        </form>
      </section>

      <section className="lg:col-span-8">
        {categorias.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[#D6CFC0] bg-white/60 p-12 text-center text-sm text-[#6B645B]">
            Todavía no has creado categorías para el restaurante.
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {categorias.map((cat) => (
              <article
                key={cat._id}
                className="flex flex-col justify-between rounded-2xl border border-[#E5DFD3] bg-white p-6 shadow-2xs"
              >
                <div>
                  <span className="inline-block rounded-md bg-[#F5EFE6] px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider text-[#B84A27]">
                    Categoría
                  </span>
                  <h3 className="mt-3 font-serif text-xl font-semibold text-[#1E1B18]">
                    {cat.nombre}
                  </h3>
                  <p className="mt-1.5 text-sm text-[#6B645B]">
                    {cat.descripcion || 'Sin descripción registrada.'}
                  </p>
                </div>

                <div className="mt-6 flex justify-end border-t border-[#F0ECE3] pt-4">
                  <button
                    type="button"
                    onClick={() => onEliminar(cat._id)}
                    className="rounded-lg border border-red-200 bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-700 transition hover:bg-red-100"
                  >
                    Eliminar
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}