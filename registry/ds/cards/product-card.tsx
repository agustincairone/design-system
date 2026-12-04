import * as React from "react"
import { ExternalLink, Image as ImageIcon, Pencil, ShoppingBag, Trash2 } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { LinkCategory, domainOf } from "@/components/cards/link-card"

// Fichas de un producto (diseño de wishlist, con la forma de las fichas del sistema): fondo `tile`,
// la foto cuadrada entera (contain) con el zoom que se le dio, el nombre (hasta 2 líneas), editar y borrar,
// y la categoría con la estrellita ✱ del color de la app.
// - ProductCard: la ficha de la grilla (8px de relleno). Escala: fondo de la app → ficha `inset` (stone-100 /
//   oscuro stone-800) → foto en blanco (en los dos modos) → encima de la foto, el botón de abrir el link en
//   `secondary`. Abajo de todo, "Dónde comprarlo" (Google Shopping con el nombre) de todo el ancho en `raised`
//   (el nivel que sigue a la ficha). Sin onEdit/onDelete queda solo para ver.
// - ProductRow: la fila de la lista (foto de 64px), con dónde comprarlo, abrir, editar y borrar a la derecha del nombre.
// - ProductPhoto: la foto sola (también va adentro de ImagePasteBox y del resumen antes de guardar).
// - Con `onOpen`, tocar la ficha (fuera de sus botones) la abre: en wishlist abre una hoja con ProductDetail.
// - ProductDetail: lo de adentro de esa hoja (como la página de un producto): la foto en un rectángulo apaisado
//   (2:1) sobre el gris, con multiply (el blanco de la foto se ve gris, solo en modo claro), el
//   nombre, la categoría, el precio, la descripción (que no va en la ficha) y abajo el botón principal "Dónde
//   comprarlo". El link guardado no se muestra (solo se ve al editar); las tiendas del precio se guardan pero no se listan.
// - Precio (`price`): un rango aproximado en pesos (de unas tiendas, buscado cada tanto). En la ficha va abajo del
//   nombre, en gris; en ProductDetail, grande y, si es de afuera, al lado y chiquito "sin impuestos ni envío".

export type ProductItem = {
  url?: string
  title?: string
  /** texto corto con palabras para el buscador: no va en la ficha, sí en ProductDetail */
  description?: string
  image?: string | null
  /** foto original (si la hay), para buscar en Google Lens */
  original?: string | null
  /** 1 = 100% */
  zoom?: number
  category?: string
  subcategories?: string[]
  /** precio aproximado en pesos: de min a max (si son iguales, uno solo), cuándo se buscó y si es de una tienda de afuera */
  price?: ProductPrice | null
}

export type ProductPrice = {
  min: number
  max: number
  /** fecha en que se buscó (ISO, ej: "2026-12-02") */
  at?: string
  /** true: no se vende en Argentina (compra internacional o precio de afuera pasado a pesos): lleva la aclaración */
  abroad?: boolean
  /** la aclaración que va al lado del precio si es de afuera (por defecto "sin impuestos ni envío") */
  note?: string
  /** las tiendas de donde salió el precio (hasta 3), para "Dónde comprarlo" */
  sources?: PriceSource[]
}

export type PriceSource = { store: string; url: string; price?: number }

const DEFAULT_NOTE = "sin impuestos ni envío"
const noteOf = (price?: ProductPrice | null) => (price?.abroad ? price.note || DEFAULT_NOTE : "")

const MONTHS = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"]

// Redondeado (es aproximado): a mil desde $10.000, a cien abajo de eso
const roundPrice = (n: number) => Math.round(n / (n >= 10000 ? 1000 : 100)) * (n >= 10000 ? 1000 : 100)
const pesos = (n: number) => "$" + roundPrice(n).toLocaleString("es-AR", { maximumFractionDigits: 0 })

/** "$80.000 – $95.000" o "$80.000" si es uno solo. Vacío si no hay precio */
export function formatPrice(price?: ProductPrice | null) {
  if (!price || !(price.min > 0)) return ""
  const max = price.max > price.min ? price.max : price.min
  return roundPrice(max) === roundPrice(price.min) ? pesos(price.min) : `${pesos(price.min)} – ${pesos(max)}`
}

/** "dic 2026" */
export function formatPriceDate(at?: string) {
  const m = at && /^(\d{4})-(\d{2})/.exec(at)
  return m ? `${MONTHS[+m[2] - 1]} ${m[1]}` : ""
}

