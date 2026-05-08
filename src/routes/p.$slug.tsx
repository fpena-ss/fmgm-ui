import { createFileRoute } from '@tanstack/react-router';
import { PaginaGenerica } from '@features/paginas/components/PaginaGenerica';

export const Route = createFileRoute('/p/$slug')({
    component: PaginaGenericaPage,
});

function PaginaGenericaPage() {
    const { slug } = Route.useParams();
    return <PaginaGenerica slug={slug} />;
}
