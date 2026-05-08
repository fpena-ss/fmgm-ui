import { useQuery } from "@tanstack/react-query";
import { getContactUs } from "@api/services/contact-us.service";

export const useContactUsQuery = () => {
    return useQuery({
        queryKey: ["contact-us"],
        queryFn: getContactUs,
    });
}
