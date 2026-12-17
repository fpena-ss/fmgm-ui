import type { Cifras as CifrasType } from "@interfaces/home";
import { MediaRenderer } from "@shared/components/MediaRenderer";

const COLUMNAS: Record<string, string> = {
    dos: "grid-cols-1 sm:grid-cols-2",
    tres: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
    cuatro: "grid-cols-2 lg:grid-cols-4",
};

export const Cifras = ({ component }: { component: CifrasType }) => {
    const items = component.items ?? [];
    if (items.length === 0) return null;

    return (
        <section id={component.anchorId || undefined} className="w-full py-12 scroll-mt-20">
            {component.titulo && (
                <h2 className="text-3xl font-bold text-fmgm-blue mb-8 text-center">{component.titulo}</h2>
            )}
            <div className={`grid gap-8 ${COLUMNAS[component.columnas ?? "tres"]}`}>
                {items.map((item) => (
                    <div key={item.id} className="flex flex-col items-center text-center gap-2">
                        {item.icono?.url && (
                            <MediaRenderer media={item.icono} className="w-14 h-14 object-contain mb-1" />
                        )}
                        <span className="text-4xl md:text-5xl font-bold text-fmgm-green">{item.valor}</span>
                        {item.etiqueta && <span className="text-fmgm-blue font-medium">{item.etiqueta}</span>}
                    </div>
                ))}
            </div>
        </section>
    );
};
