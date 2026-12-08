import { useCallback, useEffect, useState } from 'react';
import { tareaService } from '../services/tareaService';
import { categoriaService } from '../services/categoriaService';

export function useTareas() {
  const [tareas, setTareas] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [vista, setVista] = useState('incompletas'); // 'incompletas' | 'completas'
  const [categoriaFiltro, setCategoriaFiltro] = useState('');
  const [alerta, setAlerta] = useState(null);
  const [cargando, setCargando] = useState(false);

  const notificar = useCallback((mensaje, tipo = 'ok') => {
    setAlerta({ mensaje, tipo });
  }, []);

  const limpiarAlerta = useCallback(() => {
    setAlerta(null);
  }, []);

  const cargarCategorias = useCallback(async () => {
    try {
      const res = await categoriaService.listar();
      setCategorias(res.data || []);
    } catch (err) {
      notificar(err.message || 'No se pudieron cargar las categorías', 'error');
    }
  }, [notificar]);

  const cargarTareas = useCallback(
    async (estadoActual = vista) => {
      setCargando(true);
      try {
        const res = await tareaService.listarPorEstado(estadoActual);
        setTareas(res.data || []);
      } catch (err) {
        setTareas([]);
        notificar(err.message || 'Error al cargar las tareas', 'error');
      } finally {
        setCargando(false);
      }
    },
    [vista, notificar]
  );

  useEffect(() => {
    cargarCategorias();
  }, [cargarCategorias]);

  useEffect(() => {
    setCategoriaFiltro('');
    cargarTareas(vista);
  }, [vista, cargarTareas]);

  const crearTarea = async (datos) => {
    try {
      const payload = { ...datos };
      if (!payload.fecha_fin) delete payload.fecha_fin;

      const res = await tareaService.crear(payload);
      notificar(res.mensaje || 'Tarea creada con éxito', 'ok');

      if (vista === 'incompletas') {
        await cargarTareas('incompletas');
      } else {
        setVista('incompletas');
      }
      return true;
    } catch (err) {
      notificar(err.message, 'error');
      return false;
    }
  };

  const crearCategoria = async (datos) => {
    try {
      const res = await categoriaService.crear(datos);
      notificar(res.mensaje || 'Categoría creada con éxito', 'ok');
      await cargarCategorias();
      return true;
    } catch (err) {
      notificar(err.message, 'error');
      return false;
    }
  };

  const actualizarTarea = async (id, datos) => {
    try {
      const payload = {
        titulo: datos.titulo,
        descripcion: datos.descripcion,
        categoria: datos.categoria,
        fecha_fin: datos.fecha_fin || undefined,
      };
      const res = await tareaService.actualizar(id, payload);
      notificar(res.mensaje || 'Tarea actualizada con éxito', 'ok');
      await cargarTareas(vista);
      return true;
    } catch (err) {
      notificar(err.message, 'error');
      return false;
    }
  };

  const completarTarea = async (id) => {
    try {
      const res = await tareaService.completar(id);
      notificar(res.mensaje || 'Tarea completada', 'ok');
      await cargarTareas(vista);
    } catch (err) {
      notificar(err.message, 'error');
    }
  };

  const eliminarTarea = async (id) => {
    try {
      const res = await tareaService.eliminar(id);
      notificar(res.mensaje || 'Tarea eliminada', 'ok');
      await cargarTareas(vista);
    } catch (err) {
      notificar(err.message, 'error');
    }
  };

  const tareasFiltradas = categoriaFiltro
    ? tareas.filter((t) => t.categoria === categoriaFiltro)
    : tareas;

  return {
    tareas: tareasFiltradas,
    categorias,
    vista,
    setVista,
    categoriaFiltro,
    setCategoriaFiltro,
    alerta,
    limpiarAlerta,
    cargando,
    crearTarea,
    crearCategoria,
    actualizarTarea,
    completarTarea,
    eliminarTarea,
  };
}