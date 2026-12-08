import { jsx as _jsx } from "react/jsx-runtime";
import { cn } from "../../lib/utils.js";
// Mientras se trae algo adentro de una pantalla (ej: los gastos de un grupo): el mismo círculo que gira de la
// pantalla de carga, centrado y con aire, sin texto ("Cargando..." no se muestra nunca). Aparece recién a los
// 0,3 s, así si llega rápido no parpadea. Para cuando abre la app, la pantalla de carga (splash).
export function Loading({ className, label = "Cargando" }) {
    return (_jsx("div", { "data-slot": "loading", role: "status", "aria-label": label, className: cn("flex items-center justify-center py-section opacity-0 animate-[ds-loading-in_.3s_.3s_forwards]", className), children: _jsx("span", { className: "size-6 animate-spin rounded-full border-2 border-input border-t-muted-foreground motion-reduce:animate-[spin_2.4s_linear_infinite]" }) }));
}
