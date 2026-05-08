import { useState } from "react";
import { type ListaProductos as ListaProductosType, type VistaProductos, vistaProductosClasses } from "@interfaces/home";
import type { Producto } from "@interfaces/tienda";
import { useTiendaConfigQuery, useProductosQuery } from "@api/queries/tienda.query";
import { Loading } from "@shared/components/Loading";
import { ProductoCard } from "@features/tienda/components/ProductoCard";
import { VistaSelectorProductos } from "@shared/components/VistaSelectorProductos";

interface Props {
    component: ListaProductosType;
}

export const ListaProductos = ({ component }: Props) => {
    const { data: configData, isLoading: configLoading } = useTiendaConfigQuery();
    const { data: productosData, isLoading: productosLoading } = useProductosQuery();

    const isLoading = configLoading || productosLoading;

    const config = configData?.data;
    const [vista, setVista] = useState<VistaProductos>(component.vista ?? 'grid');

    if (isLoading) return <Loading />;

    const whatsappNumero = config?.whatsappNumero ?? '';
    const whatsappMensaje = config?.whatsappMensaje ?? 'Hola, estoy interesado en un producto de la tienda MGM.';
    const containerClass = vistaProductosClasses[vista];

    const todosLosProductos: Producto[] = productosData?.data ?? [];
    const productos = todosLosProductos.filter((p) => p.disponible !== false);
    const destacados = productos.filter((p) => p.destacado);
    const resto = productos.filter((p) => !p.destacado);

    return (
        <section
            id={component.anchorId || undefined}
            className="w-full py-12 scroll-mt-20"
        >
            <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
                {component.titulo ? (
                    <h2 className="text-3xl font-bold text-fmgm-blue">
                        {component.titulo}
                    </h2>
                ) : <div />}
                <VistaSelectorProductos vista={vista} onChange={setVista} />
            </div>

            {productos.length === 0 ? (
                <div className="text-center py-16">
                    <p className="text-fmgm-green/60 text-lg">
                        Próximamente más productos disponibles.
                    </p>
                </div>
            ) : (
                <>
                    {destacados.length > 0 && (
                        <div className="mb-12">
                            <h3 className="text-2xl font-bold text-fmgm-blue mb-6 flex items-center gap-2">
                                <span>⭐</span> Productos Destacados
                            </h3>
                            <div className={containerClass}>
                                {destacados.map((producto) => (
                                    <ProductoCard
                                        key={producto.id}
                                        producto={producto}
                                        whatsappNumero={whatsappNumero}
                                        whatsappMensaje={whatsappMensaje}
                                        vista={vista}
                                    />
                                ))}
                            </div>
                        </div>
                    )}

                    {resto.length > 0 && (
                        <div>
                            {destacados.length > 0 && (
                                <h3 className="text-2xl font-bold text-fmgm-blue mb-6">
                                    Todos los productos
                                </h3>
                            )}
                            <div className={containerClass}>
                                {resto.map((producto) => (
                                    <ProductoCard
                                        key={producto.id}
                                        producto={producto}
                                        whatsappNumero={whatsappNumero}
                                        whatsappMensaje={whatsappMensaje}
                                        vista={vista}
                                    />
                                ))}
                            </div>
                        </div>
                    )}
                </>
            )}
        </section>
    );
};
