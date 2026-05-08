import type { Logo } from "./shared";

export type MenuLinkTypeEnum = 'link' | 'button';
export type NavType = 'internal' | 'anchor' | 'external' | 'dropdown';

export interface DropdownItem {
    id: string;
    title: string;
    url: string;
    openInNewTab: boolean;
}

export interface MenuLink {
    id: string;
    title: string;
    url?: string;
    icon?: Logo;
    type: MenuLinkTypeEnum;
    navType: NavType;
    openInNewTab: boolean;
    subItems?: DropdownItem[];
}

export interface Menu {
    id: string;
    title: string;
    logo: Logo;
    links: MenuLink[];
}
