import type { FormularioEmbebido as FormularioEmbebidoType } from "@interfaces/home";

interface Props {
    component: FormularioEmbebidoType;
}

export const FormularioEmbebido = ({ component }: Props) => {
    const altura = component.altura ?? 600;

    return (
        <section
            id={component.anchorId || undefined}
            className="w-full py-12 scroll-mt-20"
        >
            {component.titulo && (
                <h2 className="text-3xl font-bold text-fmgm-blue mb-8 text-center">
                    {component.titulo}
                </h2>
            )}
            <div className="w-full rounded-xl overflow-hidden border border-fmgm-green/20 shadow-sm">
                <iframe
                    src={component.url}
                    width="100%"
                    height={altura}
                    frameBorder="0"
                    marginHeight={0}
                    marginWidth={0}
                    title={component.titulo ?? "Formulario"}
                    className="block w-full"
                    allow="camera; microphone; geolocation"
                >
                    Cargando formulario…
                </iframe>
            </div>
        </section>
    );
};
