import { useRef } from 'react';

export function FechaInput({ label, value, onChange, id }) {
  const datePickerRef = useRef(null);

  const handleTextChange = (e) => {
    // Permite escribir números y guiones (ej. 2026-12-20)
    const limpio = e.target.value.replace(/[^\d-]/g, '').slice(0, 10);
    onChange(limpio);
  };

  const abrirCalendario = () => {
    if (datePickerRef.current) {
      if (typeof datePickerRef.current.showPicker === 'function') {
        datePickerRef.current.showPicker();
      } else {
        datePickerRef.current.focus();
      }
    }
  };

  return (
    <div>
      {label && (
        <label htmlFor={id} className="mb-1.5 block text-xs font-medium text-neutral-300">
          {label}
        </label>
      )}

      <div className="relative flex items-center">
        <input
          id={id}
          type="text"
          inputMode="numeric"
          value={value || ''}
          onChange={handleTextChange}
          placeholder="AAAA-MM-DD (ej. 2026-12-20)"
          className="w-full rounded-xl border border-neutral-800 bg-neutral-950 py-2.5 pr-11 pl-3.5 text-sm text-neutral-100 placeholder-neutral-500 transition focus:border-amber-400/70 focus:outline-none"
        />

        {/* Input date oculto anclado al botón */}
        <input
          ref={datePickerRef}
          type="date"
          value={/^\d{4}-\d{2}-\d{2}$/.test(value || '') ? value : ''}
          onChange={(e) => onChange(e.target.value)}
          tabIndex={-1}
          aria-hidden="true"
          className="pointer-events-none absolute right-2 h-6 w-6 opacity-0"
        />

        <button
          type="button"
          onClick={abrirCalendario}
          title="Abrir calendario"
          className="absolute right-2.5 flex h-7 w-7 items-center justify-center rounded-lg text-neutral-400 transition hover:bg-neutral-800 hover:text-amber-300"
        >
          <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
            <rect x="3" y="4" width="18" height="18" rx="2" />
            <path d="M16 2v4M8 2v4M3 10h18" />
          </svg>
        </button>
      </div>
    </div>
  );
}