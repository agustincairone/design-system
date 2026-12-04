import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import * as React from "react";
import { ExternalLink, Image as ImageIcon, Info, Pencil, ScanSearch, Trash2 } from "lucide-react";
import { cn } from "../../lib/utils.js";
import { Button } from "../ui/button.js";
import { LinkCategory, domainOf } from "./link-card.js";
const DEFAULT_NOTE = "sin impuestos ni envío";
const noteOf = (price) => (price?.abroad ? price.note || DEFAULT_NOTE : "");
const MONTHS = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];
// Redondeado (es aproximado): a mil desde $10.000, a cien abajo de eso
const roundPrice = (n) => Math.round(n / (n >= 10000 ? 1000 : 100)) * (n >= 10000 ? 1000 : 100);
const pesos = (n) => "$" + roundPrice(n).toLocaleString("es-AR", { maximumFractionDigits: 0 });
/** "$80.000 – $95.000" o "$80.000" si es uno solo. Vacío si no hay precio */
export function formatPrice(price) {
    if (!price || !(price.min > 0))
        return "";
    const max = price.max > price.min ? price.max : price.min;
    return roundPrice(max) === roundPrice(price.min) ? pesos(price.min) : `${pesos(price.min)} – ${pesos(max)}`;
}
/** "dic 2026" */
export function formatPriceDate(at) {
    const m = at && /^(\d{4})-(\d{2})/.exec(at);
    return m ? `${MONTHS[+m[2] - 1]} ${m[1]}` : "";
}
/** El precio y, si es de afuera, la aclaración chiquita al lado. `size="lg"` para ProductDetail */
function PriceLine({ price, size, className }) {
    const text = formatPrice(price);
    if (!text)
        return null;
    const note = noteOf(price);
    return (_jsxs("p", { className: cn("flex flex-wrap items-baseline gap-x-box-xs leading-tight tabular-nums", size === "lg" ? "text-xl font-medium tracking-tight" : "text-xs text-muted-foreground", className), children: [text, note && _jsx("span", { className: cn("font-normal tracking-normal text-muted-foreground", size === "lg" ? "text-xs" : "text-[0.625rem]"), children: note })] }));
}
/** "Dónde comprarlo": las tiendas de donde salió el precio, cada una con su precio y su link */
function PriceSources({ sources, label }) {
    return (_jsxs("div", { className: "flex flex-col gap-box-xs", children: [_jsx("p", { className: "text-xs text-muted-foreground", children: label }), _jsx("div", { className: "flex flex-col rounded-box-s bg-inset px-box-s py-box-2xs", children: sources.map((s, i) => (_jsxs("a", { href: s.url, target: "_blank", rel: "noopener noreferrer", className: "flex items-center gap-box-xs py-box-xs text-sm", children: [_jsx("span", { className: "min-w-0 flex-1 truncate", children: s.store }), s.price ? _jsx("span", { className: "shrink-0 text-muted-foreground tabular-nums", children: pesos(s.price) }) : null, _jsx(ExternalLink, { className: "size-3.5 shrink-0 text-muted-foreground" })] }, i))) })] }));
}
/** Google Lens con la foto del producto; sin foto, Google Imágenes por el nombre */
export function productSearchUrl(item) {
    const img = item.original || item.image;
    if (img)
        return `https://lens.google.com/uploadbyurl?url=${encodeURIComponent(img)}`;
    return `https://www.google.com/search?tbm=isch&q=${encodeURIComponent(item.title || item.url || "")}`;
}
/** La foto entera (contain) con zoom. Fondo: `inset` (el primer gris, ej: en el resumen) o `white` (blanco en los
 * dos modos, en las fichas: van en gris y la foto en blanco). Si la foto no tiene fondo, se ve ese fondo.
 * `bare`: sin fondo ni bordes propios, para ir adentro de otra caja.
 * `multiply`: el blanco de la foto se funde con el fondo (se ve el gris). Solo en modo claro: en oscuro
 * oscurecería todo el producto, así que ahí la caja va blanca (como las fichas). Para ProductDetail */
