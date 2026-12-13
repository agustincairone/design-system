import * as React from "react"

import { cn } from "@/lib/utils"
import { BottomSheet, StepHeader } from "@/components/ui/bottom-sheet"

// Los pasos de una carga (de mood: cargar un momento), en una caja de la página o en una hoja, con el mismo
// encabezado (volver, título, "Paso 2/6", `action` y la cruz). En la página (como la carga del inicio de mood o de
// outfit) ocupa el alto que le dejen; con `sheet`, se abre en una hoja ahí mismo, sin cambiar de pantalla (ej:
// cargar algo de un día viejo desde el calendario) y al terminar se vuelve a donde estabas.
// Adentro: la zona que se desplaza (flex-1) y los botones abajo. Cerrar (la cruz, tocar afuera o deslizar) llama a
// `onClose`: ahí la app decide (ej: preguntar si querés cancelar la carga).
export function StepPanel({
  sheet,
  title,
  onBack,
  step,
  action,
  onClose,
  children,
  className,
}: {
  sheet?: boolean
  title: React.ReactNode
  onBack?: () => void
  step?: { current: number; total: number }
  action?: React.ReactNode
  onClose: () => void
  children: React.ReactNode
  className?: string
}) {
  if (sheet) {
    return (
      <BottomSheet open onOpenChange={(o) => !o && onClose()} title={title} onBack={onBack} step={step} action={action}>
        <div data-slot="step-panel" className={cn("flex h-[min(34rem,calc(100dvh-12rem))] flex-col gap-box-m", className)}>{children}</div>
      </BottomSheet>
    )
  }
  return (
    <div data-slot="step-panel" className={cn("flex min-h-[26rem] flex-1 flex-col gap-box-m rounded-box-l bg-card p-box-l", className)}>
      <StepHeader title={title} onBack={onBack} step={step} action={action} onClose={onClose} />
      {children}
    </div>
  )
}
