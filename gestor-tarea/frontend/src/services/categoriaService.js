import { peticionApi } from './api';

export const categoriaService = {
  listar() {
    return peticionApi('/categorias');
  },

  crear(datosCategoria) {
    return peticionApi('/categorias', {
      method: 'POST',
      body: JSON.stringify(datosCategoria),
    });
  },
};