import * as React from "react"
import { ClipboardPaste, Minus, Plus } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { ProductPhoto } from "@/components/cards/product-card"

// Caja para pegar una imagen (de wishlist, con el diseño de la imagen de wine): gris un tono más oscuro
// (`inset`), ocupa todo el lugar que le den (en una hoja, con `fit` en SheetPanels; si es el paso que marca
// el alto, un `sizer` cuadrado: así la caja queda cuadrada como la foto de la ficha). "Pegar otra" y − +
// en blanco (`card`).
// - Vacía: ícono, qué hacer y el botón Pegar imagen, todo adentro.
// - Con imagen: la imagen entera con el zoom, y abajo en una sola línea "Pegar otra" a la izquierda
//   y − + del zoom a la derecha (de a 5%, entre 50% y 200%).
// La app lee lo copiado (onPaste) y escucha ⌘V; la caja solo muestra.
export function ImagePasteBox({
  src,
  zoom = 1,
  onZoomChange,
  onPaste,
  message,
  actions,
  min = 0.5,
  max = 2,
  step = 0.05,
  emptyTitle = "Pegá la imagen",
  emptyText = "Copiala y pegala acá",
  pasteLabel = "Pegar imagen",
  pasteAgainLabel = "Pegar otra",
  className,
}: {
  src?: string | null
  zoom?: number
  onZoomChange?: (zoom: number) => void
  onPaste: () => void
  /** aviso chico (ej: "No hay ninguna imagen copiada") */
  message?: string
  /** Botones extra arriba de la foto, solo con imagen (ej: "Sacar fondo" en wishlist). Van a la derecha. */
  actions?: React.ReactNode
  min?: number
  max?: number
  step?: number
  emptyTitle?: string
  emptyText?: string
  pasteLabel?: string
  pasteAgainLabel?: string
  className?: string
}) {
  const setZoom = (z: number) => onZoomChange?.(Math.min(max, Math.max(min, Math.round(z * 100) / 100)))
  return (
    <div data-slot="image-paste-box" className={cn("relative min-h-0 w-full flex-1 overflow-hidden rounded-box-s", src ? "bg-white" : "bg-inset", className)}>
      {src ? (
        <>
          <ProductPhoto src={src} zoom={zoom} bare className="absolute inset-0" />
          {(actions || message) && (
            <div className="absolute inset-x-box-xs top-box-xs flex flex-col items-end gap-box-2xs">
              {actions}
              {message && <span className="w-full text-center text-xs text-stone-500">{message}</span>}
            </div>
          )}
          <div className="absolute inset-x-box-xs bottom-box-xs flex items-center justify-between gap-box-xs">
            <Button type="button" variant="card" className="bg-white text-stone-900 shadow-sm ring-1 ring-stone-900/10" size="sm" onClick={onPaste}>
              <ClipboardPaste /> {pasteAgainLabel}
            </Button>
            {onZoomChange && (
              <div className="flex items-center gap-box-2xs">
                <Button type="button" variant="card" className="bg-white text-stone-900 shadow-sm ring-1 ring-stone-900/10" size="icon-sm" aria-label="Alejar" disabled={zoom <= min} onClick={() => setZoom(zoom - step)}>
                  <Minus />
                </Button>
                <Button type="button" variant="card" className="bg-white text-stone-900 shadow-sm ring-1 ring-stone-900/10" size="icon-sm" aria-label="Acercar" disabled={zoom >= max} onClick={() => setZoom(zoom + step)}>
                  <Plus />
                </Button>
              </div>
            )}
          </div>
        </>
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-box-s p-box-m text-center">
          <ClipboardPaste aria-hidden strokeWidth={1.5} className="size-10 text-muted-foreground" />
          <div className="flex flex-col gap-box-2xs">
            <span className="text-sm font-medium">{emptyTitle}</span>
            <span className="text-xs text-muted-foreground">{emptyText}</span>
          </div>
          <Button type="button" onClick={onPaste}>
            <ClipboardPaste /> {pasteLabel}
          </Button>
          {message && <span className="text-xs text-muted-foreground">{message}</span>}
        </div>
      )}
    </div>
  )
}
