import { useState } from "react";
import { BlocksRenderer, type BlocksContent } from "@strapi/blocks-react-renderer";
import type { Producto } from "@interfaces/tienda";
import type { VistaProductos } from "@interfaces/home";
import { MediaRenderer } from "@shared/components/MediaRenderer";
import { WhatsAppIcon } from "@shared/components/icons/WhatsAppIcon";

interface Props {
    producto: Producto;
    whatsappNumero: string;
    whatsappMensaje: string;
    vista?: VistaProductos;
}

const formatPrecio = (precio: number) =>
    new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(precio);

export const ProductoCard = ({ producto, whatsappNumero, whatsappMensaje, vista = 'grid' }: Props) => {
    const [imagenActiva, setImagenActiva] = useState(0);
    const imagenes = producto.imagenes ?? [];
    const sinStock = producto.hayStock === false;

    const buildWhatsappUrl = () => {
        const texto = encodeURIComponent(
            `${whatsappMensaje}\n\n*Producto:* ${producto.nombre}\n*Precio:* ${formatPrecio(producto.precio)}`
        );
        const numero = whatsappNumero.replace(/[^0-9]/g, '');
        return `https://wa.me/${numero}?text=${texto}`;
    };

    /* ── VISTA LISTA ─────────────────────────────────────────────── */
    if (vista === 'lista') {
        return (
            <article className={`flex items-center gap-4 bg-white rounded-xl border px-4 py-3 transition-shadow ${sinStock ? 'border-gray-200 opacity-80' : 'border-fmgm-green/20 hover:shadow-md'}`}>
                <div className="shrink-0 relative w-16 h-16 rounded-lg overflow-hidden bg-fmgm-green/5 border border-fmgm-green/10 group">
                    {imagenes.length > 0 ? (
                        <MediaRenderer
                            media={imagenes[imagenActiva]}
                            alt={imagenes[imagenActiva].alt ?? producto.nombre}
                            className="w-full h-full object-cover"
                        />
                    ) : (
                        <div className="w-full h-full flex items-center justify-center text-fmgm-green/30 text-2xl">🛍️</div>
                    )}
                    {imagenes.length > 1 && (
                        <>
                            <button
                                aria-label="Imagen anterior"
                                onClick={(e) => { e.preventDefault(); setImagenActiva((imagenActiva - 1 + imagenes.length) % imagenes.length); }}
                                className="absolute left-0 top-0 h-full px-0.5 bg-black/30 text-white opacity-0 group-hover:opacity-100 transition-opacity text-xs"
                            >‹</button>
                            <button
                                aria-label="Imagen siguiente"
                                onClick={(e) => { e.preventDefault(); setImagenActiva((imagenActiva + 1) % imagenes.length); }}
                                className="absolute right-0 top-0 h-full px-0.5 bg-black/30 text-white opacity-0 group-hover:opacity-100 transition-opacity text-xs"
                            >›</button>
                        </>
                    )}
                </div>

                <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="font-semibold text-fmgm-blue truncate">{producto.nombre}</h3>
                        {producto.destacado && !sinStock && (
                            <span className="text-xs bg-fmgm-lime text-fmgm-blue font-bold px-2 py-0.5 rounded-full">Destacado</span>
                        )}
                        {sinStock && (
                            <span className="text-xs bg-gray-200 text-gray-500 font-bold px-2 py-0.5 rounded-full">Sin stock</span>
                        )}
                    </div>
                    <p className="text-fmgm-blue font-bold">{formatPrecio(producto.precio)}</p>
                </div>

                {sinStock ? (
                    <span className="shrink-0 text-xs text-gray-400 font-semibold cursor-not-allowed">Sin stock</span>
                ) : (
                    <a
                        href={buildWhatsappUrl()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="shrink-0 flex items-center gap-1.5 bg-[#25D366] hover:bg-[#1ebe5d] text-white text-sm font-semibold py-2 px-3 rounded-lg transition-colors"
                    >
                        <WhatsAppIcon />
                        <span className="hidden sm:inline">Comprar</span>
                    </a>
                )}
            </article>
        );
    }

    /* ── VISTA COMPACTA ──────────────────────────────────────────── */
    if (vista === 'compacto') {
        return (
            <article className={`bg-white rounded-xl overflow-hidden border flex flex-col transition-shadow ${sinStock ? 'border-gray-200 opacity-80' : 'border-fmgm-green/20 hover:shadow-lg'}`}>
                {producto.destacado && !sinStock && (
                    <div className="bg-fmgm-lime text-fmgm-blue text-xs font-bold px-3 py-0.5 text-center tracking-wide uppercase">Destacado</div>
                )}
                {sinStock && (
                    <div className="bg-gray-200 text-gray-600 text-xs font-bold px-3 py-0.5 text-center tracking-wide uppercase">Sin stock</div>
                )}

                <div className="relative aspect-video overflow-hidden bg-fmgm-green/5 group">
                    {imagenes.length > 0 ? (
                        <MediaRenderer
                            media={imagenes[imagenActiva]}
                            alt={imagenes[imagenActiva].alt ?? producto.nombre}
                            className="w-full h-full object-cover"
                        />
                    ) : (
                        <div className="w-full h-full flex items-center justify-center text-fmgm-green/30 text-3xl">🛍️</div>
                    )}
                    {imagenes.length > 1 && (
                        <>
                            <button
                                aria-label="Imagen anterior"
                                onClick={(e) => { e.preventDefault(); setImagenActiva((imagenActiva - 1 + imagenes.length) % imagenes.length); }}
                                className="absolute left-1 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-black/40 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity text-sm leading-none"
                            >‹</button>
                            <button
                                aria-label="Imagen siguiente"
                                onClick={(e) => { e.preventDefault(); setImagenActiva((imagenActiva + 1) % imagenes.length); }}
                                className="absolute right-1 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-black/40 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity text-sm leading-none"
                            >›</button>
                            <div className="absolute bottom-1 left-1/2 -translate-x-1/2 flex gap-1">
                                {imagenes.map((_, i) => (
                                    <button
                                        key={i}
                                        aria-label={`Ver imagen ${i + 1}`}
                                        onClick={(e) => { e.preventDefault(); setImagenActiva(i); }}
                                        className={`w-1.5 h-1.5 rounded-full transition-all ${i === imagenActiva ? 'bg-white' : 'bg-white/50'}`}
                                    />
                                ))}
                            </div>
                        </>
                    )}
                </div>

                <div className="p-3 flex flex-col flex-1">
                    <h3 className="text-sm font-bold text-fmgm-blue mb-1 line-clamp-2">{producto.nombre}</h3>
                    <p className="text-base font-bold text-fmgm-blue mt-auto mb-2">{formatPrecio(producto.precio)}</p>

                    {sinStock ? (
                        <span className="flex items-center justify-center w-full bg-gray-200 text-gray-500 text-xs font-semibold py-2 px-3 rounded-lg cursor-not-allowed">
                            Sin stock
                        </span>
                    ) : (
                        <a
                            href={buildWhatsappUrl()}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center justify-center gap-1.5 w-full bg-[#25D366] hover:bg-[#1ebe5d] text-white text-xs font-semibold py-2 px-3 rounded-lg transition-colors"
                        >
                            <WhatsAppIcon />
                            Comprar
                        </a>
                    )}
                </div>
            </article>
        );
    }

    /* ── VISTA GRID (default) ────────────────────────────────────── */
    return (
        <article className={`bg-white rounded-3xl overflow-hidden shadow-sm border flex flex-col transition-all duration-300 ${sinStock ? 'border-gray-200 opacity-80' : 'border-transparent hover:shadow-xl hover:-translate-y-1'}`}>
            {producto.destacado && !sinStock && (
                <div className="bg-fmgm-lime text-fmgm-blue text-xs font-bold px-3 py-1 text-center tracking-wide uppercase">
                    Destacado
                </div>
            )}
            {sinStock && (
                <div className="bg-gray-200 text-gray-600 text-xs font-bold px-3 py-1 text-center tracking-wide uppercase">
                    Sin stock
                </div>
            )}

            <div className="relative aspect-square overflow-hidden bg-fmgm-green/5">
                {imagenes.length > 0 ? (
                    <MediaRenderer
                        media={imagenes[imagenActiva]}
                        alt={imagenes[imagenActiva].alt ?? producto.nombre}
                        className="w-full h-full object-cover transition-opacity duration-200"
                    />
                ) : (
                    <div className="w-full h-full flex items-center justify-center text-fmgm-green/30 text-5xl">
                        🛍️
                    </div>
                )}
            </div>

            {imagenes.length > 1 && (
                <div className="flex gap-2 px-4 py-2 overflow-x-auto">
                    {imagenes.map((img, i) => (
                        <button
                            key={img.id}
                            aria-label={`Ver imagen ${i + 1}`}
                            onClick={() => setImagenActiva(i)}
                            className={`shrink-0 w-12 h-12 rounded-lg overflow-hidden border-2 transition-all ${
                                i === imagenActiva ? 'border-fmgm-lime' : 'border-transparent opacity-60 hover:opacity-100'
                            }`}
                        >
                            {img.mime?.startsWith('video/') ? (
                                <div className="w-full h-full bg-fmgm-blue/10 flex items-center justify-center text-fmgm-blue/50 text-lg">
                                    ▶
                                </div>
                            ) : (
                                <img
                                    src={`${import.meta.env.VITE_API_URL}${img.url}`}
                                    alt={img.alt ?? `${producto.nombre} ${i + 1}`}
                                    className="w-full h-full object-cover"
                                />
                            )}
                        </button>
                    ))}
                </div>
            )}

            <div className="p-6 flex flex-col flex-1">
                <h3 className="text-xl font-bold text-fmgm-blue mb-2">{producto.nombre}</h3>

                <div className="prose prose-sm max-w-none text-fmgm-blue/70 flex-1 mb-4">
                    <BlocksRenderer content={producto.descripcion as unknown as BlocksContent} />
                </div>

                <div className="mt-auto">
                    <p className="text-2xl font-bold text-fmgm-blue mb-4">
                        {formatPrecio(producto.precio)}
                    </p>

                    {sinStock ? (
                        <span className="flex items-center justify-center gap-2 w-full bg-gray-200 text-gray-500 font-semibold py-3 px-6 rounded-xl cursor-not-allowed">
                            Sin stock disponible
                        </span>
                    ) : (
                        <a
                            href={buildWhatsappUrl()}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center justify-center gap-2 w-full bg-[#25D366] hover:bg-[#1ebe5d] text-white font-semibold py-3 px-6 rounded-xl transition-colors duration-200"
                        >
                            <WhatsAppIcon />
                            Comprar por WhatsApp
                        </a>
                    )}
                </div>
            </div>
        </article>
    );
};
