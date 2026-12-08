export function Alerta({ alerta, onClose }) {
  if (!alerta) return null;

  const esError = alerta.tipo === 'error';

  return (
    <div
      className={`mb-8 flex items-center justify-between gap-4 rounded-xl border px-4 py-3.5 text-sm shadow-2xs ${
        esError
          ? 'border-red-300 bg-red-50 text-red-900'
          : 'border-emerald-300 bg-emerald-50 text-emerald-900'
      }`}
    >
      <span className="font-medium">{alerta.mensaje}</span>
      <button
        type="button"
        onClick={onClose}
        className="rounded-md px-2 py-1 text-xs font-semibold underline opacity-80 hover:opacity-100"
      >
        Cerrar
      </button>
    </div>
  );
}