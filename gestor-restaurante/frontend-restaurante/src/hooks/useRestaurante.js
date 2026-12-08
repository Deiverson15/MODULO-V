import { useCallback, useEffect, useState } from 'react';
import { categoriaService } from '../services/categoriaService';
import { menuService } from '../services/menuService';
import { pedidoService } from '../services/pedidoService';

export function useRestaurante() {
  const [categorias, setCategorias] = useState([]);
  const [menus, setMenus] = useState([]);
  const [pedidos, setPedidos] = useState([]);
  const [alerta, setAlerta] = useState(null);
  const [cargando, setCargando] = useState(false);

  const notificar = useCallback((mensaje, tipo = 'ok') => {
    setAlerta({ mensaje, tipo });
  }, []);

  const limpiarAlerta = useCallback(() => setAlerta(null), []);

  const cargarTodo = useCallback(async () => {
    setCargando(true);
    try {
      const [resCat, resMenu, resPed] = await Promise.all([
        categoriaService.listar(),
        menuService.listar(),
        pedidoService.listar(),
      ]);
      setCategorias(resCat.data || []);
      setMenus(resMenu.data || []);
      setPedidos(resPed.pedidos || []);
    } catch (err) {
      notificar(err.message || 'Error al cargar los datos del restaurante', 'error');
    } finally {
      setCargando(false);
    }
  }, [notificar]);

  useEffect(() => {
    cargarTodo();
  }, [cargarTodo]);

  // Categorías
  const crearCategoria = async (datos) => {
    try {
      const res = await categoriaService.crear(datos);
      notificar(res.mensaje || 'Categoría creada');
      await cargarTodo();
      return true;
    } catch (err) {
      notificar(err.message, 'error');
      return false;
    }
  };

  const eliminarCategoria = async (id) => {
    try {
      const res = await categoriaService.eliminar(id);
      notificar(res.mensaje || 'Categoría eliminada');
      await cargarTodo();
    } catch (err) {
      notificar(err.message, 'error');
    }
  };

  // Menú
  const crearMenu = async (datos) => {
    try {
      const res = await menuService.crear({
        ...datos,
        precio: Number(datos.precio),
      });
      notificar(res.mensaje || 'Plato creado con éxito');
      await cargarTodo();
      return true;
    } catch (err) {
      notificar(err.message, 'error');
      return false;
    }
  };

  const actualizarMenu = async (id, datos) => {
    try {
      const res = await menuService.actualizar(id, {
        ...datos,
        precio: Number(datos.precio),
      });
      notificar(res.mensaje || 'Plato actualizado');
      await cargarTodo();
      return true;
    } catch (err) {
      notificar(err.message, 'error');
      return false;
    }
  };

  const toggleDisponibilidadMenu = async (item) => {
    try {
      const res = item.disponible
        ? await menuService.desactivar(item._id)
        : await menuService.activar(item._id);
      notificar(res.mensaje || 'Estado del menú actualizado');
      await cargarTodo();
    } catch (err) {
      notificar(err.message, 'error');
    }
  };

  const eliminarMenu = async (id) => {
    try {
      const res = await menuService.eliminar(id);
      notificar(res.mensaje || 'Plato eliminado');
      await cargarTodo();
    } catch (err) {
      notificar(err.message, 'error');
    }
  };

  // Pedidos
  const crearPedido = async ({ menusIds, observaciones }) => {
    try {
      const res = await pedidoService.crear({
        menus: menusIds,
        observaciones,
      });
      notificar(res.mensaje || 'Pedido registrado');
      await cargarTodo();
      return true;
    } catch (err) {
      notificar(err.message, 'error');
      return false;
    }
  };

  const cambiarEstadoPedido = async (id, estado) => {
    try {
      const res = await pedidoService.actualizarEstado(id, estado);
      notificar(res.mensaje || 'Estado actualizado');
      await cargarTodo();
    } catch (err) {
      notificar(err.message, 'error');
    }
  };

  const eliminarPedido = async (id) => {
    try {
      const res = await pedidoService.eliminar(id);
      notificar(res.mensaje || 'Pedido eliminado');
      await cargarTodo();
    } catch (err) {
      notificar(err.message, 'error');
    }
  };

  return {
    categorias,
    menus,
    pedidos,
    alerta,
    limpiarAlerta,
    cargando,
    crearCategoria,
    eliminarCategoria,
    crearMenu,
    actualizarMenu,
    toggleDisponibilidadMenu,
    eliminarMenu,
    crearPedido,
    cambiarEstadoPedido,
    eliminarPedido,
  };
}