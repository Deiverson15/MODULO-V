import { useState } from 'react';
import { useTareas } from '../hooks/useTareas';
import { Navbar } from '../components/Navbar';
import { Alerta } from '../components/Alerta';
import { TareaForm } from '../components/TareaForm';
import { CategoriaForm } from '../components/CategoriaForm';
import { TareaList } from '../components/TareaList';
import { EditarTareaModal } from '../components/EditarTareaModal';

export function TareasPage() {
  const {
    tareas,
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
  } = useTareas();

  const [tareaEditando, setTareaEditando] = useState(null);

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100">
      <div className="mx-auto max-w-6xl px-5 py-10">
        <Navbar vista={vista} setVista={setVista} />

        <Alerta alerta={alerta} onClose={limpiarAlerta} />

        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
          <aside className="space-y-8 lg:col-span-4">
            <TareaForm categorias={categorias} onCrear={crearTarea} />
            <CategoriaForm onCrear={crearCategoria} />
          </aside>

          <TareaList
            tareas={tareas}
            categorias={categorias}
            vista={vista}
            categoriaFiltro={categoriaFiltro}
            setCategoriaFiltro={setCategoriaFiltro}
            cargando={cargando}
            onCompletar={completarTarea}
            onEditar={setTareaEditando}
            onEliminar={eliminarTarea}
          />
        </div>
      </div>

      <EditarTareaModal
        tarea={tareaEditando}
        categorias={categorias}
        onCerrar={() => setTareaEditando(null)}
        onGuardar={actualizarTarea}
      />
    </div>
  );
}