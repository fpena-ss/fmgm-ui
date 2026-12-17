import type { BlocksContent } from "@strapi/blocks-react-renderer";
import type { BodyComponent, Estilo } from "@interfaces/home";
import { DynamicZone } from "@shared/components/sections/DynamicZone";

/**
 * Página de prueba: muestra los componentes nuevos con datos de ejemplo,
 * pasando por el mismo DynamicZone que usa el sitio real.
 * Las imágenes salen de la biblioteca de medios de Strapi.
 */

const img = (id: number, url: string, mime = "image/jpeg") => ({ id: String(id), url, mime });

const IMG = {
    comunidad: img(41, "/uploads/COMUNIDAD_CORTEPAZ_4be8bb8e28.JPG"),
    panoramica: img(5, "/uploads/curso_Energias_renovables_2_peq_min_1440x700_363275e198.jpg"),
    campo: img(37, "/uploads/1660013586794_318806b569.jpg"),
    energia: img(6, "/uploads/energias_limpias_renovables_fb484bf46d.jpg"),
    cacaoteras: img(43, "/uploads/mujeres_cacaoteras_2_412129aa99.jpg"),
};

const p = (text: string): BlocksContent => [{ type: "paragraph", children: [{ type: "text", text }] }] as BlocksContent;

let n = 0;
const id = () => ++n;

const guia = (titulo: string, texto: string): BodyComponent => ({
    __component: "sections.section",
    id: id(),
    title: titulo,
    text: p(texto),
    images: [],
    imagesPosition: "Right",
    links: null,
    estilo: { fondo: "color", colorFondo: "#eef2f0", espaciadoSuperior: "pequeno", espaciadoInferior: "pequeno" },
});

const section = (title: string | null, texto: string, estilo?: Estilo, extra: Partial<Extract<BodyComponent, { __component: "sections.section" }>> = {}): BodyComponent => ({
    __component: "sections.section",
    id: id(),
    title,
    text: p(texto),
    images: [],
    imagesPosition: "Right",
    links: null,
    estilo,
    ...extra,
});

const LOREM =
    "Llevamos energía limpia y conectividad a comunidades rurales de Colombia, con proyectos que transforman la vida de las familias y fortalecen el territorio.";

