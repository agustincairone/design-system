// Guía, sección "Tarjetas y listas".
import * as React from "react"
import { Check, Shirt, Wallet, X } from "lucide-react"

import { ExpandList, ExpandRow, ExpandRowItem } from "@/components/controls/expand-row"
import { BottomSheet } from "@/components/ui/bottom-sheet"
import { Badge } from "@/components/ui/badge"
import { Demo, Section } from "@/guide/layout"
import { ItemCardsDemo, ScoresDemo, TallCardsDemo } from "@/guide/guide-demos"
import { EditableListDemo, EditListSheetDemo, LinkCardsDemo } from "@/guide/link-demos"
import { EditRowsDemo, ProductCardsDemo, ProductDetailDemo, ProfileDemo, ShareLinkDemo } from "@/guide/wishlist-demos"
import { StatCardsDemo } from "@/guide/no-coke-demos"
import { InfoCard } from "@/components/cards/info-card"
import { DotList } from "@/components/ui/dot-list"
import { Briefcase, Newspaper, Users } from "lucide-react"
import { IconListDemo } from "@/guide/gesture-demos"

// Filas que se abren (ej: gastos por mes en Análisis de pay)
function ExpandRowsDemo() {
  return (
    <div className="w-full max-w-sm">
        <ExpandRow defaultOpen title="Noviembre 2026" sub="IPC 2,2%" right={<span className="font-medium text-brand-text">$758.070</span>}>
          <ExpandRow defaultOpen title="🏠 Casa" right={<span className="font-medium text-muted-foreground">$561.770</span>}>
            <ExpandRowItem label="🛒 Supermercado" value="$320.000" />
            <ExpandRowItem label="⚡ Servicios" value="$241.770" />
          </ExpandRow>
          <ExpandRow title="🤖 Personal" right={<span className="font-medium text-muted-foreground">$76.300</span>}>
            <ExpandRowItem label="💊 Farmacia" value="$76.300" />
          </ExpandRow>
        </ExpandRow>
        <ExpandRow title="Octubre 2026" sub="IPC 2,7%" right={<span className="font-medium text-brand-text">$638.070</span>}>
          <ExpandRowItem label="🛒 Supermercado" value="$638.070" />
        </ExpandRow>
        <ExpandRow title="Septiembre 2026" sub="Sin gastos para abrir" right={<span className="font-medium text-brand-text">$0</span>} />
      </div>
  )
}

// Una fila del ejemplo: el nombre a la izquierda y las piezas a la derecha
function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
      <span className="eyebrow w-40 shrink-0">{label}</span>
      <div className="flex flex-wrap items-center gap-2">{children}</div>
    </div>
  )
}

function LabelsDemo() {
  return (
    <div className="flex flex-col gap-4">
      <Row label="Sin ícono">
        <Badge>Principal</Badge>
        <Badge variant="secondary">Secundario</Badge>
        <Badge variant="outline">Con borde</Badge>
        <Badge variant="destructive">Peligro</Badge>
      </Row>
      <Row label="Con ícono">
        <Badge><Check /> Pagado</Badge>
        <Badge variant="secondary"><Shirt /> Remera</Badge>
        <Badge variant="outline"><Wallet /> Servicios</Badge>
        <Badge variant="destructive"><X /> Vencido</Badge>
      </Row>
    </div>
  )
}

// Filas que se abren adentro de una hoja: de lado a lado (ej: las recaídas de no-coke)
function ExpandRowsSheetDemo() {
  return (
    <BottomSheet inline open onOpenChange={() => {}} title="Mis recaídas">
      <ExpandList flush>
        <ExpandRow defaultOpen title="03/11/2026" sub="14:00 hs · Dos semanas" right={<span className="font-medium text-brand-text">16 días</span>}>
          <ExpandRowItem label="Litros evitados" value="22 L" />
          <ExpandRowItem label="Cafeína evitada" value="1700 mg" />
        </ExpandRow>
        <ExpandRow title="17/10/2026" sub="21:00 hs · Dos semanas" right={<span className="font-medium text-brand-text">20 días</span>}>
          <ExpandRowItem label="Litros evitados" value="28 L" />
        </ExpandRow>
      </ExpandList>
    </BottomSheet>
  )
}

