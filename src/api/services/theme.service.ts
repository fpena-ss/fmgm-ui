import type { ThemeResponse } from '@interfaces/theme';
import { buildApiUrl } from '@api/helpers/preview';

export const getTheme = async (): Promise<ThemeResponse> => {
    const response = await fetch(buildApiUrl('/api/theme', 'populate[fuenteTitulos][fields][0]=url&populate[fuenteTitulos][fields][1]=ext&populate[fuenteTextos][fields][0]=url&populate[fuenteTextos][fields][1]=ext'));
    
    if (!response.ok) {
        return { data: null };
    }
    
    return response.json();
};
