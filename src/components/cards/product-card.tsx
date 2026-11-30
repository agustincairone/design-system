import * as React from "react"
import { ExternalLink, Image as ImageIcon, Pencil, ScanSearch, Trash2 } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { LinkCategory, domainOf } from "@/components/cards/link-card"

// Fichas de un producto (diseño de wishlist, con la forma de las fichas del sistema): fondo `tile`,
// la foto cuadrada entera (contain) con el zoom que se le dio, el nombre (hasta 2 líneas), editar y borrar,
// y la categoría con la estrellita ✸ del color de la app.
// - ProductCard: la ficha de la grilla (8px de relleno). Escala: fondo de la app → ficha `inset` (stone-100 /
//   oscuro stone-800) → foto en blanco (en los dos modos) → encima de la foto, el botón de abrir el link en
//   `secondary`. Abajo de todo, "Buscar producto" (Google Lens) de todo el ancho en `raised` (el nivel que
//   sigue a la ficha). Sin onEdit/onDelete queda solo para ver.
// - ProductRow: la fila de la lista (foto de 64px), con buscar, abrir, editar y borrar a la derecha del nombre.
// - ProductPhoto: la foto sola (también va adentro de ImagePasteBox y del resumen antes de guardar).

export type ProductItem = {
  url?: string
  title?: string
  image?: string | null
  /** foto original (si la hay), para buscar en Google Lens */
  original?: string | null
  /** 1 = 100% */
  zoom?: number
  category?: string
  subcategories?: string[]
}

/** Google Lens con la foto del producto; sin foto, Google Imágenes por el nombre */
export function productSearchUrl(item: ProductItem) {
  const img = item.original || item.image
  if (img) return `https://lens.google.com/uploadbyurl?url=${encodeURIComponent(img)}`
  return `https://www.google.com/search?tbm=isch&q=${encodeURIComponent(item.title || item.url || "")}`
}

/** La foto entera (contain) con zoom. Fondo: `inset` (el primer gris, ej: en el resumen) o `white` (blanco en los
 * dos modos, en las fichas: van en gris y la foto en blanco). Si la foto no tiene fondo, se ve ese fondo.
 * `bare`: sin fondo ni bordes propios, para ir adentro de otra caja */
export function ProductPhoto({ src, zoom = 1, small, bare, surface = "inset", className }: { src?: string | null; zoom?: number; small?: boolean; bare?: boolean; surface?: "inset" | "white"; className?: string }) {
  const [failed, setFailed] = React.useState(false)
  React.useEffect(() => setFailed(false), [src])
  return (
    <div className={cn(!bare && "relative rounded-sm", !bare && (surface === "white" ? "bg-white" : "bg-inset"), "flex items-center justify-center overflow-hidden", className)}>
      {src && !failed ? (
        <img
          src={src}
          alt=""
          draggable={false}
          onError={() => setFailed(true)}
          style={zoom !== 1 ? { transform: `scale(${zoom})` } : undefined}
          className="absolute inset-0 size-full object-contain"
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

type Handlers = { onEdit?: () => void; onDelete?: () => void }

function Actions({ item, onEdit, onDelete, links }: Handlers & { item: ProductItem; links?: boolean }) {
  return (
    <div className="-my-1 -mr-1 flex shrink-0 items-center">
      {links && <IconLink href={productSearchUrl(item)} label="Buscar en Google"><ScanSearch className="size-3.5" /></IconLink>}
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

export function ProductCard({ item, onEdit, onDelete, searchLabel = "Buscar producto", className }: Handlers & { item: ProductItem; searchLabel?: string; className?: string }) {
  return (
    <div data-slot="product-card" className={cn("flex min-w-0 flex-col gap-2 rounded-box-s bg-inset p-box-xs", className)}>
      <div className="relative">
        <ProductPhoto src={item.image} zoom={item.zoom} surface="white" className="aspect-square w-full" />
        {item.url && (
          <div className="absolute top-box-xs right-box-xs">
            <IconLink card href={item.url} label="Abrir link"><ExternalLink className="size-3.5" /></IconLink>
          </div>
        )}
      </div>
      <div className="flex min-w-0 flex-col gap-box-xs">
        <div className="flex items-center gap-box-xs">
          <p className="line-clamp-2 min-w-0 flex-1 text-sm leading-tight font-medium">{titleOf(item)}</p>
          <Actions item={item} onEdit={onEdit} onDelete={onDelete} />
        </div>
        <LinkCategory category={item.category} subcategory={item.subcategories?.[0]} />
      </div>
      <Button asChild variant="raised" size="sm" className="mt-auto w-full">
        <a href={productSearchUrl(item)} target="_blank" rel="noopener noreferrer">
          <ScanSearch /> {searchLabel}
        </a>
      </Button>
    </div>
  )
}

export function ProductRow({ item, onEdit, onDelete, className }: Handlers & { item: ProductItem; className?: string }) {
  return (
    <div data-slot="product-row" className={cn("flex min-w-0 items-stretch gap-3 rounded-box-s bg-inset p-box-s", className)}>
      <ProductPhoto src={item.image} zoom={item.zoom} small surface="white" className="size-16 shrink-0" />
      <div className="flex min-w-0 flex-1 flex-col justify-between gap-box-2xs">
        <div className="flex items-center gap-box-xs">
          <p className="line-clamp-2 min-w-0 flex-1 text-sm leading-tight font-medium">{titleOf(item)}</p>
          <Actions item={item} onEdit={onEdit} onDelete={onDelete} links />
        </div>
        <LinkCategory category={item.category} subcategory={item.subcategories?.[0]} inline />
      </div>
    </div>
  )
}