const components: BodyComponent[] = [
    // ---------- 1. Banner ----------
    guia("1. Banner de ancho completo", "Ocupa todo el ancho de la ventana aunque la página tenga márgenes. Variantes: altura media con texto encima y oscurecimiento."),
    {
        __component: "sections.banner",
        id: id(),
        imagen: IMG.comunidad,
        altura: "media",
        oscurecer: "medio",
        titulo: "Energía para todas las comunidades",
        texto: p("Banner de altura media, oscurecido, con título y texto sobre la imagen."),
    },
    guia("Banner sin texto y con altura automática", "Respeta la proporción original de la imagen (ideal para fotos horizontales, pto. 22)."),
    { __component: "sections.banner", id: id(), imagen: IMG.panoramica, altura: "auto" },
    guia("Banner de altura baja con título", "Franja delgada con un título corto y oscurecimiento suave."),
    {
        __component: "sections.banner",
        id: id(),
        imagen: IMG.campo,
        altura: "baja",
        oscurecer: "suave",
        titulo: "Territorios que se encienden",
    },

    // ---------- 2. Cifras ----------
    guia("2. Cifras en cuadrícula", "Valor + etiqueta, en 2, 3 o 4 columnas. Aquí con fondo de color y curva arriba."),
    {
        __component: "sections.cifras",
        id: id(),
        titulo: "Nuestro impacto",
        columnas: "tres",
        items: [
            { id: 1, valor: "+5.000", etiqueta: "Personas beneficiadas" },
            { id: 2, valor: "120", etiqueta: "Proyectos ejecutados" },
            { id: 3, valor: "14", etiqueta: "Departamentos" },
        ],
        estilo: { fondo: "curva", colorFondo: "#377964", colorTexto: "#ffffff", espaciadoInferior: "grande" },
    },
    {
        __component: "sections.cifras",
        id: id(),
        titulo: "Cuatro columnas, sin fondo",
        columnas: "cuatro",
        items: [
            { id: 1, valor: "13", etiqueta: "Años de trabajo" },
            { id: 2, valor: "48", etiqueta: "Comunidades" },
            { id: 3, valor: "320", etiqueta: "Paneles instalados" },
            { id: 4, valor: "98%", etiqueta: "Satisfacción" },
        ],
    },

    // ---------- 3. Estilo ----------
    guia("3. Opciones de estilo en cualquier bloque", "Fondo (blanco, color o curva), color y tamaño del texto, alineación y espaciado. Se configuran en el campo «Estilo» de cada bloque."),
    section("Texto centrado, grande y con color", LOREM, {
        alineacionTexto: "centro",
        tamanoTexto: "grande",
        colorTexto: "#377964",
    }),
    section("Texto alineado a la derecha, tamaño muy grande", LOREM, {
        alineacionTexto: "derecha",
        tamanoTexto: "muy_grande",
    }),
    section("Texto pequeño alineado a la izquierda", LOREM, {
        alineacionTexto: "izquierda",
        tamanoTexto: "pequeno",
    }),
    section("Fondo de color a todo el ancho", LOREM, { fondo: "color", colorFondo: "#e1e049", colorTexto: "#002432", alineacionTexto: "centro" }),
    section("Fondo con curva (estilo selcofoundation)", LOREM, {
        fondo: "curva",
        colorFondo: "#6b4a2f",
        colorTexto: "#ffffff",
        alineacionTexto: "centro",
        espaciadoInferior: "grande",
    }),
    section("Fondo blanco explícito", LOREM, { fondo: "blanco", alineacionTexto: "centro" }),

    // ---------- 4. Título opcional y enlaces ----------
    guia("4. Título opcional y enlaces", "El título ya no es obligatorio (pto. 18) y los enlaces externos, correos y anclas responden al clic (pto. 15)."),
    section(null, "Esta sección no tiene título: no se pinta un encabezado vacío.", { alineacionTexto: "centro" }),
    section("Enlace externo", "Botón que abre un sitio externo.", { alineacionTexto: "centro" }, { links: { id: 1, type: "Button", text: "Ir a MGM Ingeniería", url: "https://www.mgmingenieriayproyectos.com/" } }),
    section("Correo", "Enlace de correo electrónico.", { alineacionTexto: "centro" }, { links: { id: 2, type: "Link", text: "comunicaciones@fundacionmgm.org", url: "mailto:comunicaciones@fundacionmgm.org" } }),
    section("Página interna", "Enlace a una página del sitio.", { alineacionTexto: "centro" }, { links: { id: 3, type: "Button", text: "Ir a Donaciones", url: "p/donaciones" } }),

    // ---------- 5. Combinación ----------
    guia("5. Combinación con imágenes", "Sección con imagen a la izquierda sobre fondo de color, y espaciado superior reducido."),
    section("Imagen y texto sobre fondo de color", LOREM, { fondo: "color", colorFondo: "#eef2f0", espaciadoSuperior: "ninguno", espaciadoInferior: "pequeno" }, {
        images: [IMG.cacaoteras],
        imagesPosition: "Left",
    }),
    { __component: "sections.banner", id: id(), imagen: IMG.energia, altura: "media", oscurecer: "fuerte", titulo: "Cierre con banner", texto: p("Un banner también puede cerrar la página.") },
];

export const DemoComponentes = () => (
    <div className="w-full">
        <div className="bg-fmgm-blue py-16 px-6 text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-fmgm-lime">Demo de componentes</h1>
            <p className="text-fmgm-green mt-3">Página de prueba: datos de ejemplo, componentes reales.</p>
        </div>
        <div className="max-w-7xl mx-auto px-6 py-12">
            <DynamicZone components={components} />
        </div>
    </div>
);
