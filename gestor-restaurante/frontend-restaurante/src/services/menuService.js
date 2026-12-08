import { peticionApi } from './api';

export const menuService = {
  listar() {
    return peticionApi('/menu');
  },
  crear(datos) {
    return peticionApi('/menu', {
      method: 'POST',
      body: JSON.stringify(datos),
    });
  },
  actualizar(id, datos) {
    return peticionApi(`/menu/${id}`, {
      method: 'PUT',
      body: JSON.stringify(datos),
    });
  },
  activar(id) {
    return peticionApi(`/menu/disponible/${id}`, {
      method: 'PUT',
    });
  },
  desactivar(id) {
    return peticionApi(`/menu/no-disponible/${id}`, {
      method: 'PUT',
    });
  },
  eliminar(id) {
    return peticionApi(`/menu/${id}`, {
      method: 'DELETE',
    });
  },
};