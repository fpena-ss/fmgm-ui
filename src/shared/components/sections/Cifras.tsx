import type { Cifras as CifrasType } from "@interfaces/home";
import { MediaRenderer } from "@shared/components/MediaRenderer";

const COLUMNAS: Record<string, string> = {
    dos: "grid-cols-1 sm:grid-cols-2",
    tres: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
    cuatro: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4",
};

/**
 * Cifras en cuadrícula. Con `franjaTitulo` el título va en una franja de color
 * a todo el ancho (como la referencia); `colorNumero` pinta los valores y las
 * descripciones largas se muestran en gris, más pequeñas.
 */
export const Cifras = ({ component }: { component: CifrasType }) => {
    const items = component.items ?? [];
    if (items.length === 0) return null;

    const franja = !!component.franjaTitulo && !!component.titulo;
    const colorNumero = component.colorNumero || undefined;

    return (
        <section id={component.anchorId || undefined} className="w-full scroll-mt-20 my-8">
            {component.titulo && franja && (
                <div
                    className="w-screen ml-[calc(50%-50vw)] py-6 text-center"
                    style={{ backgroundColor: component.colorFranja || "var(--color-fmgm-green)" }}
                >
                    <h2 className="text-3xl md:text-4xl font-semibold text-white px-6">{component.titulo}</h2>
                </div>
            )}
            {/* Panel de impacto: azul oscuro redondeado dentro del contenedor, números grandes en lima */}
            <div className="cifras-impacto relative overflow-hidden rounded-[2.5rem] md:rounded-[3.5rem] bg-fmgm-blue">
                <span aria-hidden="true" className="absolute -right-16 -top-16 w-56 h-56 rounded-full bg-fmgm-green/30" />
                <span aria-hidden="true" className="absolute -left-10 -bottom-20 w-48 h-48 rounded-full bg-fmgm-lime/15" />
                <div className="relative px-6 md:px-14 py-12 md:py-16">
                    {component.titulo && !franja && (
                        <h2 className="sec-title sec-title-claro text-3xl md:text-5xl font-semibold text-white mb-10 text-center">{component.titulo}</h2>
                    )}
                    <div className={`grid gap-4 md:gap-6 ${COLUMNAS[component.columnas ?? "tres"]}`}>
                        {items.map((item) => (
                            <div
                                key={item.id}
                                className="flex flex-col items-center text-center gap-3 rounded-3xl bg-white/5 border border-white/15 px-6 py-9 transition-colors hover:bg-white/10 hover:border-fmgm-lime/60"
                            >
                                {item.icono?.url && (
                                    <MediaRenderer media={item.icono} className="w-14 h-14 object-contain mb-1" />
                                )}
                                <span
                                    className="font-serif text-5xl md:text-7xl font-semibold leading-none text-fmgm-lime"
                                    style={colorNumero ? { color: colorNumero } : undefined}
                                >
                                    {item.valor}
                                </span>
                                {item.etiqueta && (
                                    <span className="cifra-etiqueta text-sm md:text-base text-white/80 leading-relaxed max-w-xs">
                                        {item.etiqueta}
                                    </span>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};
