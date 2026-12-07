import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import * as React from "react";
import { ChevronDown, ChevronLeft, X } from "lucide-react";
import { Dialog as SheetPrimitive } from "radix-ui";
import { cn } from "../../lib/utils.js";
import { Button } from "./button.js";
import { Chip, ChipGroup } from "./chip.js";
import { ScrollFade, useMoreBelow } from "./scroll-fade.js";
// Encabezado de un paso: volver (desde el paso 2), título de 18px, "Paso 2/3" y la cruz si se puede cerrar.
// Es el mismo en las hojas y en los pasos que van adentro de una caja de la página (ej: cargar un outfit).
function StepHeader({ title, onClose, onBack, step, action, className }) {
    return (_jsxs("div", { "data-slot": "step-header", className: cn("flex items-center gap-box-s", className), children: [onBack && (_jsx(Button, { variant: "outline", size: "icon-sm", "aria-label": "Volver", onClick: onBack, children: _jsx(ChevronLeft, { className: "size-4" }) })), _jsx("span", { className: "min-w-0 flex-1 truncate text-lg font-medium tracking-tight", children: title }), step && _jsxs("span", { className: "shrink-0 text-xs text-muted-foreground", children: ["Paso ", step.current, "/", step.total] }), action && _jsx("div", { className: "flex shrink-0 items-center", children: action }), onClose && (_jsx(Button, { variant: "secondary", size: "icon-sm", "aria-label": "Cerrar", onClick: onClose, children: _jsx(X, { className: "size-4" }) }))] }));
}
function SheetHeaderRow({ title, onClose, onBack, step, action }) {
    // en las hojas, con una línea divisoria de lado a lado debajo del título
    return _jsx(StepHeader, { className: "-mx-box-l border-b border-border px-box-l pb-box-m", title: title, onClose: onClose, onBack: onBack, step: step, action: action });
}
const PANEL = "flex max-w-md flex-col gap-box-m rounded-box-l bg-card p-box-l text-sm text-card-foreground shadow-lg";
function BottomSheet({ open, onOpenChange, title, children, inline, className, onBack, step, action, }) {
    if (inline) {
        if (!open)
            return null;
        return (_jsx("div", { className: "flex h-full items-end justify-center bg-overlay p-box-m", children: _jsxs("div", { className: cn(PANEL, "w-full", className), children: [_jsx(SheetHeaderRow, { title: title, onClose: () => onOpenChange(false), onBack: onBack, step: step, action: action }), children] }) }));
    }
    return (_jsx(SheetPrimitive.Root, { open: open, onOpenChange: onOpenChange, children: _jsxs(SheetPrimitive.Portal, { children: [_jsx(SheetPrimitive.Overlay, { className: "fixed inset-0 z-50 bg-overlay duration-100 supports-backdrop-filter:backdrop-blur-xs data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0" }), _jsxs(SheetPrimitive.Content, { "aria-describedby": undefined, onOpenAutoFocus: (e) => e.preventDefault(), className: cn(PANEL, "fixed inset-x-4 bottom-screen-bottom z-50 mx-auto max-h-[calc(100dvh-16px-var(--spacing-screen-bottom))] overflow-y-auto outline-none duration-200 data-open:animate-in data-open:fade-in-0 data-open:slide-in-from-bottom-10 data-closed:animate-out data-closed:fade-out-0 data-closed:slide-out-to-bottom-10", className), children: [_jsx(SheetPrimitive.Title, { asChild: true, children: _jsx("div", { children: _jsx(SheetHeaderRow, { title: title, onClose: () => onOpenChange(false), onBack: onBack, step: step, action: action }) }) }), children] })] }) }));
}
function SummaryFieldItem({ field }) {
    return (_jsxs("div", { className: cn(field.wide ? "min-w-0 basis-full" : "max-w-full"), children: [_jsx("dt", { className: "text-xs text-muted-foreground", children: field.label }), _jsx("dd", { className: "text-sm break-words", children: field.value || "—" })] }));
}
// `vertical` (de wishlist): la imagen arriba, lo más grande que entre, y los datos abajo. Ocupa todo el alto
// que le deja la hoja (que lo marca otro paso) y la foto se achica para entrar. Para el resumen antes de
// guardar algo donde la foto es lo importante (ej: un producto). La foto llena todo el ancho (`size-full`,
// contain) sobre el gris de la caja: así no quedan huecos a los costados aunque sea cuadrada.
function SheetSummary({ title, lines, fields = [], image, vertical }) {
    const content = (_jsxs(_Fragment, { children: [title && _jsx("p", { className: "text-sm font-medium", children: title }), lines?.filter(Boolean).map((l, i) => _jsx("p", { className: "text-xs text-muted-foreground", children: l }, i)), fields.length > 0 && (_jsx("dl", { className: "flex flex-wrap gap-x-box-m gap-y-box-xs", children: fields.map((f, i) => _jsx(SummaryFieldItem, { field: f }, i)) }))] }));
    return (_jsx("div", { "data-slot": "sheet-summary", className: cn("rounded-box-s bg-inset p-box-s", image && vertical && "flex min-h-0 flex-1 flex-col"), children: image && vertical ? (_jsxs("div", { className: "flex min-h-0 flex-1 flex-col gap-box-s", children: [_jsx("div", { className: "relative flex min-h-0 flex-1", children: typeof image === "string" ? _jsx("img", { src: image, alt: "", className: "size-full rounded-box-s object-contain" }) : image }), _jsx("div", { className: "flex min-w-0 flex-col gap-box-2xs", children: content })] })) : image ? (_jsxs("div", { className: "flex items-start gap-box-s", children: [_jsx("div", { className: "w-24 shrink-0", children: typeof image === "string" ? _jsx("img", { src: image, alt: "", className: "aspect-video w-full rounded-box-s bg-raised object-cover" }) : image }), _jsx("div", { className: "flex min-w-0 flex-1 flex-col gap-box-2xs", children: content })] })) : (_jsx("div", { className: "flex flex-col gap-box-2xs", children: content })) }));
}
// Confirmación: pregunta, aclaración en gris, lo que se va a borrar (opcional, ej: un SheetSummary)
// y Volver + la acción en rojo
function ConfirmSheet({ open, onOpenChange, title, question, detail, confirmLabel, onConfirm, cancelLabel = "Volver", inline, children, }) {
    return (_jsxs(BottomSheet, { open: open, onOpenChange: onOpenChange, title: title, inline: inline, children: [_jsxs("div", { className: "flex flex-col gap-box-2xs", children: [_jsx("p", { className: "text-sm", children: question }), detail && _jsx("p", { className: "text-sm text-muted-foreground", children: detail })] }), children, _jsxs("div", { className: "flex gap-box-xs", children: [_jsx(Button, { variant: "secondary", className: "flex-1", onClick: () => onOpenChange(false), children: cancelLabel }), _jsx(Button, { variant: "destructive", className: "flex-1", onClick: onConfirm, children: confirmLabel })] })] }));
}
// Filtro (diseño de wine): cada grupo es una fila que se abre, de a una. Al lado del nombre, en gris,
// lo que ya está elegido; al abrirla, chips para elegir varias. Líneas divisorias de lado a lado
// entre las filas, y Confirmar al final.
function FilterSheet({ open, onOpenChange, title = "Filtrar por", groups, value, onChange, onConfirm, confirmLabel = "Confirmar", inline, }) {
    const [openKey, setOpenKey] = React.useState(groups[0]?.key ?? null);
    const toggle = (key, option) => {
        const chosen = value[key] ?? [];
        onChange({ ...value, [key]: chosen.includes(option) ? chosen.filter((o) => o !== option) : [...chosen, option] });
    };
    return (_jsxs(BottomSheet, { open: open, onOpenChange: onOpenChange, title: title, inline: inline, children: [_jsx("div", { className: "-mx-box-l -mt-box-m", children: groups.map((g) => {
                    const chosen = value[g.key] ?? [];
                    const isOpen = openKey === g.key;
                    return (_jsxs("div", { className: "border-b border-border", children: [_jsxs("button", { type: "button", "aria-expanded": isOpen, onClick: () => setOpenKey(isOpen ? null : g.key), className: "flex w-full items-center gap-box-s px-box-l py-box-m text-left text-sm outline-none focus-visible:bg-secondary", children: [_jsxs("span", { className: "min-w-0 flex-1", children: [_jsx("span", { className: "font-medium", children: g.label }), chosen.length > 0 && _jsxs("span", { className: "text-muted-foreground", children: [" \u2014 ", chosen.join(", ")] })] }), _jsx(ChevronDown, { className: cn("size-4 shrink-0 text-muted-foreground transition-transform duration-200", isOpen && "rotate-180") })] }), isOpen && (_jsx(ChipGroup, { className: "px-box-l pb-box-m", children: g.options.map((o) => (_jsx(Chip, { selected: chosen.includes(o), onClick: () => toggle(g.key, o), children: o }, o))) }))] }, g.key));
                }) }), _jsx(Button, { className: "w-full", onClick: onConfirm, children: confirmLabel })] }));
}
// Pestañas de una hoja que miden siempre lo mismo: el alto lo pone la pestaña principal
// (`base`, ej: Info), que se dibuja siempre aunque no se vea. Las otras pestañas ocupan
// exactamente ese alto: lo de arriba (`top`, ej: sub-pestañas) queda fijo, el contenido se
// desplaza si no entra (con el degradé que avisa que hay más abajo) y los botones (`footer`)
// quedan siempre pegados abajo. Con `center` el contenido va centrado en el alto (los pasos con un
// campo de texto, ej: Link, Título).
// `sizer`: si otro caso es más alto que la pestaña principal, ese caso marca el alto de todas (se dibuja
// sin verse), así la hoja no salta cuando aparece (ej: el aviso de link repetido en el primer paso de
// bookmarks). Los botones de la pestaña principal quedan abajo de todo.
// `fit`: el contenido no se desplaza; ocupa justo el alto y lo que se puede achicar se achica (ej: al
// dictar un gasto en pay, el micrófono se achica a medida que aparecen los datos que reconoce).
function SheetPanels({ base, showBase, top, footer, center, sizer, fit, children, }) {
    const buttons = footer && _jsx("div", { className: "flex gap-box-xs *:flex-1", children: footer });
    return (_jsxs("div", { "data-slot": "sheet-panels", className: "relative grid grid-cols-[minmax(0,1fr)]", children: [_jsx("div", { className: cn("col-start-1 row-start-1 flex flex-col gap-box-m", sizer && "[&>:last-child]:mt-auto", !showBase && "invisible"), children: base }), sizer && (_jsxs("div", { "aria-hidden": true, inert: true, className: "invisible col-start-1 row-start-1 flex flex-col gap-box-m", children: [top, _jsx("div", { className: "flex flex-col gap-box-m", children: sizer }), buttons || _jsx("div", { className: "flex", children: _jsx(Button, { tabIndex: -1, children: "\u00A0" }) })] })), !showBase && (_jsxs("div", { className: "absolute inset-0 flex flex-col gap-box-m", children: [top, fit ? _jsx("div", { className: "flex min-h-0 flex-1 flex-col gap-box-m overflow-hidden", children: children }) : _jsx(PanelScroll, { center: center, children: children }), buttons] }))] }));
}
// La zona que se desplaza de una pestaña, con el degradé abajo mientras quede más por ver.
// 4px de aire arriba y abajo para que no se corte el borde de foco de los campos.
function PanelScroll({ center, children }) {
    const more = useMoreBelow();
    return (_jsxs("div", { className: "relative -mx-box-l -my-box-2xs min-h-0 flex-1", children: [_jsx("div", { ref: more.ref, onScroll: more.onScroll, className: "flex h-full flex-col overflow-y-auto px-box-l py-box-2xs", children: _jsx("div", { className: cn("flex flex-col gap-box-m", center && "my-auto"), children: children }) }), _jsx(ScrollFade, { show: more.show })] }));
}
export { BottomSheet, ConfirmSheet, FilterSheet, SheetPanels, SheetSummary, StepHeader };