/** El precio. `size="lg"` (ProductDetail): grande y, si es de afuera, la aclaración chiquita al lado */
function PriceLine({ price, size, className }: { price?: ProductPrice | null; size?: "lg"; className?: string }) {
  const text = formatPrice(price)
  if (!text) return null
  const note = size === "lg" ? noteOf(price) : ""
  return (
    <p className={cn("flex flex-wrap items-baseline gap-x-box-xs leading-tight tabular-nums", size === "lg" ? "text-xl font-medium tracking-tight" : "text-sm text-muted-foreground", className)}>
      {text}
      {note && <span className="text-xs font-normal tracking-normal text-muted-foreground">{note}</span>}
    </p>
  )
}

/** Google Lens con la foto del producto; sin foto, Google Imágenes por el nombre */
export function productSearchUrl(item: ProductItem) {
  const img = item.original || item.image
  if (img) return `https://lens.google.com/uploadbyurl?url=${encodeURIComponent(img)}`
  return `https://www.google.com/search?tbm=isch&q=${encodeURIComponent(item.title || item.url || "")}`
}

/** "Dónde comprarlo": Google Shopping (Argentina) con el nombre, que muestra tiendas y precios. Sin nombre, Google Lens con la foto */
export function productShopUrl(item: ProductItem) {
  if (item.title) return `https://www.google.com/search?tbm=shop&gl=ar&hl=es-419&q=${encodeURIComponent(item.title)}`
  return productSearchUrl(item)
}

/** La foto entera (contain) con zoom. Fondo: `inset` (el primer gris, ej: en el resumen) o `white` (blanco en los
 * dos modos, en las fichas: van en gris y la foto en blanco). Si la foto no tiene fondo, se ve ese fondo.
 * `bare`: sin fondo ni bordes propios, para ir adentro de otra caja.
 * `multiply`: el blanco de la foto se funde con el fondo (se ve el gris). Solo en modo claro: en oscuro
 * oscurecería todo el producto, así que ahí la caja va blanca (como las fichas). Para ProductDetail */
export function ProductPhoto({ src, zoom = 1, small, bare, surface = "inset", multiply, className }: { src?: string | null; zoom?: number; small?: boolean; bare?: boolean; surface?: "inset" | "white"; multiply?: boolean; className?: string }) {
  const [failed, setFailed] = React.useState(false)
  React.useEffect(() => setFailed(false), [src])
  return (
    <div className={cn(!bare && "relative rounded-sm", !bare && (surface === "white" ? "bg-white" : "bg-inset"), !bare && multiply && "dark:bg-white", "flex items-center justify-center overflow-hidden", className)}>
      {src && !failed ? (
        <img
          src={src}
          alt=""
          draggable={false}
          onError={() => setFailed(true)}
          style={zoom !== 1 ? { transform: `scale(${zoom})` } : undefined}
          className={cn("absolute inset-0 size-full object-contain", multiply && "mix-blend-multiply dark:mix-blend-normal")}
        />
      ) : (
        <ImageIcon aria-hidden strokeWidth={1.5} className={cn(small ? "size-5" : "size-8", "text-muted-foreground")} />
      )}
    </div>
  )
}

function IconLink({ href, label, card, children }: { href: string; label: string; card?: boolean; children: React.ReactNode }) {
  return (
    <Button asChild variant={card ? "secondary" : "ghost"} size="icon-sm" className={card ? undefined : "text-muted-foreground"}>
      <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} title={label}>
        {children}
      </a>
    </Button>
  )
}

type Handlers = { onEdit?: () => void; onDelete?: () => void; onOpen?: () => void }

// Lo que hace que toda la ficha se pueda tocar (los botones de adentro no la abren)
const openable = (onOpen?: () => void) => onOpen ? {
  role: "button" as const,
  tabIndex: 0,
  onClick: onOpen,
  onKeyDown: (e: React.KeyboardEvent) => { if (e.target === e.currentTarget && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); onOpen() } },
} : {}
const stop = (e: React.SyntheticEvent) => e.stopPropagation()

