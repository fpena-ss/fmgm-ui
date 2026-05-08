import { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import type { Mapa as MapaType } from '@interfaces/home';

import iconRetinaUrl from 'leaflet/dist/images/marker-icon-2x.png';
import iconUrl from 'leaflet/dist/images/marker-icon.png';
import shadowUrl from 'leaflet/dist/images/marker-shadow.png';

delete (L.Icon.Default.prototype as unknown as Record<string, unknown>)._getIconUrl;
L.Icon.Default.mergeOptions({ iconRetinaUrl, iconUrl, shadowUrl });

/** Fuerza recálculo del tamaño del mapa después de que el contenedor es visible */
const MapResizer = () => {
    const map = useMap();
    useEffect(() => {
        setTimeout(() => map.invalidateSize(), 0);
    }, [map]);
    return null;
};

interface Props {
    component: MapaType;
}

/** Extrae el src= de un string que puede ser una URL directa o el HTML completo del iframe */
const resolveEmbedUrl = (raw: string): string => {
    const srcMatch = raw.match(/src=["']([^"']+)["']/i);
    return srcMatch ? srcMatch[1] : raw.trim();
};

export const Mapa = ({ component }: Props) => {
    const { titulo, urlEmbebida, latitud, longitud, zoom = 15, etiqueta, altura = 420, anchorId } = component;

    const embedUrl = urlEmbebida ? resolveEmbedUrl(urlEmbebida) : null;
    const hasCoords = latitud != null && longitud != null;

    return (
        <section
            id={anchorId || undefined}
            className="w-full py-12 scroll-mt-20"
        >
            {titulo && (
                <h2 className="text-3xl font-bold text-fmgm-blue mb-8 text-center">
                    {titulo}
                </h2>
            )}

            <div
                className="w-full rounded-xl overflow-hidden border border-fmgm-green/20 shadow-sm isolate"
                style={{ height: `${altura}px` }}
            >
                {embedUrl ? (
                    <iframe
                        src={embedUrl}
                        width="100%"
                        height="100%"
                        style={{ border: 0 }}
                        allowFullScreen
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        title={titulo ?? 'Mapa'}
                        className="block w-full h-full"
                    />
                ) : hasCoords ? (
                    <MapContainer
                        center={[latitud!, longitud!]}
                        zoom={zoom}
                        style={{ height: '100%', width: '100%' }}
                        scrollWheelZoom={false}
                    >
                        <MapResizer />
                        <TileLayer
                            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                        />
                        <Marker position={[latitud!, longitud!]}>
                            {etiqueta && <Popup>{etiqueta}</Popup>}
                        </Marker>
                    </MapContainer>
                ) : (
                    <div className="flex items-center justify-center h-full text-fmgm-green/50 text-sm">
                        Configura una URL embebida o coordenadas para mostrar el mapa.
                    </div>
                )}
            </div>
        </section>
    );
};
