import { peticionApi } from './api';

export const categoriaService = {
  listar() {
    return peticionApi('/categorias');
  },
  crear(datos) {
    return peticionApi('/categorias', {
      method: 'POST',
      body: JSON.stringify(datos),
    });
  },
  eliminar(id) {
    return peticionApi(`/categorias/${id}`, {
      method: 'DELETE',
    });
  },
};