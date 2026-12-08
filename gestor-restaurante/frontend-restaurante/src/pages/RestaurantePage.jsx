import { useState } from 'react';
import { useRestaurante } from '../hooks/useRestaurante';
import { Navbar } from '../components/Navbar';
import { Alerta } from '../components/Alerta';
import { PedidosSection } from '../components/PedidosSection';
import { MenuSection } from '../components/MenuSection';
import { CategoriasSection } from '../components/CategoriasSection';

export function RestaurantePage() {
  const [tab, setTab] = useState('pedidos');
  const {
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
  } = useRestaurante();

  const totalVentas = pedidos.reduce((sum, p) => sum + Number(p.total || 0), 0);

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#1E1B18]">
      <div className="mx-auto max-w-6xl px-5 py-10">
        <Navbar
          tab={tab}
          setTab={setTab}
          totales={{
            pedidos: pedidos.length,
            menus: menus.length,
            categorias: categorias.length,
          }}
          totalVentas={totalVentas}
        />

        <Alerta alerta={alerta} onClose={limpiarAlerta} />

        {cargando ? (
          <div className="rounded-2xl border border-[#E5DFD3] bg-white p-12 text-center text-sm text-[#6B645B]">
            Cargando datos del restaurante...
          </div>
        ) : (
          <>
            {tab === 'pedidos' && (
              <PedidosSection
                menus={menus}
                pedidos={pedidos}
                onCrearPedido={crearPedido}
                onCambiarEstado={cambiarEstadoPedido}
                onEliminarPedido={eliminarPedido}
              />
            )}

            {tab === 'menu' && (
              <MenuSection
                menus={menus}
                categorias={categorias}
                onCrear={crearMenu}
                onActualizar={actualizarMenu}
                onToggleDisponible={toggleDisponibilidadMenu}
                onEliminar={eliminarMenu}
              />
            )}

            {tab === 'categorias' && (
              <CategoriasSection
                categorias={categorias}
                onCrear={crearCategoria}
                onEliminar={eliminarCategoria}
              />
            )}
          </>
        )}
      </div>
    </div>
  );
}