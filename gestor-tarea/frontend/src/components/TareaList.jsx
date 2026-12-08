import { TareaCard } from './TareaCard';

export function TareaList({
  tareas,
  categorias,
  vista,
  categoriaFiltro,
  setCategoriaFiltro,
  cargando,
  onCompletar,
  onEditar,
  onEliminar,
}) {
  return (
    <main className="lg:col-span-8">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
        <p className="text-sm text-neutral-400">
          <span className="font-semibold text-white">{tareas.length}</span> tareas {vista}
        </p>

        <select
          value={categoriaFiltro}
          onChange={(e) => setCategoriaFiltro(e.target.value)}
          className="rounded-xl border border-neutral-800 bg-neutral-900 px-3.5 py-2 text-xs font-medium text-neutral-200 transition focus:border-amber-400/70 focus:outline-none"
        >
          <option value="">Todas las categorías</option>
          {categorias.map((cat) => (
            <option key={cat._id} value={cat.nombre}>
              {cat.nombre}
            </option>
          ))}
        </select>
      </div>

      {cargando ? (
        <div className="rounded-2xl border border-neutral-800 bg-neutral-900/60 p-10 text-center text-sm text-neutral-400">
          Cargando tareas...
        </div>
      ) : tareas.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-neutral-800 p-12 text-center text-sm text-neutral-400">
          No hay tareas {vista} para mostrar.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {tareas.map((tarea) => (
            <TareaCard
              key={tarea._id}
              tarea={tarea}
              onCompletar={onCompletar}
              onEditar={onEditar}
              onEliminar={onEliminar}
            />
          ))}
        </div>
      )}
    </main>
  );
}