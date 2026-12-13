import * as React from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

// Un título con una flechita a cada lado (sin círculo) para pasar al anterior y al siguiente (de mood: el día
// abierto en "¿Cómo viene tu año?", por si tocaste el de al lado). Va como `title` de una hoja, así entra al lado de
// los botones: por eso las flechas son chicas y el texto, de 16px. Sin `onNext` (o con `nextDisabled`), la de la
// derecha queda apagada (ej: después de hoy).
export function PagerTitle({
  children,
  onPrev,
  onNext,
  prevDisabled,
  nextDisabled,
  prevLabel = "Anterior",
  nextLabel = "Siguiente",
  title,
  className,
}: {
  children: React.ReactNode
  onPrev?: () => void
  onNext?: () => void
  prevDisabled?: boolean
  nextDisabled?: boolean
  prevLabel?: string
  nextLabel?: string
  title?: string
  className?: string
}) {
  return (
    <span data-slot="pager-title" className={cn("flex items-center gap-box-3xs", className)}>
      <Button variant="ghost" size="icon-xs" className="size-4" aria-label={prevLabel} disabled={prevDisabled || !onPrev} onClick={onPrev}>
        <ChevronLeft className="size-4" />
      </Button>
      <span className="truncate text-base tabular-nums" title={title}>{children}</span>
      <Button variant="ghost" size="icon-xs" className="size-4" aria-label={nextLabel} disabled={nextDisabled || !onNext} onClick={onNext}>
        <ChevronRight className="size-4" />
      </Button>
    </span>
  )
}
