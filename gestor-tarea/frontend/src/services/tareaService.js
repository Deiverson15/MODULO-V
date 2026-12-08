import { peticionApi } from './api';

export const tareaService = {
  listarPorEstado(estado = 'incompletas') {
    const ruta = estado === 'completas' ? '/tareas/completas' : '/tareas/incompletas';
    return peticionApi(ruta);
  },

  listarPorCategoria(categoria) {
    return peticionApi(`/tareas/categorias/${encodeURIComponent(categoria)}`);
  },

  crear(datosTarea) {
    return peticionApi('/tareas', {
      method: 'POST',
      body: JSON.stringify(datosTarea),
    });
  },

  actualizar(id, datosTarea) {
    return peticionApi(`/tareas/${id}`, {
      method: 'PUT',
      body: JSON.stringify(datosTarea),
    });
  },

  completar(id) {
    return peticionApi(`/tareas/${id}/completar`, {
      method: 'PUT',
    });
  },

  eliminar(id) {
    return peticionApi(`/tareas/${id}`, {
      method: 'DELETE',
    });
  },
};