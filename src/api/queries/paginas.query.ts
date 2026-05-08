import { useQuery } from "@tanstack/react-query";
import { getPaginaPorSlug } from "@api/services/paginas.service";

export const usePaginaPorSlugQuery = (slug: string) => {
    return useQuery({
        queryKey: ["pagina", slug],
        queryFn: () => getPaginaPorSlug(slug),
        enabled: !!slug,
    });
};
