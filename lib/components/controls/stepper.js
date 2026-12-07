import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import * as React from "react";
import { Minus, Plus } from "lucide-react";
import { cn } from "../../lib/utils.js";
import { Button } from "../ui/button.js";
// Stepper: − valor +. Dos variantes:
// - default: para cantidades chicas (repeticiones, compases, cantidad). Una píldora de 40px, fondo blanco,
//   borde gris, − y + siempre del color de la app.
// - photo: para ir encima de una foto (en la caja para pegar de wishlist), del tamaño de ese módulo: botones
//   de 28px separados, del gris que va encima de la caja (`raised`), sin sombra. El valor es opcional
//   (`showValue={false}`: el zoom no lo muestra; "sacar fondo" muestra 10%, 20%...). `children` va al final
//   (ej: un botón para cancelar).
const round = (v) => Math.round(v * 1000) / 1000;
export function Stepper({ value, min = -Infinity, max = Infinity, step = 1, format = String, onChange, label, variant = "default", showValue = true, decreaseLabel = "Menos", increaseLabel = "Más", children, className, }) {
    const canDecrease = round(value - step) >= min;
    const canIncrease = round(value + step) <= max;
    const decrease = () => onChange(Math.max(min, round(value - step)));
    const increase = () => onChange(Math.min(max, round(value + step)));
    if (variant === "photo") {
        return (_jsxs("div", { "data-slot": "stepper", role: "group", "aria-label": label, className: cn("flex items-center gap-box-2xs", className), children: [_jsx(Button, { type: "button", variant: "raised", size: "icon-sm", "aria-label": decreaseLabel, disabled: !canDecrease, onClick: decrease, children: _jsx(Minus, {}) }), showValue && (_jsx("span", { className: "inline-flex h-7 min-w-12 items-center justify-center rounded-full bg-raised px-box-xs text-xs font-medium tabular-nums", "aria-live": "polite", children: format(value) })), _jsx(Button, { type: "button", variant: "raised", size: "icon-sm", "aria-label": increaseLabel, disabled: !canIncrease, onClick: increase, children: _jsx(Plus, {}) }), children] }));
    }
    const btn = "grid size-10 place-items-center rounded-full text-brand transition-colors outline-none hover:text-brand-strong focus-visible:text-brand-strong active:text-brand-strong disabled:pointer-events-none disabled:opacity-30 [&_svg]:size-3";
    return (_jsxs("div", { "data-slot": "stepper", role: "group", "aria-label": label, className: cn("inline-flex h-10 items-center rounded-full border border-input bg-card", className), children: [_jsx("button", { type: "button", className: btn, "aria-label": decreaseLabel, disabled: !canDecrease, onClick: decrease, children: _jsx(Minus, {}) }), showValue && (_jsx("span", { className: "live-number min-w-6 text-center text-muted-foreground", "aria-live": "polite", children: format(value) })), _jsx("button", { type: "button", className: btn, "aria-label": increaseLabel, disabled: !canIncrease, onClick: increase, children: _jsx(Plus, {}) }), children] }));
}
