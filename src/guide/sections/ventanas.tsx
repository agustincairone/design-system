// Guía, sección "Ventanas y avisos".
import * as React from "react"
import { toast } from "sonner"
import { Bell, Mic } from "lucide-react"

import { BottomSheet, ConfirmSheet, StepHeader } from "@/components/ui/bottom-sheet"
import { Button } from "@/components/ui/button"
import { FloatAccordion } from "@/components/ui/float-accordion"
import { SplashPreview } from "@/components/ui/splash"
import { Loading } from "@/components/ui/loading"
import { PagerTitle } from "@/components/ui/pager-title"
import { StepPanel } from "@/components/ui/step-panel"
import { OptionTile } from "@/components/controls/option-tile"
import { Moon, Sun, Sunrise } from "lucide-react"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import { Demo, Section } from "@/guide/layout"
import { EmptyDemo, MoreSheetsDemo, SheetsDemo } from "@/guide/guide-demos"
import { SummaryFieldsDemo } from "@/guide/link-demos"
import { VerticalSummaryDemo } from "@/guide/wishlist-demos"

export function VentanasSection() {
  const [confirmOpen, setConfirmOpen] = React.useState(false)
  const [sheetOpen, setSheetOpen] = React.useState(false)
  return (
    <Section
      id="ventanas"
      title="Ventanas y avisos"
      description="Hojas desde abajo, confirmaciones, ayudas al pasar el mouse, avisos que aparecen y se van solos, y el estado vacío."
    >
      <div className="grid gap-4">
        <Demo uses={["ui/bottom-sheet"]} label="Hojas: todas salen desde abajo y flotan a 16px de los bordes (acá se muestran abiertas)" className="block">
          <SheetsDemo />
        </Demo>
        <Demo uses={["ui/bottom-sheet"]} label="Más hojas: con pestañas, con pasos, filtro, borrar mostrando lo que se borra y aviso de repetido" className="block">
          <MoreSheetsDemo />
        </Demo>
        <Demo uses={["ui/bottom-sheet"]} label="Resumen antes de guardar: la imagen y cada dato con su nombre arriba, en dos columnas" className="block">
          <SummaryFieldsDemo />
        </Demo>
        <Demo uses={["ui/bottom-sheet"]} label="Resumen vertical (de wishlist): la imagen arriba, grande y de todo el ancho, y los datos abajo. Para cuando la foto es lo importante" className="block">
          <VerticalSummaryDemo />
        </Demo>
        <Demo uses={["ui/bottom-sheet"]} label="Pasos adentro de una caja de la página: el mismo encabezado de las hojas con pasos" className="block">
          <div className="max-w-md rounded-box-l bg-card p-box-m">
            <StepHeader title="Zapatillas" step={{ current: 2, total: 6 }} onBack={() => {}} />
          </div>
        </Demo>
        <Demo uses={["ui/step-panel", "controls/option-tile"]} label="Pasos de una carga (StepPanel): en una caja de la página o, con sheet, en una hoja ahí mismo (ej: cargar algo de un día viejo sin ir al inicio). Las opciones son fichas grandes: en mosaico o una por fila con una frase abajo" className="block">
          <StepPanelDemo />
        </Demo>
        <Demo uses={["ui/pager-title"]} label="Título con flechas (de mood): pasar al día anterior o al siguiente desde la hoja del día. Las flechas no tienen círculo y la de la derecha se apaga al llegar a hoy" className="block">
          <div className="max-w-md rounded-box-l bg-card p-box-m">
            <StepHeader title={<PagerTitle onPrev={() => {}} nextDisabled prevLabel="Día anterior" nextLabel="Día siguiente">28 nov</PagerTitle>} onClose={() => {}}
              action={<Button size="sm" variant="secondary">Agregar</Button>} />
          </div>
        </Demo>
        <Demo uses={["ui/bottom-sheet"]} label="Hoja con un botón al lado de la cruz (ej: el micrófono de pay para dictar el gasto)" className="block">
          <div className="h-56 max-w-md overflow-hidden rounded-box-l">
            <BottomSheet inline open onOpenChange={() => {}} title="Nuevo gasto personal"
              action={<Button variant="outline" size="icon-sm" aria-label="Dictar el gasto"><Mic className="size-4" /></Button>}>
              <p className="text-sm text-muted-foreground">Categoría, detalle y monto.</p>
            </BottomSheet>
          </div>
        </Demo>
        <Demo uses={["ui/bottom-sheet", "ui/tooltip", "ui/sonner"]} label="Probalo: confirmación, hoja desde abajo, ayuda al pasar el mouse y aviso que se va solo (abajo al centro)">
          <Button variant="outline" onClick={() => setConfirmOpen(true)}>Confirmación</Button>
          <ConfirmSheet open={confirmOpen} onOpenChange={setConfirmOpen} title="Borrar pago" question="¿Borrar este pago?"
            detail="No se puede deshacer. El pago desaparece del historial." confirmLabel="Borrar"
            onConfirm={() => { setConfirmOpen(false); toast("Pago borrado") }} />

          <Button variant="outline" onClick={() => setSheetOpen(true)}>Hoja desde abajo</Button>
          <BottomSheet open={sheetOpen} onOpenChange={setSheetOpen} title="Filtros">
            <p className="text-sm text-muted-foreground">Todas las ventanas salen desde abajo.</p>
          </BottomSheet>

          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="ghost" size="icon" aria-label="Notificaciones">
                <Bell />
              </Button>
            </TooltipTrigger>
            <TooltipContent>Notificaciones</TooltipContent>
          </Tooltip>

          <Button
            variant="secondary"
            onClick={() =>
              toast.success("¡Guardado!", { description: "Tus cambios están a salvo." })
            }
          >
            Mostrar aviso
          </Button>
        </Demo>
        <Demo uses={["ui/empty-state"]} label="Estado vacío">
          <EmptyDemo />
        </Demo>
        <Demo uses={["ui/splash"]} label="Pantalla de carga al abrir la app: el fondo de la página y, centrados a 16px uno del otro, un círculo que gira, el nombre de la app y su nombre en japonés con el color de la app. Aparece a los 0,3 s y se va con un fundido. Probala en claro y en oscuro y con el color de cada app">
          <SplashPreview name="Pay" jp="ペイ — 家計簿" className="border border-input" />
        </Demo>
        <Demo uses={["ui/loading"]} label="Cargando adentro de una pantalla: el mismo círculo que gira, centrado y sin texto (nunca se muestra Cargando...). Aparece a los 0,3 s">
          <Loading className="w-full" />
        </Demo>
        <Demo uses={["ui/float-accordion"]} label="Acordeón flotante: tocalo y crece hacia arriba sobre la página">
          <div className="w-full max-w-md">
            <FloatAccordion title="Sugerencia para hoy" onInfo={() => setSheetOpen(true)}>
              <div className="divide-y divide-border text-sm">
                <p className="py-2.5">Nike Air Force</p>
                <p className="py-2.5">Levis 501</p>
                <p className="py-2.5">Uniqlo U</p>
              </div>
            </FloatAccordion>
          </div>
        </Demo>
      </div>
    </Section>
  )
}

function StepPanelDemo() {
  const [when, setWhen] = React.useState<number | null>(9)
  const parts = [
    { v: 6, label: "06:00 a 09:00", hint: "Temprano", icon: Sunrise },
    { v: 9, label: "09:00 a 12:00", hint: "Mañana", icon: Sun },
    { v: 21, label: "21:00 a 00:00", hint: "Noche", icon: Moon },
    { v: 0, label: "00:00 a 03:00", hint: "Madrugada", icon: Moon },
  ]
  return (
    <div className="flex h-96 max-w-md">
      <StepPanel title="¿Cuándo fue?" step={{ current: 6, total: 6 }} onBack={() => {}} onClose={() => {}}>
        <div className="grid flex-1 grid-cols-2 auto-rows-fr gap-box-2xs">
          {parts.map((p) => (
            <OptionTile key={p.v} icon={p.icon} hint={p.hint} selected={when === p.v} onClick={() => setWhen(p.v)}>{p.label}</OptionTile>
          ))}
        </div>
        <Button className="w-full">Guardar</Button>
      </StepPanel>
    </div>
  )
}
