import { useQuery } from "@tanstack/react-query";
import { getTiendaConfig, getProductos } from "@api/services/tienda.service";

export const useTiendaConfigQuery = () => {
    return useQuery({
        queryKey: ["tienda-config"],
        queryFn: getTiendaConfig,
    });
};

export const useProductosQuery = () => {
    return useQuery({
        queryKey: ["productos"],
        queryFn: getProductos,
    });
};
