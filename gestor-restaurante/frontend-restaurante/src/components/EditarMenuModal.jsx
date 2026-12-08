import { useEffect, useState } from 'react';

export function EditarMenuModal({ item, categorias, onCerrar, onGuardar }) {
  const [form, setForm] = useState(null);

  useEffect(() => {
    if (item) {
      setForm({
        _id: item._id,
        nombre: item.nombre,
        precio: item.precio,
        categoria: item.categoria?._id || item.categoria || '',
      });
    } else {
      setForm(null);
    }
  }, [item]);

  if (!form) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    const ok = await onGuardar(form._id, form);
    if (ok) onCerrar();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#1E1B18]/50 p-4 backdrop-blur-xs">
      <div className="w-full max-w-md rounded-2xl border border-[#E5DFD3] bg-white p-6 shadow-xl">
        <h2 className="font-serif text-xl font-semibold text-[#1E1B18]">Editar plato</h2>
        <p className="mt-1 mb-5 text-xs text-[#6B645B]">
          Actualiza el nombre, precio o categoría del ítem.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#5C554C]">
              Nombre
            </label>
            <input
              type="text"
              required
              value={form.nombre}
              onChange={(e) => setForm({ ...form, nombre: e.target.value })}
              className="w-full rounded-xl border border-[#DDD6C7] bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#1E1B18] focus:border-[#B84A27] focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#5C554C]">
              Precio ($)
            </label>
            <input
              type="number"
              step="any"
              min="0"
              required
              value={form.precio}
              onChange={(e) => setForm({ ...form, precio: e.target.value })}
              className="w-full rounded-xl border border-[#DDD6C7] bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#1E1B18] focus:border-[#B84A27] focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#5C554C]">
              Categoría
            </label>
            <select
              required
              value={form.categoria}
              onChange={(e) => setForm({ ...form, categoria: e.target.value })}
              className="w-full rounded-xl border border-[#DDD6C7] bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#1E1B18] focus:border-[#B84A27] focus:bg-white focus:outline-none"
            >
              {categorias.map((cat) => (
                <option key={cat._id} value={cat._id}>
                  {cat.nombre}
                </option>
              ))}
            </select>
          </div>

          <div className="flex justify-end gap-2.5 pt-3">
            <button
              type="button"
              onClick={onCerrar}
              className="rounded-xl border border-[#DDD6C7] bg-white px-4 py-2 text-xs font-semibold text-[#4A443D] hover:bg-[#FAF7F2]"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="rounded-xl bg-[#B84A27] px-4 py-2 text-xs font-semibold text-white hover:bg-[#9E3D1E]"
            >
              Guardar cambios
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}