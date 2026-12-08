export function Navbar({ vista, setVista }) {
  return (
    <header className="mb-10 flex flex-col gap-4 border-b border-neutral-800/90 pb-6 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-amber-400">
          Módulo 6 · FullStack MVC
        </span>
        <h1 className="mt-1.5 text-3xl font-semibold tracking-tight text-white">
          Gestión de tareas
        </h1>
      </div>

      <div className="inline-flex rounded-xl border border-neutral-800 bg-neutral-900/80 p-1">
        <button
          type="button"
          onClick={() => setVista('incompletas')}
          className={`rounded-lg px-4 py-2 text-xs font-semibold transition ${
            vista === 'incompletas'
              ? 'bg-amber-400 text-neutral-950'
              : 'text-neutral-300 hover:text-white'
          }`}
        >
          Incompletas
        </button>

        <button
          type="button"
          onClick={() => setVista('completas')}
          className={`rounded-lg px-4 py-2 text-xs font-semibold transition ${
            vista === 'completas'
              ? 'bg-amber-400 text-neutral-950'
              : 'text-neutral-300 hover:text-white'
          }`}
        >
          Completas
        </button>
      </div>
    </header>
  );
}