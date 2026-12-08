export function Alerta({ alerta, onClose }) {
  if (!alerta) return null;

  const esError = alerta.tipo === 'error';

  return (
    <div
      className={`mb-6 flex items-center justify-between gap-4 rounded-xl border px-4 py-3 text-sm ${
        esError
          ? 'border-rose-500/40 bg-rose-500/10 text-rose-200'
          : 'border-emerald-500/40 bg-emerald-500/10 text-emerald-200'
      }`}
    >
      <span>{alerta.mensaje}</span>
      <button
        type="button"
        onClick={onClose}
        className="text-xs font-semibold opacity-75 hover:opacity-100"
      >
        Cerrar
      </button>
    </div>
  );
}