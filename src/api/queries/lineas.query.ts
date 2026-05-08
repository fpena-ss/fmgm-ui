import { useQuery } from "@tanstack/react-query";
import { getLineas, getProyectosPorLinea, getLineaPorSlug } from "@api/services/lineas.service";

export const useLineasQuery = () => {
    return useQuery({
        queryKey: ["lineas"],
        queryFn: getLineas,
    });
};

export const useProyectosPorLineaQuery = (slug: string) => {
    return useQuery({
        queryKey: ["proyectos", slug],
        queryFn: () => getProyectosPorLinea(slug),
        enabled: !!slug,
    });
};

export const useLineaPorSlugQuery = (slug: string) => {
    return useQuery({
        queryKey: ["linea", slug],
        queryFn: () => getLineaPorSlug(slug),
        enabled: !!slug,
    });
};
