import * as React from "react"
import { ClipboardPaste, Minus, Plus } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { ProductPhoto } from "@/components/cards/product-card"

// Caja para pegar una imagen (de wishlist, con el diseño de la imagen de wine): siempre gris (`inset`, el primer
// gris encima del blanco), también con foto: si la foto no tiene fondo, se ve ese gris. Ocupa todo el lugar que
// le den (en una hoja, con `fit` en SheetPanels; si es el paso que marca el alto, un `sizer` cuadrado: así la
// caja queda cuadrada como la foto de la ficha). Los botones de encima, el gris que sigue (`raised`), sin sombra.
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
    <div data-slot="image-paste-box" className={cn("relative min-h-0 w-full flex-1 overflow-hidden rounded-box-s", "bg-inset", className)}>
      {src ? (
        <>
          <ProductPhoto src={src} zoom={zoom} bare className="absolute inset-0" />
          {(actions || message) && (
            <div className="absolute inset-x-box-xs top-box-xs flex flex-col items-end gap-box-2xs">
              {actions}
              {message && <span className="w-full text-center text-xs text-muted-foreground">{message}</span>}
            </div>
          )}
          <div className="absolute inset-x-box-xs bottom-box-xs flex items-center justify-between gap-box-xs">
            <Button type="button" variant="raised" size="sm" onClick={onPaste}>
              <ClipboardPaste /> {pasteAgainLabel}
            </Button>
            {onZoomChange && (
              <PhotoStepper decreaseLabel="Alejar" increaseLabel="Acercar" canDecrease={zoom > min} canIncrease={zoom < max}
                onDecrease={() => setZoom(zoom - step)} onIncrease={() => setZoom(zoom + step)} />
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

// − valor + para ir encima de una foto (en la caja para pegar): botones `raised`, sin sombra. El valor del medio
// es opcional (el zoom no lo muestra; "sacar fondo" en wishlist muestra 10%, 20%...). `children` va al final
// (ej: un botón para cancelar).
export function PhotoStepper({
  value,
  onDecrease,
  onIncrease,
  canDecrease = true,
  canIncrease = true,
  decreaseLabel = "Menos",
  increaseLabel = "Más",
  children,
  className,
}: {
  value?: React.ReactNode
  onDecrease: () => void
  onIncrease: () => void
  canDecrease?: boolean
  canIncrease?: boolean
  decreaseLabel?: string
  increaseLabel?: string
  children?: React.ReactNode
  className?: string
}) {
  return (
    <div data-slot="photo-stepper" className={cn("flex items-center gap-box-2xs", className)}>
      <Button type="button" variant="raised" size="icon-sm" aria-label={decreaseLabel} disabled={!canDecrease} onClick={onDecrease}>
        <Minus />
      </Button>
      {value != null && (
        <span className="inline-flex h-7 min-w-12 items-center justify-center rounded-full bg-raised px-2 text-xs font-medium tabular-nums">{value}</span>
      )}
      <Button type="button" variant="raised" size="icon-sm" aria-label={increaseLabel} disabled={!canIncrease} onClick={onIncrease}>
        <Plus />
      </Button>
      {children}
    </div>
  )
}
