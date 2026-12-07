import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import * as React from "react";
import { ChevronDown, ChevronRight } from "lucide-react";
import { cn } from "../../lib/utils.js";
// Fila que se abre: va adentro de una caja, una abajo de la otra, con una línea entre fila y fila (el mismo
// estilo que la lista que se edita). Al tocarla, lo de adentro aparece abajo, corrido 16px a la derecha
// por cada nivel; el tercer nivel va en gris. Los montos de la derecha quedan todos en una misma columna
// (las filas que no se abren guardan el lugar de la flecha).
// Sin `children` la fila no se abre y no muestra la flecha.
// Con `onClick`, la fila no se abre: te lleva a otro lado (ej: editar un dato) y muestra la flecha › . Ahí `right`
// es el valor actual en gris (se corta con … si es largo) y `media` una miniatura antes de la flecha (ej: la foto
// del producto). Así se arma la lista para editar algo ya cargado (ej: editar un producto de wishlist).
// En qué nivel está la fila (0 = la de afuera): lo sabe sola por estar adentro de otra
const Level = React.createContext(0);
// El borde de la fila lo marca la caja (ExpandList): 16px en una caja, 20px en una hoja (como el título).
// Sin ExpandList, 16px.
const INDENT = [
    "pl-[var(--row-px,var(--spacing-box-m))]",
    "pl-[calc(var(--row-px,var(--spacing-box-m))+var(--spacing-box-m))]",
    "pl-[calc(var(--row-px,var(--spacing-box-m))+var(--spacing-box-m)*2)]",
    "pl-[calc(var(--row-px,var(--spacing-box-m))+var(--spacing-box-m)*3)]",
];
const indent = (level) => INDENT[Math.min(level, INDENT.length - 1)];
const ROW = "flex w-full items-center gap-box-s py-box-s pr-[var(--row-px,var(--spacing-box-m))] text-left text-sm";
// La caja de las filas: blanca con las puntas redondas, o con `flush` adentro de una hoja, de lado a lado
// (las líneas llegan a los bordes y el texto queda alineado con el título de la hoja), igual que la lista
// que se edita.
export function ExpandList({ flush, className, children }) {
    return (_jsx("div", { "data-slot": "expand-list", className: cn(flush ? "-mx-box-l [--row-px:var(--spacing-box-l)]" : "overflow-hidden rounded-box-l bg-card [--row-px:var(--spacing-box-m)]", className), children: children }));
}
function RowText({ level, title, sub }) {
    return (_jsxs("div", { className: "min-w-0 flex-1", children: [_jsx("div", { className: cn("truncate", level === 0 && "font-medium", level >= 2 && "text-muted-foreground"), children: title }), sub && _jsx("div", { className: "mt-box-3xs text-xs text-muted-foreground", children: sub })] }));
}
export function ExpandRow({ title, sub, right, media, onClick, children, defaultOpen = false, className, }) {
    const level = React.useContext(Level);
    const [open, setOpen] = React.useState(defaultOpen);
    const canOpen = !onClick && children != null && children !== false;
    if (onClick) {
        return (_jsx("div", { "data-slot": "expand-row", className: cn("border-b border-border last:border-b-0", className), children: _jsxs("button", { type: "button", onClick: onClick, className: cn(ROW, indent(level), "outline-none hover:bg-secondary focus-visible:bg-secondary"), children: [_jsx("div", { className: cn("shrink-0", level === 0 && "font-medium"), children: title }), _jsx("div", { className: "w-0 min-w-0 flex-1 truncate text-right text-muted-foreground", children: right }), media && _jsx("div", { className: "shrink-0", children: media }), _jsx(ChevronRight, { className: "size-4 shrink-0 text-muted-foreground" })] }) }));
    }
    return (_jsxs("div", { "data-slot": "expand-row", className: cn("border-b border-border last:border-b-0", className), children: [_jsxs("button", { type: "button", "aria-expanded": canOpen ? open : undefined, disabled: !canOpen, onClick: () => setOpen((o) => !o), className: cn(ROW, indent(level), "outline-none focus-visible:bg-secondary disabled:cursor-default"), children: [_jsx(RowText, { level: level, title: title, sub: sub }), right && _jsx("div", { className: "shrink-0 text-right", children: right }), canOpen ? (_jsx(ChevronDown, { className: cn("size-4 shrink-0 text-muted-foreground transition-transform duration-200", open && "rotate-180") })) : (_jsx("span", { className: "w-4 shrink-0" }))] }), canOpen && open && (_jsx("div", { "data-slot": "expand-row-detail", className: "border-t border-border", children: _jsx(Level.Provider, { value: level + 1, children: children }) }))] }));
}
// Una línea simple de adentro: texto a la izquierda y monto a la derecha.
export function ExpandRowItem({ label, sub, value }) {
    const level = React.useContext(Level);
    return (_jsxs("div", { "data-slot": "expand-row-item", className: cn(ROW, indent(level), "border-b border-border last:border-b-0"), children: [_jsx(RowText, { level: level, title: label, sub: sub }), _jsx("div", { className: "shrink-0 font-medium text-muted-foreground", children: value }), _jsx("span", { className: "w-4 shrink-0" })] }));
}
