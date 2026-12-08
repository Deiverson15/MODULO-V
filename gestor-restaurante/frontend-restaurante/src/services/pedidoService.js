import { peticionApi } from './api';

export const pedidoService = {
  listar() {
    return peticionApi('/pedidos');
  },
  crear(datos) {
    return peticionApi('/pedidos', {
      method: 'POST',
      body: JSON.stringify(datos),
    });
  },
  actualizarEstado(id, estado) {
    return peticionApi(`/pedidos/estado/${id}`, {
      method: 'PUT',
      body: JSON.stringify({ estado }),
    });
  },
  eliminar(id) {
    return peticionApi(`/pedidos/${id}`, {
      method: 'DELETE',
    });
  },
};