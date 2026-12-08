import { useState } from 'react';
import { FechaInput } from './FechaInput';

const estadoInicial = {
  titulo: '',
  descripcion: '',
  categoria: '',
  fecha_fin: '',
};

export function TareaForm({ categorias, onCrear }) {
  const [form, setForm] = useState(estadoInicial);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const ok = await onCrear(form);
    if (ok) setForm(estadoInicial);
  };

  return (
    <section className="rounded-2xl border border-neutral-800/90 bg-neutral-900/70 p-6">
      <div className="mb-5">
        <h2 className="text-base font-semibold tracking-tight text-white">Nueva tarea</h2>
        <p className="mt-0.5 text-xs text-neutral-400">
          Crea una tarjeta pendiente con su categoría y fecha opcional.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="mb-1.5 block text-xs font-medium text-neutral-300">Título *</label>
          <input
            type="text"
            required
            value={form.titulo}
            onChange={(e) => setForm({ ...form, titulo: e.target.value })}
            placeholder="Ej. Cerrar módulo MVC"
            className="w-full rounded-xl border border-neutral-800 bg-neutral-950 px-3.5 py-2.5 text-sm text-neutral-100 placeholder-neutral-500 transition focus:border-amber-400/70 focus:outline-none"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-medium text-neutral-300">Descripción *</label>
          <textarea
            rows={3}
            required
            value={form.descripcion}
            onChange={(e) => setForm({ ...form, descripcion: e.target.value })}
            placeholder="Detalles o pasos de la tarea..."
            className="w-full rounded-xl border border-neutral-800 bg-neutral-950 px-3.5 py-2.5 text-sm text-neutral-100 placeholder-neutral-500 transition focus:border-amber-400/70 focus:outline-none"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-medium text-neutral-300">Categoría *</label>
          <select
            required
            value={form.categoria}
            onChange={(e) => setForm({ ...form, categoria: e.target.value })}
            className="w-full rounded-xl border border-neutral-800 bg-neutral-950 px-3.5 py-2.5 text-sm text-neutral-100 transition focus:border-amber-400/70 focus:outline-none"
          >
            <option value="">Selecciona una categoría</option>
            {categorias.map((cat) => (
              <option key={cat._id} value={cat.nombre}>
                {cat.nombre}
              </option>
            ))}
          </select>
        </div>

        <FechaInput
          id="crear-fecha-fin"
          label="Fecha límite (escribe o usa el calendario)"
          value={form.fecha_fin}
          onChange={(val) => setForm({ ...form, fecha_fin: val })}
        />

        <button
          type="submit"
          className="mt-2 w-full rounded-xl bg-amber-400 px-4 py-2.5 text-sm font-semibold text-neutral-950 transition hover:bg-amber-300"
        >
          Guardar tarea
        </button>
      </form>
    </section>
  );
}