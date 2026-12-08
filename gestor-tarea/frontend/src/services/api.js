const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

export async function peticionApi(endpoint, options = {}) {
  const res = await fetch(`${BASE_URL}${endpoint}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
    ...options,
  });

  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    throw new Error(data.mensaje || 'Error en la petición al servidor');
  }

  return data;
}