export function ListasSection() {
  return (
    <Section
      id="listas"
      title="Tarjetas y listas"
      description="Para mostrar cosas: fichas con foto, filas que se abren, labels, estrellas y datos con puntaje. Y la lista que se edita, para administrar una lista."
    >
      <div className="grid gap-4">
        <Demo uses={["cards/item-card"]} label="Fichas de prenda: grilla de 3, chiquita y fila. La elegida con borde del color de la app (blanco en oscuro)">
          <ItemCardsDemo />
        </Demo>
        <Demo uses={["cards/item-card"]} label="Ficha alta: grilla de 2, foto vertical y texto a la izquierda, con lugar para estrellas">
          <TallCardsDemo />
        </Demo>
        <Demo uses={["cards/link-card"]} label="Fichas de un link: grilla de 2 con la imagen apaisada y el botón para abrir, y fila de la lista. Ícono del sitio, editar y borrar, y la categoría con la estrellita del color de la app" className="block">
          <LinkCardsDemo />
        </Demo>
        <Demo uses={["cards/product-card"]} label="Fichas de un producto (de wishlist): la foto cuadrada entera, con el zoom que se le dio, y encima buscar en Google Lens y abrir el link. Nombre de hasta 2 líneas, editar y borrar, y la categoría con la estrellita. Y la fila de la lista" className="block">
          <ProductCardsDemo />
        </Demo>
        <Demo uses={["cards/product-card"]} label="Detalle de un producto (de wishlist): lo que se abre al tocar la ficha. Foto grande sobre el gris, nombre, categoría, el precio, la descripción (que no va en la ficha) y Dónde comprarlo (Google Shopping) como botón principal">
          <ProductDetailDemo />
        </Demo>
        <Demo uses={["cards/share-link-card"]} label="Compartir con un link (de wishlist): sin compartir, el botón para crear el link; compartido, el link en una caja gris, Copiar y Compartir, ver cómo la ven y dejar de compartir en rojo">
          <ShareLinkDemo />
        </Demo>
        <Demo uses={["cards/profile-card"]} label="Perfil: quién sos, las filas que la app quiera (ej: Tema) y Cerrar sesión, en una caja blanca con divisores. Si la app lo permite, abajo Eliminar cuenta en rojo">
          <ProfileDemo />
        </Demo>
        <Demo uses={["ui/icon-list"]} label="Lista con ícono (de gesture): el ícono del color de la app, o un emoji, a la izquierda y el texto a la derecha. Con título, el texto va abajo en gris">
          <IconListDemo />
        </Demo>
        <Demo uses={["cards/stat-card"]} label="Fichas de un dato (de no-coke): el número con su unidad arriba a la izquierda; qué es y a cuánto equivale abajo a la izquierda, con el espacio libre en el medio. Con explicación, toda la ficha se toca y lleva la (i)">
          <StatCardsDemo />
        </Demo>
        <Demo uses={["cards/info-card"]} label="Caja con título y explicación (de mood): el título arriba a la izquierda (con count, el número entre paréntesis en gris) y la (i) a la derecha, que abre la explicación; abajo una línea gris opcional, lo que lleve (un gráfico) y, con insight, lo que se lee del gráfico en una caja gris al final. La caja no se toca entera, solo la (i)">
          <InfoCardDemo />
        </Demo>
        <Demo uses={["ui/dot-list"]} label="Lista de puntitos (de mood): el nombre con su ícono, un puntito por cada vez y el porcentaje en semibold con la cantidad en gris. Las filas con flechita se abren y muestran abajo, en gris, con qué vinieron juntas (+ Plata). Se abre una a la vez">
          <DotListDemo />
        </Demo>
        <Demo uses={["ui/stars", "ui/chip"]} label="Estrellas (14px en las fichas, 16px en el detalle) y datos con puntaje: sólo muestran, no se tocan">
          <ScoresDemo />
        </Demo>
        <Demo uses={["controls/expand-row"]} label="Filas que se abren: lo de adentro aparece abajo, con una línea entre fila y fila y corrido a la derecha (el tercer nivel en gris). Los montos quedan en una misma columna">
          <ExpandRowsDemo />
        </Demo>
        <Demo uses={["controls/expand-row"]} label="Filas que se abren en una hoja (ExpandList flush): de lado a lado, con el texto alineado con el título, como la lista que se edita en una hoja">
          <ExpandRowsSheetDemo />
        </Demo>
        <Demo uses={["controls/expand-row"]} label="Filas que te llevan a otro lado (con onClick): el dato a la izquierda, el valor actual en gris a la derecha (cortado con … si es largo), una miniatura si hace falta y la flecha ›. Para editar algo ya cargado: cada fila va directo a ese dato">
          <EditRowsDemo />
        </Demo>
        <Demo uses={["controls/editable-list"]} label="Lista que se edita: para administrar una lista (ej: categorías y subcategorías). Lápiz para cambiar el nombre ahí mismo, tacho para borrar (la app pide confirmación), las de adentro se abren y + Agregar al final" className="block">
          <EditableListDemo />
        </Demo>
        <Demo uses={["controls/editable-list"]} label="Lista que se edita en una hoja: los cambios se juntan y se guardan con Confirmar. Cancelar (o la cruz) pregunta si estás seguro cuando hay cambios sin guardar">
          <EditListSheetDemo />
        </Demo>
        <Demo uses={["ui/badge"]} label="Labels: sólo muestran un estado o una categoría, no se tocan" className="block">
          <LabelsDemo />
        </Demo>
      </div>
    </Section>
  )
}

function InfoCardDemo() {
  return (
    <div className="flex w-full max-w-md flex-col gap-box-gap">
      <InfoCard title="¿Cómo te sentís en la semana?" text="Los lunes suelen ser tus peores días." onInfo={() => {}}>
        <div className="h-16 rounded-box-s bg-inset" />
      </InfoCard>
      <InfoCard title="Tus momentos" count={230} insight="Diciembre viene mejor que noviembre (3,5 contra 3,3)." onInfo={() => {}}>
        <div className="h-16 rounded-box-s bg-inset" />
      </InfoCard>
      <InfoCard title="Sin explicación">
        <div className="h-10 rounded-box-s bg-inset" />
      </InfoCard>
    </div>
  )
}

function DotListDemo() {
  return (
    <div className="w-full max-w-md rounded-box-l bg-card p-box-l">
      <DotList total={20} items={[
        { label: "Trabajo", icon: Briefcase, n: 9, sub: [{ label: "Plata", n: 4 }, { label: "Amigos", icon: Users, n: 2 }] },
        { label: "Noticias", icon: Newspaper, n: 5 },
        { label: "Amigos", icon: Users, n: 3 },
      ]} />
    </div>
  )
}
