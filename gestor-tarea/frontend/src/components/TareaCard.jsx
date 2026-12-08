import { formatearFechaCorta } from '../utils/formatFecha';

export function TareaCard({ tarea, onCompletar, onEditar, onEliminar }) {
  return (
    <article className="flex flex-col justify-between rounded-2xl border border-neutral-800/90 bg-neutral-900/60 p-6 transition hover:border-neutral-700">
      <div>
        <div className="mb-4 flex items-center justify-between gap-3">
          <span className="rounded-full border border-neutral-800 bg-neutral-950 px-3 py-1 text-xs font-medium text-neutral-200">
            {tarea.categoria}
          </span>
          <span
            className={`text-xs font-medium ${
              tarea.completado ? 'text-emerald-400' : 'text-amber-300'
            }`}
          >
            {tarea.completado ? 'Completada' : 'Pendiente'}
          </span>
        </div>

        <h3 className="text-lg font-semibold leading-snug text-white">{tarea.titulo}</h3>
        <p className="mt-2.5 text-sm leading-relaxed text-neutral-300">{tarea.descripcion}</p>

        <div className="mt-5 flex flex-wrap gap-x-5 gap-y-1 text-xs text-neutral-400">
          <span>Creada: {formatearFechaCorta(tarea.fecha_creacion)}</span>
          {tarea.fecha_fin && <span>Límite: {formatearFechaCorta(tarea.fecha_fin)}</span>}
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-neutral-800/80 pt-4">
        {!tarea.completado && (
          <button
            type="button"
            onClick={() => onCompletar(tarea._id)}
            className="rounded-lg bg-emerald-500/15 px-3.5 py-1.5 text-xs font-semibold text-emerald-300 transition hover:bg-emerald-500/25"
          >
            Completar
          </button>
        )}

        <button
          type="button"
          onClick={() => onEditar(tarea)}
          className="rounded-lg border border-neutral-700 bg-neutral-800/70 px-3.5 py-1.5 text-xs font-semibold text-neutral-200 transition hover:bg-neutral-700"
        >
          Editar
        </button>

        <button
          type="button"
          onClick={() => onEliminar(tarea._id)}
          className="rounded-lg bg-rose-500/15 px-3.5 py-1.5 text-xs font-semibold text-rose-300 transition hover:bg-rose-500/25"
        >
          Eliminar
        </button>
      </div>
    </article>
  );
}