import { PhoneIcon, ArrowDownTrayIcon, ArrowTopRightOnSquareIcon, ArrowUpRightIcon } from "@heroicons/react/24/outline";
import { useFooterQuery } from "@api/queries/footer.query";
import type { Info, FooterLink, Network, NetworkType } from "@interfaces/footer";
import { SmartLink } from "@shared/components/SmartLink";
import { InstagramIcon, FacebookIcon, LinkedInIcon, LinkIcon } from "@shared/components/icons/SocialIcons";

const networkIcons: Record<NetworkType, React.FC<{ className?: string }>> = {
    instagram: InstagramIcon,
    facebook: FacebookIcon,
    linkedin: LinkedInIcon,
    other: LinkIcon,
};

const NetworkIcon = ({ network }: { network: Network }) => {
    if (network.icon?.url) {
        return (
            <img
                src={`${import.meta.env.VITE_API_URL}${network.icon.url}`}
                alt={network.text || network.type}
                className="w-6 h-6 object-contain"
                loading="lazy"
            />
        );
    }
    
    const Icon = networkIcons[network.type] ?? LinkIcon;
    return <Icon className="w-6 h-6" />;
};

// Porcentaje del azul de la marca que oscurece la foto de fondo del footer.
const OSCURECER_PCT: Record<string, number> = { suave: 45, medio: 65, fuerte: 85 };

export const Footer = () => {
    const { data } = useFooterQuery();
    const footer: Info | undefined = data?.data?.info;

    if (!footer) return null;

    // Por defecto la imagen se integra como fondo del footer; "arriba" la deja como tira sobre el contenido.
    const imagenDeFondo = footer.imagenModo !== "arriba";

    return (
        <footer className="mt-24">
            <div className={`bg-fmgm-blue relative overflow-hidden rounded-t-[3.5rem] ${imagenDeFondo ? "footer-bg-image" : ""}`}>
                {footer.imagen?.url && imagenDeFondo && (
                    <>
                        <img
                            src={`${import.meta.env.VITE_API_URL}${footer.imagen.url}`}
                            alt=""
                            aria-hidden="true"
                            className="absolute inset-0 w-full h-full object-cover"
                            loading="lazy"
                        />
                        <div
                            className="absolute inset-0"
                            style={{
                                backgroundColor: `color-mix(in srgb, var(--color-fmgm-blue) ${OSCURECER_PCT[footer.imagenOscurecer ?? "medio"]}%, transparent)`,
                            }}
                        />
                    </>
                )}
                {footer.imagen?.url && !imagenDeFondo && (
                    <img
                        src={`${import.meta.env.VITE_API_URL}${footer.imagen.url}`}
                        alt={footer.imagen.alt || ''}
                        className="block w-full h-auto"
                        loading="lazy"
                    />
                )}
                <span aria-hidden="true" className="absolute -left-24 -bottom-32 w-96 h-96 rounded-full bg-fmgm-green/25" />
                <span aria-hidden="true" className="absolute right-10 top-0 w-40 h-20 rounded-b-full bg-fmgm-lime/90" />
                <div className="relative max-w-7xl mx-auto px-6 md:px-12 pt-14 pb-8">
                    {footer.contactInfo && (
                        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 pb-12 border-b border-white/15">
                            <div className="min-w-0">
                                <p className="text-sm uppercase tracking-[0.2em] text-fmgm-lime mb-4">{footer.contactInfo.title}</p>
                                <a
                                    href={`mailto:${footer.contactInfo.email}`}
                                    className="group inline-flex items-center gap-4 font-serif text-3xl md:text-5xl font-semibold tracking-tight text-white hover:text-fmgm-lime transition-colors"
                                >
                                    <span className="break-all">{footer.contactInfo.email}</span>
                                    <span className="shrink-0 w-12 h-12 md:w-16 md:h-16 rounded-full bg-fmgm-lime text-fmgm-blue flex items-center justify-center transition-transform group-hover:rotate-45">
                                        <ArrowUpRightIcon className="w-6 h-6 md:w-7 md:h-7" />
                                    </span>
                                </a>
                            </div>
                            {footer.networks && footer.networks.length > 0 && (
                                <div className="flex gap-3">
                                    {footer.networks.map((network: Network) => (
                                        <a
                                            key={network.id}
                                            href={network.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="w-12 h-12 rounded-full bg-white/10 hover:bg-white/25 text-white transition-colors flex items-center justify-center"
                                            title={network.text || network.type}
                                        >
                                            <NetworkIcon network={network} />
                                        </a>
                                    ))}
                                </div>
                            )}
                        </div>
                    )}

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-10 py-10">
                        {footer.legalInfo && (
                            <div className="space-y-4">
                                <h3 className="font-serif text-xl font-semibold text-fmgm-lime">{footer.legalInfo.title}</h3>
                                <ul className="space-y-2">
                                    {footer.legalInfo.links?.map((link: FooterLink) => (
                                        <li key={link.id}>
                                            <SmartLink to={link.url} className="text-white/70 hover:text-fmgm-lime transition-colors text-sm">
                                                {link.text}
                                            </SmartLink>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}

                        {footer.contactInfo?.phone && (
                            <div className="space-y-4">
                                <h3 className="font-serif text-xl font-semibold text-fmgm-lime">Llámanos</h3>
                                <a href={`tel:${footer.contactInfo.phone}`} className="inline-flex items-center gap-3 text-white hover:text-fmgm-lime transition-colors">
                                    <span className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
                                        <PhoneIcon className="w-5 h-5 text-fmgm-lime" />
                                    </span>
                                    <span>{footer.contactInfo.phone}</span>
                                </a>
                            </div>
                        )}

                        {footer.icon && footer.icon.length > 0 && (
                            <div className="flex md:justify-end items-center gap-4">
                                {footer.icon.map((icon, index) => (
                                    <div key={icon.id} className={index === 0 ? "w-20 h-20" : "w-12 h-12"}>
                                        <img
                                            src={`${import.meta.env.VITE_API_URL}${icon.url}`}
                                            alt={icon.alt || 'Icon'}
                                            className="w-full h-full object-contain"
                                            loading="lazy"
                                        />
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    <div className="pt-6 border-t border-white/15 flex flex-col md:flex-row md:items-center md:justify-between gap-4 text-sm">
                        <p className="text-white/60">{footer.copyright}</p>
                        <div className="flex flex-wrap gap-x-6 gap-y-2">
                            {footer.politicaDatos && (
                                <a href={`${import.meta.env.VITE_API_URL}${footer.politicaDatos.url}`} download={footer.politicaDatos.name} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-white/70 hover:text-fmgm-lime transition-colors">
                                    <ArrowDownTrayIcon className="w-4 h-4" />
                                    Política de tratamiento de datos
                                </a>
                            )}
                            {footer.autorizacionDatos && (
                                <a href={`${import.meta.env.VITE_API_URL}${footer.autorizacionDatos.url}`} download={footer.autorizacionDatos.name} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-white/70 hover:text-fmgm-lime transition-colors">
                                    <ArrowDownTrayIcon className="w-4 h-4" />
                                    Autorización para el tratamiento de datos
                                </a>
                            )}
                            {footer.esalUrl && (
                                <a href={footer.esalUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-white/70 hover:text-fmgm-lime transition-colors">
                                    <ArrowTopRightOnSquareIcon className="w-4 h-4" />
                                    {footer.esalLabel ?? 'Actualización en ESAL'}
                                </a>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}
