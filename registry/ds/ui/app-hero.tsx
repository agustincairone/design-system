import * as React from "react"

import { cn } from "@/lib/utils"

// Fleje: el título de cada app, igual en todas.
//   nombre (title-page) + nombre en japonés (color de la app) + texto gris + números de puntitos.
// En pantalla ancha: nombre arriba y texto gris abajo a la izquierda, números a la derecha.
// En el celular: nombre y japonés a la izquierda; texto gris y números a la derecha.
// El nombre y el japonés nunca se cortan: la columna de la derecha usa el espacio que queda.
// Abajo lleva una línea de puntos redondos de 2px (stone-300 en claro, stone-800 en oscuro) que lo separa del resto de la app.
// Los números del fleje y el dato de cada sección van en Doto (font-readout).
// Si el texto gris va como etiqueta del número (abajo, a la derecha), se pasa como `label` del número y sin `description`.

// value: un número, un texto o un componente (ej: <LiveDate />).
export type Stat = { value: number | string | React.ReactElement; label: string; digits?: number }

// Número de puntitos. Con `digits`, completa con ceros apagados (07, 012).
export function Readout({ value, digits, className }: { value: number | string; digits?: number; className?: string }) {
  const text = String(value)
  const pad = digits && typeof value === "number" ? "0".repeat(Math.max(0, digits - text.length)) : ""
  return (
    <span data-slot="readout" className={cn("live-number font-readout leading-none font-bold", className)}>
      {pad && <span className="opacity-20">{pad}</span>}
      {text}
    </span>
  )
}

// Fecha y hora en vivo para el fleje: 17/11 — 14:32:07, se actualiza cada segundo.
// El día y la hora van en el color del texto; la barra, el mes, el guion y los ":" en stone-600 en oscuro
// y un tono más claro en claro (stone-500), para que se diferencien del texto.
const DIM = "text-stone-500 dark:text-stone-600"
// Si el fleje es angosto (menos de 480px, ej: celular) va en dos renglones de 20px (fecha arriba, hora abajo, sin guion),
// así la etiqueta queda a la altura del japonés; si hay lugar, en una sola línea de 25px centrada con el nombre (40px).
// Mide el ancho del fleje (container query "hero").
export function LiveDate({ className }: { className?: string }) {
  const [now, setNow] = React.useState(() => new Date())
  React.useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(t)
  }, [])
  const p2 = (n: number) => String(n).padStart(2, "0")
  return (
    <span
      data-slot="live-date"
      className={cn(
        "live-number font-readout inline-flex flex-col items-end gap-box-2xs text-xl leading-none font-bold whitespace-nowrap @[30rem]/hero:mt-box-xs @[30rem]/hero:flex-row @[30rem]/hero:gap-0 @[30rem]/hero:text-2xl",
        className
      )}
    >
      <span>
        {p2(now.getDate())}
        <span className={DIM}>/</span>
        <span className={DIM}>{p2(now.getMonth() + 1)}</span>
      </span>
      <span className={cn(DIM, "hidden whitespace-pre @[30rem]/hero:inline")}> — </span>
      <span>
        {p2(now.getHours())}
        <span className={DIM}>:</span>
        {p2(now.getMinutes())}
        <span className={DIM}>:</span>
        {p2(now.getSeconds())}
      </span>
    </span>
  )
}

export function AppHero({
  name,
  jp,
  description,
  stats = [],
  aside,
  className,
}: {
  name: string
  jp: string
  description?: string
  stats?: Stat[]
  aside?: React.ReactNode
  className?: string
}) {
  return (
    <header data-slot="app-hero" className={cn("@container/hero relative flex items-stretch gap-box-xl pb-box-l", className)}>
      <div className="grid min-w-0 flex-1 grid-cols-[auto_minmax(0,1fr)] gap-x-box-xl gap-y-box-s sm:gap-y-box-xl">
        <div className={cn("row-span-2 self-start", description && "sm:row-span-1")}>
          <h1 className="title-page">{name}</h1>
          <p lang="ja" className="mt-box-xs text-lg leading-none whitespace-nowrap text-brand">
            {jp}
          </p>
        </div>
        {description && <p className={cn("eyebrow", "col-start-2 row-start-1 max-w-40 justify-self-end text-right sm:col-start-1 sm:row-start-2 sm:max-w-none sm:justify-self-start sm:self-end sm:text-left")}>
          {description}
        </p>}
        {stats.length > 0 && (
          // Sin texto aparte, los números ocupan el alto del nombre: número arriba (con el nombre), etiqueta abajo (con el japonés).
          <div className={cn("col-start-2 flex justify-end gap-box-l", description ? "row-start-2 self-end sm:row-span-2 sm:row-start-1" : "row-span-2 row-start-1 self-stretch")}>
            {stats.map((s) => (
              <div key={s.label} className="flex flex-col items-end justify-between gap-box-xs">
                {React.isValidElement(s.value) ? (
                  s.value
                ) : (
                  <Readout value={s.value as number | string} digits={s.digits} className="mt-[7.5px] text-2xl whitespace-nowrap" />
                )}
                <span className="eyebrow">{s.label}</span>
              </div>
            ))}
          </div>
        )}
      </div>
      {aside}
      <DotsLine />
    </header>
  )
}

// Línea de puntos redondos de 2px, cada 6px, abajo de lo que la contiene (que tiene que ser `relative`).
// Va sobre el fondo de la página, del color `dots` (stone-300 en claro, stone-800 en oscuro).
export function DotsLine({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      data-slot="dots-line"
      className={cn("pointer-events-none absolute inset-x-0 bottom-0 h-0.5 bg-[radial-gradient(circle,currentColor_1px,transparent_1.2px)] bg-size-[6px_2px] bg-repeat-x text-dots", className)}
    />
  )
}

// Título de sección con su dato a la derecha (texto gris + número de puntitos).
// `icon` (ej: el clima) va al mismo tamaño que el número.
// Sin dato, igual reserva el lugar del número (invisible): así el título queda siempre a la
// misma altura en todas las secciones, tengan número o no.
export function SectionHeader({
  title,
  value,
  label,
  icon,
  digits,
  className,
}: {
  title: React.ReactNode
  icon?: React.ReactNode
  value?: number | string | null
  label?: string
  digits?: number
  className?: string
}) {
  return (
    <div data-slot="section-header" className={cn("flex items-baseline justify-between gap-box-m", className)}>
      <h2 className="title-box min-w-0 truncate">{title}</h2>
      {value != null && value !== "" ? (
        <div className="flex shrink-0 items-baseline gap-box-xs">
          {label && <span className="eyebrow">{label}</span>}
          {icon && <span className="text-2xl leading-none">{icon}</span>}
          <Readout value={value} digits={digits} className="text-2xl" />
        </div>
      ) : (
        <span aria-hidden className="invisible shrink-0">
          <Readout value="0" className="text-2xl" />
        </span>
      )}
    </div>
  )
}
