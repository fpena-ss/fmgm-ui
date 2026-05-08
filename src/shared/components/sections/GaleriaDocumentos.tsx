import { DocumentArrowDownIcon } from "@heroicons/react/24/outline";
import type { GaleriaDocumentos as GaleriaDocumentosType } from "@interfaces/home";

interface Props {
    component: GaleriaDocumentosType;
}

export const GaleriaDocumentos = ({ component }: Props) => {
    const documentos = component.documentos ?? [];

    return (
        <section
            id={component.anchorId || undefined}
            className="w-full py-12 scroll-mt-20"
        >
            {component.titulo && (
                <h2 className="text-3xl font-bold text-fmgm-blue mb-8">
                    {component.titulo}
                </h2>
            )}

            {documentos.length === 0 ? (
                <p className="text-fmgm-green/60">No hay documentos disponibles.</p>
            ) : (
                <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {documentos.map((doc) => (
                        <li key={doc.id}>
                            <a
                                href={`${import.meta.env.VITE_API_URL}${doc.archivo.url}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-4 p-4 rounded-xl border-2 border-fmgm-green/30 bg-white hover:border-fmgm-lime hover:shadow-md transition-all duration-200 group"
                            >
                                <div className="shrink-0 w-12 h-12 rounded-lg bg-fmgm-blue/10 flex items-center justify-center group-hover:bg-fmgm-blue/20 transition-colors">
                                    <DocumentArrowDownIcon className="w-6 h-6 text-fmgm-blue" />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <p className="font-semibold text-fmgm-blue truncate">{doc.nombre}</p>
                                    <p className="text-xs text-fmgm-green/60 uppercase mt-0.5">
                                        {doc.archivo.ext?.replace('.', '') ?? 'archivo'}
                                    </p>
                                </div>
                                <span className="shrink-0 text-xs font-semibold text-fmgm-green group-hover:text-fmgm-lime transition-colors">
                                    Abrir
                                </span>
                            </a>
                        </li>
                    ))}
                </ul>
            )}
        </section>
    );
};
