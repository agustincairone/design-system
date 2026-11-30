import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import * as React from "react";
import { ClipboardPaste, Minus, Plus } from "lucide-react";
import { cn } from "../../lib/utils.js";
import { Button } from "./button.js";
import { ProductPhoto } from "../cards/product-card.js";
// Caja para pegar una imagen (de wishlist, con el diseño de la imagen de wine): gris un tono más oscuro
// (`inset`), ocupa todo el lugar que le den (en una hoja, con `fit` en SheetPanels; si es el paso que marca
// el alto, un `sizer` cuadrado: así la caja queda cuadrada como la foto de la ficha). "Pegar otra" y − +
// en blanco (`card`).
// - Vacía: ícono, qué hacer y el botón Pegar imagen, todo adentro.
// - Con imagen: la imagen entera con el zoom, y abajo en una sola línea "Pegar otra" a la izquierda
//   y − + del zoom a la derecha (de a 5%, entre 50% y 200%).
// La app lee lo copiado (onPaste) y escucha ⌘V; la caja solo muestra.
export function ImagePasteBox({ src, zoom = 1, onZoomChange, onPaste, message, actions, min = 0.5, max = 2, step = 0.05, emptyTitle = "Pegá la imagen", emptyText = "Copiala y pegala acá", pasteLabel = "Pegar imagen", pasteAgainLabel = "Pegar otra", className, }) {
    const setZoom = (z) => onZoomChange?.(Math.min(max, Math.max(min, Math.round(z * 100) / 100)));
    return (_jsx("div", { "data-slot": "image-paste-box", className: cn("relative min-h-0 w-full flex-1 overflow-hidden rounded-box-s", src ? "bg-white" : "bg-inset", className), children: src ? (_jsxs(_Fragment, { children: [_jsx(ProductPhoto, { src: src, zoom: zoom, bare: true, className: "absolute inset-0" }), (actions || message) && (_jsxs("div", { className: "absolute inset-x-box-xs top-box-xs flex flex-col items-end gap-box-2xs", children: [actions, message && _jsx("span", { className: "w-full text-center text-xs text-stone-500", children: message })] })), _jsxs("div", { className: "absolute inset-x-box-xs bottom-box-xs flex items-center justify-between gap-box-xs", children: [_jsxs(Button, { type: "button", variant: "card", className: "bg-white text-stone-900 shadow-sm ring-1 ring-stone-900/10", size: "sm", onClick: onPaste, children: [_jsx(ClipboardPaste, {}), " ", pasteAgainLabel] }), onZoomChange && (_jsxs("div", { className: "flex items-center gap-box-2xs", children: [_jsx(Button, { type: "button", variant: "card", className: "bg-white text-stone-900 shadow-sm ring-1 ring-stone-900/10", size: "icon-sm", "aria-label": "Alejar", disabled: zoom <= min, onClick: () => setZoom(zoom - step), children: _jsx(Minus, {}) }), _jsx(Button, { type: "button", variant: "card", className: "bg-white text-stone-900 shadow-sm ring-1 ring-stone-900/10", size: "icon-sm", "aria-label": "Acercar", disabled: zoom >= max, onClick: () => setZoom(zoom + step), children: _jsx(Plus, {}) })] }))] })] })) : (_jsxs("div", { className: "absolute inset-0 flex flex-col items-center justify-center gap-box-s p-box-m text-center", children: [_jsx(ClipboardPaste, { "aria-hidden": true, strokeWidth: 1.5, className: "size-10 text-muted-foreground" }), _jsxs("div", { className: "flex flex-col gap-box-2xs", children: [_jsx("span", { className: "text-sm font-medium", children: emptyTitle }), _jsx("span", { className: "text-xs text-muted-foreground", children: emptyText })] }), _jsxs(Button, { type: "button", onClick: onPaste, children: [_jsx(ClipboardPaste, {}), " ", pasteLabel] }), message && _jsx("span", { className: "text-xs text-muted-foreground", children: message })] })) }));
}
