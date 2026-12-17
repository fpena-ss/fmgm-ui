import type { Logo } from "./shared";

export interface FooterLink {
    id: number;
    text: string;
    url: string;
}

export interface LegalInfo {
    id: number;
    title: string;
    links: FooterLink[];
}

export interface ContactInfo {
    id: number;
    title: string;
    email: string;
    phone: string;
    image: Logo | null;
}

export type NetworkType = 'instagram' | 'facebook' | 'linkedin' | 'other';

export interface Network {
    id: number;
    text: string;
    icon: Logo | null;
    url: string;
    type: NetworkType;
}

export interface FooterPdf {
    id: string;
    url: string;
    name: string;
}

export interface Info {
    id: number;
    legalInfo: LegalInfo;
    contactInfo: ContactInfo;
    copyright: string;
    icon: Logo[];
    imagen?: Logo | null;
    imagenModo?: 'fondo' | 'arriba' | null;
    imagenOscurecer?: 'suave' | 'medio' | 'fuerte' | null;
    networks: Network[];
    politicaDatos?: FooterPdf | null;
    autorizacionDatos?: FooterPdf | null;
    esalUrl?: string | null;
    esalLabel?: string | null;
}

export interface Footer {
    id: number;
    info: Info;
}
