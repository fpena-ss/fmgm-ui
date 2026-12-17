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
        <section id={component.anchorId || undefined} className="w-full scroll-mt-20">
            {component.titulo && franja && (
                <div
                    className="w-screen ml-[calc(50%-50vw)] py-6 text-center"
                    style={{ backgroundColor: component.colorFranja || "var(--color-fmgm-green)" }}
                >
                    <h2 className="text-3xl md:text-4xl font-bold text-white px-6">{component.titulo}</h2>
                </div>
            )}
            <div className={franja ? "pt-12 pb-12" : "py-12"}>
                {component.titulo && !franja && (
                    <h2 className="text-3xl font-bold text-fmgm-blue mb-8 text-center">{component.titulo}</h2>
                )}
                <div className={`grid gap-x-8 gap-y-10 ${COLUMNAS[component.columnas ?? "tres"]}`}>
                    {items.map((item) => (
                        <div key={item.id} className="flex flex-col items-center text-center gap-2">
                            {item.icono?.url && (
                                <MediaRenderer media={item.icono} className="w-14 h-14 object-contain mb-1" />
                            )}
                            <span
                                className="text-4xl md:text-5xl font-bold text-fmgm-green"
                                style={colorNumero ? { color: colorNumero } : undefined}
                            >
                                {item.valor}
                            </span>
                            {item.etiqueta && (
                                <span className="cifra-etiqueta text-sm md:text-base text-gray-600 leading-relaxed max-w-xs">
                                    {item.etiqueta}
                                </span>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};
