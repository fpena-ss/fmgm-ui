import { createFileRoute } from '@tanstack/react-router';
import { LineaProyectos } from '@features/lineas/components/LineaProyectos';

export const Route = createFileRoute('/lineas/$slug')({
    component: LineaProyectosPage,
});

function LineaProyectosPage() {
    const { slug } = Route.useParams();
    return <LineaProyectos slug={slug} />;
}
