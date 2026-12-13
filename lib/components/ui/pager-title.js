import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import * as React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "../../lib/utils.js";
import { Button } from "./button.js";
// Un título con una flechita a cada lado (sin círculo) para pasar al anterior y al siguiente (de mood: el día
// abierto en "¿Cómo viene tu año?", por si tocaste el de al lado). Va como `title` de una hoja, así entra al lado de
// los botones: por eso las flechas son chicas y el texto, de 16px. Sin `onNext` (o con `nextDisabled`), la de la
// derecha queda apagada (ej: después de hoy).
export function PagerTitle({ children, onPrev, onNext, prevDisabled, nextDisabled, prevLabel = "Anterior", nextLabel = "Siguiente", title, className, }) {
    return (_jsxs("span", { "data-slot": "pager-title", className: cn("flex items-center gap-box-3xs", className), children: [_jsx(Button, { variant: "ghost", size: "icon-xs", className: "size-4", "aria-label": prevLabel, disabled: prevDisabled || !onPrev, onClick: onPrev, children: _jsx(ChevronLeft, { className: "size-4" }) }), _jsx("span", { className: "truncate text-base tabular-nums", title: title, children: children }), _jsx(Button, { variant: "ghost", size: "icon-xs", className: "size-4", "aria-label": nextLabel, disabled: nextDisabled || !onNext, onClick: onNext, children: _jsx(ChevronRight, { className: "size-4" }) })] }));
}