export function ProductPhoto({ src, zoom = 1, small, bare, surface = "inset", multiply, className }) {
    const [failed, setFailed] = React.useState(false);
    React.useEffect(() => setFailed(false), [src]);
    return (_jsx("div", { className: cn(!bare && "relative rounded-sm", !bare && (surface === "white" ? "bg-white" : "bg-inset"), !bare && multiply && "dark:bg-white", "flex items-center justify-center overflow-hidden", className), children: src && !failed ? (_jsx("img", { src: src, alt: "", draggable: false, onError: () => setFailed(true), style: zoom !== 1 ? { transform: `scale(${zoom})` } : undefined, className: cn("absolute inset-0 size-full object-contain", multiply && "mix-blend-multiply dark:mix-blend-normal") })) : (_jsx(ImageIcon, { "aria-hidden": true, strokeWidth: 1.5, className: cn(small ? "size-5" : "size-8", "text-muted-foreground") })) }));
}
function IconLink({ href, label, card, children }) {
    return (_jsx(Button, { asChild: true, variant: card ? "secondary" : "ghost", size: "icon-sm", className: card ? undefined : "text-muted-foreground", children: _jsx("a", { href: href, target: "_blank", rel: "noopener noreferrer", "aria-label": label, title: label, children: children }) }));
}
// Lo que hace que toda la ficha se pueda tocar (los botones de adentro no la abren)
const openable = (onOpen) => onOpen ? {
    role: "button",
    tabIndex: 0,
    onClick: onOpen,
    onKeyDown: (e) => { if (e.target === e.currentTarget && (e.key === "Enter" || e.key === " ")) {
        e.preventDefault();
        onOpen();
    } },
} : {};
const stop = (e) => e.stopPropagation();
function Actions({ item, onEdit, onDelete, links }) {
    return (_jsxs("div", { className: "-my-1 -mr-1 flex shrink-0 items-center", onClick: stop, onKeyDown: stop, children: [links && _jsx(IconLink, { href: productSearchUrl(item), label: "Buscar en Google", children: _jsx(ScanSearch, { className: "size-3.5" }) }), links && item.url && _jsx(IconLink, { href: item.url, label: "Abrir link", children: _jsx(ExternalLink, { className: "size-3.5" }) }), onEdit && (_jsx(Button, { variant: "ghost", size: "icon-sm", "aria-label": "Editar", className: "text-muted-foreground", onClick: onEdit, children: _jsx(Pencil, { className: "size-3.5" }) })), onDelete && (_jsx(Button, { variant: "ghost", size: "icon-sm", "aria-label": "Borrar", className: "text-destructive hover:text-destructive", onClick: onDelete, children: _jsx(Trash2, { className: "size-3.5" }) }))] }));
}
const titleOf = (item) => item.title || (item.url ? domainOf(item.url) : "Sin nombre");
export function ProductCard({ item, onEdit, onDelete, onOpen, searchLabel = "Buscar producto", className }) {
    return (_jsxs("div", { "data-slot": "product-card", ...openable(onOpen), className: cn("flex min-w-0 flex-col gap-2 rounded-box-s bg-inset p-box-xs", onOpen && "cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-ring", className), children: [_jsxs("div", { className: "relative", children: [_jsx(ProductPhoto, { src: item.image, zoom: item.zoom, surface: "white", className: "aspect-square w-full" }), item.url && (_jsx("div", { className: "absolute top-box-xs right-box-xs", onClick: stop, children: _jsx(IconLink, { card: true, href: item.url, label: "Abrir link", children: _jsx(ExternalLink, { className: "size-3.5" }) }) }))] }), _jsxs("div", { className: "flex min-w-0 flex-col gap-box-xs", children: [_jsxs("div", { className: "flex items-center gap-box-xs", children: [_jsx("p", { className: "line-clamp-2 min-w-0 flex-1 text-sm leading-tight font-medium", children: titleOf(item) }), _jsx(Actions, { item: item, onEdit: onEdit, onDelete: onDelete })] }), _jsx(PriceLine, { price: item.price }), _jsx(LinkCategory, { category: item.category, subcategory: item.subcategories?.[0] })] }), _jsx(Button, { asChild: true, variant: "raised", size: "sm", className: "mt-auto w-full", children: _jsxs("a", { href: productSearchUrl(item), target: "_blank", rel: "noopener noreferrer", onClick: stop, children: [_jsx(ScanSearch, {}), " ", searchLabel] }) })] }));
}
export function ProductRow({ item, onEdit, onDelete, onOpen, className }) {
    return (_jsxs("div", { "data-slot": "product-row", ...openable(onOpen), className: cn("flex min-w-0 items-stretch gap-3 rounded-box-s bg-inset p-box-s", onOpen && "cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-ring", className), children: [_jsx(ProductPhoto, { src: item.image, zoom: item.zoom, small: true, surface: "white", className: "size-16 shrink-0" }), _jsxs("div", { className: "flex min-w-0 flex-1 flex-col justify-between gap-box-2xs", children: [_jsxs("div", { className: "flex items-center gap-box-xs", children: [_jsx("p", { className: "line-clamp-2 min-w-0 flex-1 text-sm leading-tight font-medium", children: titleOf(item) }), _jsx(Actions, { item: item, onEdit: onEdit, onDelete: onDelete, links: true })] }), _jsx(PriceLine, { price: item.price }), _jsx(LinkCategory, { category: item.category, subcategory: item.subcategories?.[0], inline: true })] })] }));
}
export function ProductDetail({ item, searchLabel = "Buscar producto", linkLabel = "Tu link", linkWarning = "Puede no funcionar más. Si no anda, usá Buscar producto.", sourcesLabel = "Dónde comprarlo", className, }) {
    const sources = (item.price?.sources || []).filter(s => s?.url && s?.store).slice(0, 3);
    return (_jsxs("div", { "data-slot": "product-detail", className: cn("flex flex-col gap-box-m", className), children: [_jsx(ProductPhoto, { src: item.image, zoom: item.zoom, multiply: true, className: "aspect-[2/1] w-full rounded-box-s" }), _jsxs("div", { className: "flex flex-col gap-box-xs", children: [_jsx("p", { className: "text-lg leading-tight font-medium tracking-tight", children: titleOf(item) }), _jsx(LinkCategory, { category: item.category, subcategory: item.subcategories?.[0], inline: true })] }), _jsx(PriceLine, { price: item.price, size: "lg" }), item.description && _jsx("p", { className: "text-sm text-muted-foreground", children: item.description }), sources.length > 0 ? (_jsx(PriceSources, { sources: sources, label: sourcesLabel })) : item.url ? (_jsxs("div", { className: "flex flex-col gap-box-2xs text-xs text-muted-foreground", children: [_jsxs("a", { href: item.url, target: "_blank", rel: "noopener noreferrer", className: "flex items-center gap-box-xs", children: [_jsxs("span", { className: "min-w-0 truncate", children: [linkLabel, ": ", domainOf(item.url)] }), _jsx(ExternalLink, { className: "size-3.5 shrink-0" })] }), _jsxs("p", { className: "flex gap-box-xs", children: [_jsx(Info, { className: "mt-px size-3.5 shrink-0" }), " ", linkWarning] })] })) : null, _jsx(Button, { asChild: true, className: "w-full", children: _jsxs("a", { href: productSearchUrl(item), target: "_blank", rel: "noopener noreferrer", children: [_jsx(ScanSearch, {}), " ", searchLabel] }) })] }));
}
