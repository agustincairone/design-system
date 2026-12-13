import * as React from "react"
import { Info } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

// Caja con título y explicación (de mood, Patrones): caja blanca (en oscuro, del color de las cajas) con el título
// arriba a la izquierda (text-sm, medio) y una (i) arriba a la derecha que abre la explicación (`onInfo`, la app decide
// cómo: una hoja). Abajo del título, una línea gris opcional (`text`) y después lo que lleve (un gráfico, una lista).
// La caja no se toca entera (no tiene hover): solo la (i). Van una abajo de la otra con gap-box-gap.
// `count`: un número al lado del título, entre paréntesis y en gris (ej: "Tus momentos (230)").
// `insight`: lo que se lee del gráfico, siempre al final y en su propia caja gris: "Insight:" y el texto.
export function InfoCard({
  title,
  count,
  text,
  insight,
  insightLabel = "Insight:",
  onInfo,
  infoLabel,
  children,
  className,
}: {
  title: React.ReactNode
  count?: React.ReactNode
  text?: React.ReactNode
  insight?: React.ReactNode
  insightLabel?: string
  onInfo?: () => void
  infoLabel?: string
  children?: React.ReactNode
  className?: string
}) {
  return (
    <div data-slot="info-card" className={cn("flex flex-col gap-box-s rounded-box-l bg-card p-box-l", className)}>
      <div className="flex flex-col gap-box-2xs">
        <div className="flex items-start justify-between gap-box-s">
          <h3 className="text-sm font-medium">
            {title}
            {count != null && <> <span className="text-muted-foreground tabular-nums">({count})</span></>}
          </h3>
          {onInfo && (
            <Button variant="ghost" size="icon-sm" aria-label={infoLabel ?? (typeof title === "string" ? `Qué es “${title}”` : "Qué es")} onClick={onInfo}>
              <Info className="size-4" />
            </Button>
          )}
        </div>
        {text && <p className="text-sm text-muted-foreground">{text}</p>}
      </div>
      {children}
      {insight && (
        <p data-slot="info-card-insight" className="rounded-box-m bg-inset p-box-m text-sm text-muted-foreground">
          <span className="font-medium text-foreground">{insightLabel}</span> {insight}
        </p>
      )}
    </div>
  )
}
