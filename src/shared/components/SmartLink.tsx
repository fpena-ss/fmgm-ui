import type { AnchorHTMLAttributes, ReactNode } from "react";
import { Link } from "@tanstack/react-router";

interface Props extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> {
    to: string;
    children: ReactNode;
    openInNewTab?: boolean;
}

const EXTERNAL = /^(https?:)?\/\//i;
const SPECIAL = /^(mailto:|tel:|sms:|whatsapp:)/i;

/**
 * Enlace que acepta cualquier URL cargada desde el CMS:
 * externas (https://…), mailto/tel, anclas (#id) y rutas internas
 * con o sin "/" inicial. `Link` de TanStack solo sirve para rutas
 * internas, por eso un enlace externo no respondía al click.
 */
export const SmartLink = ({ to, children, openInNewTab, ...rest }: Props) => {
    const url = (to ?? "").trim();

    if (EXTERNAL.test(url) || SPECIAL.test(url) || url.startsWith("#")) {
        const external = EXTERNAL.test(url);
        return (
            <a
                href={url}
                target={openInNewTab || external ? "_blank" : undefined}
                rel={openInNewTab || external ? "noopener noreferrer" : undefined}
                {...rest}
            >
                {children}
            </a>
        );
    }

    const path = url.startsWith("/") ? url : `/${url}`;
    return (
        <Link
            to={path as "/"}
            target={openInNewTab ? "_blank" : undefined}
            {...(rest as object)}
        >
            {children}
        </Link>
    );
};
