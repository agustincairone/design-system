import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import * as React from "react";
import { ChevronDown, Plus } from "lucide-react";
import { cn } from "../../lib/utils.js";
const DOT = "calc((100cqw - 36 * var(--spacing-box-3xs)) / 37)";
function Dots({ n, total, color, label }) {
    const text = `${label}: ${n} de ${total}`;
    return (_jsxs("div", { className: "flex min-w-0 items-center gap-box-xs", children: [_jsx("div", { className: "flex min-w-0 flex-wrap gap-box-3xs", role: "img", "aria-label": text, title: text, children: Array.from({ length: n }, (_, k) => (_jsx("span", { className: cn("aspect-square shrink-0 rounded-full", !color && "bg-brand"), style: { width: DOT, background: color } }, k))) }), _jsxs("span", { className: "shrink-0 text-xs whitespace-nowrap tabular-nums", children: [_jsxs("b", { className: "font-semibold", children: [total ? Math.round((n / total) * 100) : 0, "%"] }), _jsxs("span", { className: "text-muted-foreground", children: [" \u00B7 ", n] })] })] }));
}
export function DotList({ items, total, color, labelWidth = "8rem", className, }) {
    const [open, setOpen] = React.useState(null);
    const cols = { gridTemplateColumns: `${labelWidth} 1fr` };
    return (_jsx("div", { "data-slot": "dot-list", className: cn("@container flex flex-col", className), children: items.map((it) => {
            const Icon = it.icon;
            const subs = it.sub ?? [];
            const isOpen = open === it.label && subs.length > 0;
            const name = (_jsxs(_Fragment, { children: [Icon && _jsx(Icon, { className: "size-4 shrink-0 text-muted-foreground", strokeWidth: 1.75 }), _jsx("span", { className: "truncate", title: it.label, children: it.label })] }));
            return (_jsxs("div", { className: "flex flex-col", children: [_jsxs("div", { className: "grid items-center gap-box-s py-box-2xs text-sm", style: cols, children: [subs.length > 0 ? (_jsxs("button", { type: "button", onClick: () => setOpen(isOpen ? null : it.label), "aria-expanded": isOpen, className: "flex min-w-0 items-center gap-box-2xs rounded-box-s text-left outline-none focus-visible:ring-3 focus-visible:ring-ring", children: [name, _jsx(ChevronDown, { className: cn("size-4 shrink-0 text-muted-foreground transition-transform", isOpen && "rotate-180") })] })) : (_jsx("span", { className: "flex min-w-0 items-center gap-box-2xs", children: name })), _jsx(Dots, { n: it.n, total: total, color: color, label: it.label })] }), isOpen && subs.map((x) => {
                        const Other = x.icon;
                        return (_jsxs("div", { className: "grid items-center gap-box-s py-box-2xs pl-box-m text-sm text-muted-foreground", style: cols, children: [_jsxs("span", { className: "flex min-w-0 items-center gap-box-2xs", title: `${it.label} + ${x.label}`, children: [_jsx(Plus, { className: "size-3 shrink-0", "aria-hidden": true }), Other && _jsx(Other, { className: "size-4 shrink-0", strokeWidth: 1.75 }), _jsx("span", { className: "min-w-0 break-words", children: x.label })] }), _jsx("span", { className: "-ml-box-m", children: _jsx(Dots, { n: x.n, total: total, color: color, label: `${it.label} y ${x.label} juntos` }) })] }, x.label));
                    })] }, it.label));
        }) }));
}
