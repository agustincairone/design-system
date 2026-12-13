import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import * as React from "react";
import { cn } from "../../lib/utils.js";
// Botón grande de una opción, para los pasos de una carga (de mood: "¿Qué sentís?", "¿Cuándo fue?"): gris, con el
// nombre abajo a la izquierda y el ícono arriba a la derecha; con `hint`, una frase corta en gris debajo del nombre.
// Llena su lugar: ponelos en una grilla y la grilla decide la forma. En mosaico (grid-cols-3 o grid-cols-2) o en
// lista, una por fila a todo el ancho (cuando son pocas y llevan `hint`, ej: "¿Qué tan fuerte?"); en los dos casos
// con gap-box-2xs. Elegida se pinta del color de la app o de `color` (con el texto en `ink`).
// Sin `icon` es una fila simple y lo de adentro va como venga (ej: el puntaje con su carita y su número).
export function OptionTile({ selected, icon: Icon, hint, color, ink = "white", children, className, style, ...props }) {
    const painted = selected && color ? { background: color, color: ink } : undefined;
    return (_jsxs("button", { type: "button", "data-slot": "option-tile", "aria-pressed": !!selected, style: { ...style, ...painted }, className: cn("relative flex rounded-box-s text-left transition-colors outline-none select-none focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98]", Icon ? "flex-col items-start justify-end gap-box-3xs p-box-s pt-box-xl" : "items-center px-box-s py-box-xs text-sm font-medium", selected ? (color ? "" : "bg-brand text-brand-foreground") : "bg-inset text-foreground hover:bg-card-hover", className), ...props, children: [Icon && _jsx(Icon, { "aria-hidden": true, className: cn("absolute top-box-s right-box-s size-5", !selected && "text-muted-foreground"), strokeWidth: 1.75 }), Icon ? _jsx("span", { className: "max-w-full text-sm leading-tight font-medium break-words hyphens-auto", children: children }) : children, hint && _jsx("span", { className: cn("text-xs font-normal", selected ? "opacity-80" : "text-muted-foreground"), children: hint })] }));
}
