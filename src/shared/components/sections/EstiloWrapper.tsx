import type { CSSProperties, ReactNode } from "react";
import type { Estilo } from "@interfaces/home";

const ESPACIADO: Record<string, string> = {
    ninguno: "0px",
    pequeno: "1.5rem",
    normal: "3rem",
    grande: "6rem",
};

const TAMANO: Record<string, string> = {
    pequeno: "0.875rem",
    normal: "1rem",
    grande: "1.25rem",
    muy_grande: "1.625rem",
};

const hasValue = (estilo?: Estilo | null) =>
    !!estilo && Object.values(estilo).some((v) => v !== null && v !== undefined && v !== "" && v !== "ninguno");

/**
 * Aplica las opciones de `sections.estilo` a un bloque: fondo a todo el ancho
 * de la página (blanco, color o con curva), color/tamaño/alineación del texto y
 * espaciado. Sin estilo configurado, el bloque se renderiza igual que antes.
 */
export const EstiloWrapper = ({ estilo, children }: { estilo?: Estilo | null; children: ReactNode }) => {
    if (!hasValue(estilo) || !estilo) return <>{children}</>;

    const fondo = estilo.fondo ?? "ninguno";
    const bg = fondo === "blanco" ? "#ffffff" : fondo === "color" || fondo === "curva" ? estilo.colorFondo || undefined : undefined;

    const classes = ["estilo-wrap"];
    if (estilo.colorTexto) classes.push("estilo-color");
    if (estilo.tamanoTexto) classes.push("estilo-size");
    if (estilo.alineacionTexto) classes.push(`estilo-align-${estilo.alineacionTexto}`);
    if (estilo.espaciadoSuperior) classes.push("estilo-pt");
    if (estilo.espaciadoInferior) classes.push("estilo-pb");

    const style = {
        "--estilo-color": estilo.colorTexto || undefined,
        "--estilo-size": estilo.tamanoTexto ? TAMANO[estilo.tamanoTexto] : undefined,
        "--estilo-pt": estilo.espaciadoSuperior ? ESPACIADO[estilo.espaciadoSuperior] : undefined,
        "--estilo-pb": estilo.espaciadoInferior ? ESPACIADO[estilo.espaciadoInferior] : undefined,
    } as CSSProperties;

    // Sin fondo: solo texto/espaciado, el bloque queda dentro del contenedor normal.
    if (!bg) {
        return (
            <div className={classes.join(" ")} style={style}>
                {children}
            </div>
        );
    }

    // Con fondo: la banda ocupa todo el ancho y el contenido se re-centra como el resto de la página.
    return (
        <div
            className={`${classes.join(" ")} estilo-fullbleed ${fondo === "curva" ? "estilo-curva" : ""}`}
            style={{ ...style, backgroundColor: bg, ["--estilo-bg" as string]: bg }}
        >
            <div className="estilo-inner max-w-7xl mx-auto px-6">{children}</div>
        </div>
    );
};
