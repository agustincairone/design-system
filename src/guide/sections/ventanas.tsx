// Guía, sección "Ventanas y avisos".
import * as React from "react"
import { toast } from "sonner"
import { Bell, Mic } from "lucide-react"

import { BottomSheet, ConfirmSheet, StepHeader } from "@/components/ui/bottom-sheet"
import { Button } from "@/components/ui/button"
import { FloatAccordion } from "@/components/ui/float-accordion"
import { SplashPreview } from "@/components/ui/splash"
import { Loading } from "@/components/ui/loading"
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
