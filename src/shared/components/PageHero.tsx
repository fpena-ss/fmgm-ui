import type { ReactNode } from "react";

/**
 * Encabezado de página (rediseño cálido): panel azul redondeado con arcos
 * decorativos y título grande en serif. `children` va encima del título
 * (p. ej. un enlace "Volver") y `footer` debajo (p. ej. una imagen).
 */
export const PageHero = ({ title, children, footer }: { title: string; children?: ReactNode; footer?: ReactNode }) => (
    <div className="px-3 md:px-6">
        <div className="relative overflow-hidden bg-fmgm-blue rounded-[3rem] px-8 md:px-16 py-14 md:py-20">
            <span aria-hidden="true" className="absolute right-12 bottom-0 w-56 h-28 rounded-t-full bg-fmgm-lime" />
            <span aria-hidden="true" className="absolute right-40 bottom-0 w-36 h-16 rounded-t-full bg-fmgm-green" />
            <div className="relative max-w-3xl">
                {children}
                <h1 className="text-4xl md:text-7xl font-semibold tracking-tight text-white">{title}</h1>
            </div>
            {footer && <div className="relative mt-8">{footer}</div>}
        </div>
    </div>
);
