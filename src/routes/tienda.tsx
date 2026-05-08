import { createFileRoute } from '@tanstack/react-router';
import { Tienda } from '@features/tienda/components/Tienda';

export const Route = createFileRoute('/tienda')({
    component: Tienda,
});