function Actions({ item, onEdit, onDelete, links }: Handlers & { item: ProductItem; links?: boolean }) {
  return (
    <div className="-my-1 -mr-1 flex shrink-0 items-center" onClick={stop} onKeyDown={stop}>
      {links && <IconLink href={productShopUrl(item)} label="Dónde comprarlo"><ShoppingBag className="size-3.5" /></IconLink>}
      {links && item.url && <IconLink href={item.url} label="Abrir link"><ExternalLink className="size-3.5" /></IconLink>}
      {onEdit && (
        <Button variant="ghost" size="icon-sm" aria-label="Editar" className="text-muted-foreground" onClick={onEdit}>
          <Pencil className="size-3.5" />
        </Button>
      )}
      {onDelete && (
        <Button variant="ghost" size="icon-sm" aria-label="Borrar" className="text-destructive hover:text-destructive" onClick={onDelete}>
          <Trash2 className="size-3.5" />
        </Button>
      )}
    </div>
  )
}

const titleOf = (item: ProductItem) => item.title || (item.url ? domainOf(item.url) : "Sin nombre")

export function ProductCard({ item, onEdit, onDelete, onOpen, searchLabel = "Dónde comprarlo", className }: Handlers & { item: ProductItem; searchLabel?: string; className?: string }) {
  return (
    <div data-slot="product-card" {...openable(onOpen)} className={cn("flex min-w-0 flex-col gap-2 rounded-box-s bg-inset p-box-xs", onOpen && "cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-ring", className)}>
      <div className="relative">
        <ProductPhoto src={item.image} zoom={item.zoom} surface="white" className="aspect-square w-full" />
        {item.url && (
          <div className="absolute top-box-xs right-box-xs" onClick={stop}>
            <IconLink card href={item.url} label="Abrir link"><ExternalLink className="size-3.5" /></IconLink>
          </div>
        )}
      </div>
      <div className="flex min-w-0 flex-col gap-box-xs">
        <div className="flex items-center gap-box-xs">
          <p className="line-clamp-2 min-w-0 flex-1 text-sm leading-tight font-medium">{titleOf(item)}</p>
          <Actions item={item} onEdit={onEdit} onDelete={onDelete} />
        </div>
        <PriceLine price={item.price} />
        <LinkCategory category={item.category} subcategory={item.subcategories?.[0]} />
      </div>
      <Button asChild variant="raised" size="sm" className="mt-auto w-full">
        <a href={productShopUrl(item)} target="_blank" rel="noopener noreferrer" onClick={stop}>
          <ShoppingBag /> {searchLabel}
        </a>
      </Button>
    </div>
  )
}

export function ProductRow({ item, onEdit, onDelete, onOpen, className }: Handlers & { item: ProductItem; className?: string }) {
  return (
    <div data-slot="product-row" {...openable(onOpen)} className={cn("flex min-w-0 items-stretch gap-3 rounded-box-s bg-inset p-box-s", onOpen && "cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-ring", className)}>
      <ProductPhoto src={item.image} zoom={item.zoom} small surface="white" className="size-16 shrink-0" />
      <div className="flex min-w-0 flex-1 flex-col justify-between gap-box-2xs">
        <div className="flex items-center gap-box-xs">
          <p className="line-clamp-2 min-w-0 flex-1 text-sm leading-tight font-medium">{titleOf(item)}</p>
          <Actions item={item} onEdit={onEdit} onDelete={onDelete} links />
        </div>
        <PriceLine price={item.price} />
        <LinkCategory category={item.category} subcategory={item.subcategories?.[0]} inline />
      </div>
    </div>
  )
}

export function ProductDetail({
  item,
  searchLabel = "Dónde comprarlo",
  className,
}: {
  item: ProductItem
  searchLabel?: string
  className?: string
}) {
  return (
    <div data-slot="product-detail" className={cn("flex flex-col gap-box-m", className)}>
      <ProductPhoto src={item.image} zoom={item.zoom} multiply className="aspect-[2/1] w-full rounded-box-s" />
      <div className="flex flex-col gap-box-xs">
        <p className="text-lg leading-tight font-medium tracking-tight">{titleOf(item)}</p>
        <LinkCategory category={item.category} subcategory={item.subcategories?.[0]} inline />
      </div>
      <PriceLine price={item.price} size="lg" />
      {item.description && <p className="text-sm text-muted-foreground">{item.description}</p>}
      <Button asChild className="w-full">
        <a href={productShopUrl(item)} target="_blank" rel="noopener noreferrer">
          <ShoppingBag /> {searchLabel}
        </a>
      </Button>
    </div>
  )
}
