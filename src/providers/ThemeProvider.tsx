import { useEffect, useMemo, type ReactNode } from 'react';
import { useQuery } from '@tanstack/react-query';
import { themeQueryOptions } from '@api/queries/theme.query';
import { DEFAULT_THEME, type ThemeColors, type ThemeFont } from '@interfaces/theme';

/**
 * Aplica los colores del tema como CSS custom properties en el :root
 */
const applyThemeColors = (colors: Required<ThemeColors>) => {
    const root = document.documentElement;
    root.style.setProperty('--color-fmgm-blue', colors.fmgmBlueColor);
    root.style.setProperty('--color-fmgm-green', colors.fmgmGreenColor);
    root.style.setProperty('--color-fmgm-lime', colors.fmgmLimeColor);
    root.style.setProperty('--color-fmgm-background', colors.fmgmBackgroudColor);
};

/**
 * Combina los colores de la API con los valores por defecto
 * Si un color no viene de la API, usa el valor por defecto
 */
const mergeWithDefaults = (apiColors: ThemeColors | null): Required<ThemeColors> => {
    if (!apiColors) {
        return DEFAULT_THEME;
    }
    
    return {
        fmgmBlueColor: apiColors.fmgmBlueColor || DEFAULT_THEME.fmgmBlueColor,
        fmgmGreenColor: apiColors.fmgmGreenColor || DEFAULT_THEME.fmgmGreenColor,
        fmgmLimeColor: apiColors.fmgmLimeColor || DEFAULT_THEME.fmgmLimeColor,
        fmgmBackgroudColor: apiColors.fmgmBackgroudColor || DEFAULT_THEME.fmgmBackgroudColor,
    };
};

const FONT_FORMAT: Record<string, string> = { '.woff2': 'woff2', '.woff': 'woff', '.ttf': 'truetype', '.otf': 'opentype' };

/**
 * Tipografías subidas desde Strapi (Theme → fuenteTitulos / fuenteTextos).
 * Se declaran con @font-face y se aplican a títulos y textos; sin ellas, se
 * mantiene Poppins. Se escribe un único <style> que se reemplaza al cambiar.
 */
const applyThemeFonts = (titulos?: ThemeFont | null, textos?: ThemeFont | null) => {
    let style = document.getElementById('fmgm-theme-fonts') as HTMLStyleElement | null;
    if (!titulos?.url && !textos?.url) {
        style?.remove();
        return;
    }
    if (!style) {
        style = document.createElement('style');
        style.id = 'fmgm-theme-fonts';
        document.head.appendChild(style);
    }
    const face = (family: string, font: ThemeFont) => {
        const format = FONT_FORMAT[(font.ext ?? '').toLowerCase()];
        return `@font-face{font-family:'${family}';src:url('${import.meta.env.VITE_API_URL}${font.url}')${format ? ` format('${format}')` : ''};font-display:swap;}`;
    };
    let css = '';
    if (titulos?.url) css += face('FMGM Titulos', titulos) + `h1,h2,h3,h4,h5,h6{font-family:'FMGM Titulos',var(--font-sans);}`;
    if (textos?.url) css += face('FMGM Textos', textos) + `body{font-family:'FMGM Textos',var(--font-sans);}`;
    style.textContent = css;
};

interface ThemeProviderProps {
    children: ReactNode;
}

export const ThemeProvider = ({ children }: ThemeProviderProps) => {
    const { data } = useQuery(themeQueryOptions);
    
    const colors = useMemo(
        () => mergeWithDefaults(data?.data ?? null),
        [data?.data]
    );
    
    // Aplicar colores por defecto inmediatamente al montar
    useEffect(() => {
        applyThemeColors(DEFAULT_THEME);
    }, []);
    
    useEffect(() => {
        applyThemeFonts(data?.data?.fuenteTitulos, data?.data?.fuenteTextos);
    }, [data?.data?.fuenteTitulos, data?.data?.fuenteTextos]);

    // Aplicar colores cuando cambien
    useEffect(() => {
        applyThemeColors(colors);
    }, [colors]);
    
    return <>{children}</>;
};
