import { useState } from 'react';

const estadoInicial = { nombre: '', descripcion: '' };

export function CategoriaForm({ onCrear }) {
  const [form, setForm] = useState(estadoInicial);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const ok = await onCrear(form);
    if (ok) setForm(estadoInicial);
  };

  return (
    <section className="rounded-2xl border border-neutral-800/90 bg-neutral-900/70 p-6">
      <div className="mb-4">
        <h2 className="text-sm font-semibold tracking-tight text-white">Nueva categoría</h2>
        <p className="mt-0.5 text-xs text-neutral-400">
          Agrega etiquetas para organizar tus tarjetas.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-3.5">
        <input
          type="text"
          required
          value={form.nombre}
          onChange={(e) => setForm({ ...form, nombre: e.target.value })}
          placeholder="Nombre (ej. Trabajo)"
          className="w-full rounded-xl border border-neutral-800 bg-neutral-950 px-3.5 py-2.5 text-sm text-neutral-100 placeholder-neutral-500 transition focus:border-amber-400/70 focus:outline-none"
        />
        <input
          type="text"
          required
          value={form.descripcion}
          onChange={(e) => setForm({ ...form, descripcion: e.target.value })}
          placeholder="Descripción breve"
          className="w-full rounded-xl border border-neutral-800 bg-neutral-950 px-3.5 py-2.5 text-sm text-neutral-100 placeholder-neutral-500 transition focus:border-amber-400/70 focus:outline-none"
        />
        <button
          type="submit"
          className="w-full rounded-xl border border-neutral-700 bg-neutral-800/80 px-4 py-2 text-xs font-semibold text-neutral-100 transition hover:bg-neutral-700"
        >
          Agregar categoría
        </button>
      </form>
    </section>
  );
}