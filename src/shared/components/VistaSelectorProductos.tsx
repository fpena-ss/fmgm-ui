import type { VistaProductos } from "@interfaces/home";

interface Props {
    vista: VistaProductos;
    onChange: (vista: VistaProductos) => void;
}

const opciones: { value: VistaProductos; label: string; icon: React.ReactNode }[] = [
    {
        value: 'grid',
        label: 'Cuadrícula',
        icon: (
            <svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
                <path d="M3 3h6v6H3V3zm0 8h6v6H3v-6zm8-8h6v6h-6V3zm0 8h6v6h-6v-6z" />
            </svg>
        ),
    },
    {
        value: 'compacto',
        label: 'Compacto',
        icon: (
            <svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
                <path d="M2 3h4v4H2V3zm0 5h4v4H2V8zm0 5h4v4H2v-4zm5-10h4v4H7V3zm0 5h4v4H7V8zm0 5h4v4H7v-4zm5-10h4v4h-4V3zm0 5h4v4h-4V8zm0 5h4v4h-4v-4z" />
            </svg>
        ),
    },
    {
        value: 'lista',
        label: 'Lista',
        icon: (
            <svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
                <path fillRule="evenodd" d="M3 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
            </svg>
        ),
    },
];

export const VistaSelectorProductos = ({ vista, onChange }: Props) => (
    <div className="flex items-center gap-1 bg-white rounded-full p-1 shadow-sm border border-fmgm-blue/10">
        {opciones.map((op) => (
            <button
                key={op.value}
                onClick={() => onChange(op.value)}
                title={op.label}
                aria-label={op.label}
                className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-sm font-medium transition-all ${
                    vista === op.value
                        ? 'bg-white text-fmgm-blue shadow-sm'
                        : 'text-fmgm-blue/50 hover:text-fmgm-blue'
                }`}
            >
                {op.icon}
                <span className="hidden sm:inline">{op.label}</span>
            </button>
        ))}
    </div>
);
