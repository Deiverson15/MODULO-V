import { useEffect, useState } from 'react';
import { toInputDate } from '../utils/formatFecha';
import { FechaInput } from './FechaInput';

export function EditarTareaModal({ tarea, categorias, onCerrar, onGuardar }) {
  const [form, setForm] = useState(null);

  useEffect(() => {
    if (tarea) {
      setForm({
        ...tarea,
        fecha_fin: toInputDate(tarea.fecha_fin),
      });
    } else {
      setForm(null);
    }
  }, [tarea]);

  if (!form) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    const ok = await onGuardar(form._id, form);
    if (ok) onCerrar();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs">
      <div className="w-full max-w-lg rounded-2xl border border-neutral-800 bg-neutral-900 p-6 shadow-2xl">
        <div className="mb-5">
          <h2 className="text-lg font-semibold text-white">Editar tarea</h2>
          <p className="mt-0.5 text-xs text-neutral-400">
            Modifica los datos de la tarjeta seleccionada.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-1.5 block text-xs font-medium text-neutral-300">Título</label>
            <input
              type="text"
              required
              value={form.titulo}
              onChange={(e) => setForm({ ...form, titulo: e.target.value })}
              className="w-full rounded-xl border border-neutral-800 bg-neutral-950 px-3.5 py-2.5 text-sm text-neutral-100 focus:border-amber-400/70 focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-neutral-300">Descripción</label>
            <textarea
              rows={3}
              required
              value={form.descripcion}
              onChange={(e) => setForm({ ...form, descripcion: e.target.value })}
              className="w-full rounded-xl border border-neutral-800 bg-neutral-950 px-3.5 py-2.5 text-sm text-neutral-100 focus:border-amber-400/70 focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-neutral-300">Categoría</label>
            <select
              required
              value={form.categoria}
              onChange={(e) => setForm({ ...form, categoria: e.target.value })}
              className="w-full rounded-xl border border-neutral-800 bg-neutral-950 px-3.5 py-2.5 text-sm text-neutral-100 focus:border-amber-400/70 focus:outline-none"
            >
              {categorias.map((cat) => (
                <option key={cat._id} value={cat.nombre}>
                  {cat.nombre}
                </option>
              ))}
            </select>
          </div>

          <FechaInput
            id="editar-fecha-fin"
            label="Fecha límite (escribe o usa el calendario)"
            value={form.fecha_fin}
            onChange={(val) => setForm({ ...form, fecha_fin: val })}
          />

          <div className="flex justify-end gap-2.5 pt-3">
            <button
              type="button"
              onClick={onCerrar}
              className="rounded-xl border border-neutral-700 px-4 py-2 text-xs font-semibold text-neutral-300 transition hover:bg-neutral-800"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="rounded-xl bg-amber-400 px-4 py-2 text-xs font-semibold text-neutral-950 transition hover:bg-amber-300"
            >
              Guardar cambios
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}