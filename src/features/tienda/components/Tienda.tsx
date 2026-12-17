import { useState } from "react";
import { useSeo } from "@shared/seo/useSeo";
import { blocksToText } from "@shared/seo/seo";
import { BlocksRenderer, type BlocksContent } from "@strapi/blocks-react-renderer";
import { useTiendaConfigQuery, useProductosQuery } from "@api/queries/tienda.query";
import type { Producto } from "@interfaces/tienda";
import { type VistaProductos, vistaProductosClasses } from "@interfaces/home";
import { Loading } from "@shared/components/Loading";
import { ErrorMessage } from "@shared/components/ErrorMessage";
import { ProductoCard } from "./ProductoCard";
import { DynamicZone } from "@shared/components/sections/DynamicZone";
import { VistaSelectorProductos } from "@shared/components/VistaSelectorProductos";
import { WhatsAppIcon } from "@shared/components/icons/WhatsAppIcon";


export const Tienda = () => {
    const { data: configData, isLoading: configLoading } = useTiendaConfigQuery();
    const { data: productosData, isLoading: productosLoading, error } = useProductosQuery();

    const isLoading = configLoading || productosLoading;
    const config = configData?.data;
    const productos: Producto[] = productosData?.data ?? [];
    const destacados = productos.filter((p) => p.destacado);
    const resto = productos.filter((p) => !p.destacado);

    // La vista por defecto viene de Strapi; si la persona elige otra, esa gana.
    const [vistaElegida, setVista] = useState<VistaProductos | null>(null);
    const vista: VistaProductos = vistaElegida ?? config?.vista ?? 'grid';
    useSeo({
        titulo: config?.titulo ?? 'Tienda',
        descripcion: blocksToText(config?.descripcion as unknown as BlocksContent),
        seo: config?.seo,
    });

    if (isLoading) return <Loading />;
    if (error) return <ErrorMessage message={(error as Error).message} />;

    const whatsappNumero = config?.whatsappNumero ?? '';
    const whatsappMensaje = config?.whatsappMensaje ?? 'Hola, estoy interesado en un producto de la tienda MGM.';
    const containerClass = vistaProductosClasses[vista];

    return (
        <div className="w-full">
            <div className="bg-fmgm-blue py-16 px-6 text-center">
                <h1 className="text-4xl md:text-5xl font-bold text-fmgm-lime">
                    {config?.titulo ?? 'Tienda MGM'}
                </h1>
            </div>

            {config?.descripcion && (
                <div className="max-w-7xl mx-auto px-6 py-8 border-b border-fmgm-green/10">
                    <div className="prose prose-lg max-w-3xl">
                        <BlocksRenderer content={config.descripcion as unknown as BlocksContent} />
                    </div>
                </div>
            )}

            <div className="max-w-7xl mx-auto px-6 py-12">
                <div className="flex justify-end mb-6">
                    <VistaSelectorProductos vista={vista} onChange={setVista} />
                </div>

                {productos.length === 0 ? (
                    <div className="text-center py-20">
                        <p className="text-fmgm-green/60 text-lg">
                            Próximamente más productos disponibles.
                        </p>
                    </div>
                ) : (
                    <>
                        {destacados.length > 0 && (
                            <section className="mb-12">
                                <h2 className="text-2xl font-bold text-fmgm-blue mb-6 flex items-center gap-2">
                                    <span>⭐</span> Productos Destacados
                                </h2>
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
                            </section>
                        )}

                        {resto.length > 0 && (
                            <section>
                                {destacados.length > 0 && (
                                    <h2 className="text-2xl font-bold text-fmgm-blue mb-6">
                                        Todos los productos
                                    </h2>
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
                            </section>
                        )}

                        <div className="mt-16 text-center">
                            <p className="text-fmgm-green/70 text-sm mb-3">
                                ¿No encuentras lo que buscas?
                            </p>
                            <a
                                href={`https://wa.me/${whatsappNumero.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(whatsappMensaje)}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#1ebe5d] text-white font-semibold py-3 px-8 rounded-xl transition-colors"
                            >
                                <WhatsAppIcon className="w-5 h-5 fill-current" />
                                Contáctanos por WhatsApp
                            </a>
                        </div>
                    </>
                )}
            </div>

            {config?.Body && config.Body.length > 0 && (
                <div className="max-w-7xl mx-auto px-6 pb-12">
                    <DynamicZone components={config.Body} />
                </div>
            )}
        </div>
    );
};
