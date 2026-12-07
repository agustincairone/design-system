import * as React from "react"
import { cn } from "@/lib/utils"

// Vúmetro de LEDs: verde, amarillo y rojo arriba (rojo = satura).
// Para que no caliente la compu, los LEDs están pintados fijos y encima hay una
// "tapa" que se achica con transform. No le pases el nivel por props (re-render a
// 30 fps): agarrá el elemento con `ref` y llamá a paintMeter(el, prendidos).
// Con `fill`, llena el alto disponible y los LEDs se estiran (ej: columna al costado).

export function LevelMeter({
  segments = 10,
  fill,
  className,
  ref,
}: {
  segments?: number
  fill?: boolean
  className?: string
  ref?: React.Ref<HTMLDivElement>
}) {
  return (
    <div
      ref={ref}
      data-slot="level-meter"
      data-segments={segments}
      aria-hidden="true"
      className={cn("relative flex flex-col gap-box-3xs [contain:layout_paint]", fill ? "h-full" : "p-box-3xs", className)}
    >
      {Array.from({ length: segments }, (_, i) => (
        <span
          key={i}
          className={cn(
            fill ? "w-2 flex-1 rounded-bar" : "h-[7px] w-2 rounded-bar",
            i < 2 ? "bg-destructive" : i < 4 ? "bg-warning" : "bg-success"
          )}
        />
      ))}
      <div
        data-slot="level-meter-cover"
        className="absolute inset-0 origin-top bg-card/85 will-change-transform in-data-[variant=inset]:bg-inset/85"
      />
    </div>
  )
}

/** Prende `lit` LEDs (0 = apagado). Sólo toca el DOM si cambió. */
export function paintMeter(el: HTMLElement | null, lit: number) {
  if (!el) return
  const segments = Number(el.dataset.segments) || 10
  const n = Math.max(0, Math.min(segments, Math.round(lit)))
  if (el.dataset.lit === String(n)) return
  el.dataset.lit = String(n)
  const cover = el.querySelector<HTMLElement>('[data-slot="level-meter-cover"]')
  if (cover) cover.style.transform = `scaleY(${(segments - n) / segments})`
}
