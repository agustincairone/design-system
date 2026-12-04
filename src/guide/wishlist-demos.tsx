// Guía: ejemplos de las piezas de wishlist (ficha de producto, caja para pegar una imagen y resumen vertical).
import * as React from "react"

import { ProductCard, ProductDetail, ProductPhoto, ProductRow, type ProductItem } from "@/components/cards/product-card"
import { ExpandList, ExpandRow } from "@/components/controls/expand-row"
import { ImagePasteBox } from "@/components/ui/image-paste-box"
import { SheetSummary } from "@/components/ui/bottom-sheet"
import { ShareLinkCard } from "@/components/cards/share-link-card"
import { ProfileCard, ProfileRow } from "@/components/cards/profile-card"
import { LoginScreen } from "@/components/ui/login-screen"
import { Stepper } from "@/components/controls/stepper"
import { Button } from "@/components/ui/button"
import { X } from "lucide-react"

// Foto de ejemplo (en la app, cada producto tiene la que pegaste)
const photo = (fill: string) =>
  "data:image/svg+xml;utf8," +
  encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400"><rect x="110" y="70" width="180" height="260" rx="40" fill="${fill}"/><circle cx="200" cy="160" r="48" fill="#fff" opacity=".35"/><circle cx="200" cy="265" r="34" fill="#fff" opacity=".2"/></svg>`)

const SAMPLE: ProductItem[] = [
  { url: "https://example.com/parlante", title: "Parlante portátil gris oscuro", description: "Parlante bluetooth chico y resistente al agua, ideal para llevar a la playa o de viaje", image: photo("#44403b"), zoom: 0.9, category: "Tecnología", subcategories: ["Audio"], price: { min: 82000, max: 96500, at: "2026-12-02", sources: [{ store: "Mercado Libre", url: "https://example.com/ml", price: 82000 }, { store: "Tienda de audio", url: "https://example.com/audio", price: 89900 }, { store: "Otra tienda", url: "https://example.com/otra", price: 96500 }] } },
  { url: "https://example.com/parlante-turquesa", title: "Parlante portátil turquesa", image: photo("#0d9488"), price: { min: 98000, max: 98000, at: "2026-12-02", abroad: true }, category: "Tecnología", subcategories: ["Audio"] },
]

export function ProductCardsDemo() {
  return (
    <div className="flex w-full flex-col gap-box-m">
      <div className="grid max-w-md grid-cols-2 gap-box-gap">
        {SAMPLE.map((p) => <ProductCard key={p.url} item={p} onEdit={() => {}} onDelete={() => {}} onOpen={() => {}} />)}
      </div>
      <div className="max-w-md">
        <ProductRow item={SAMPLE[0]} onEdit={() => {}} onDelete={() => {}} />
      </div>
    </div>
  )
}

export function ImagePasteBoxDemo() {
  const [src, setSrc] = React.useState<string | null>(null)
  const [zoom, setZoom] = React.useState(1)
  return (
    <div className="grid w-full gap-box-m md:grid-cols-2">
      <div className="flex h-80 flex-col">
        <ImagePasteBox onPaste={() => { setSrc(photo("#db2777")); setZoom(1) }} emptyTitle="Pegá la imagen del producto" emptyText="Copiala de la tienda y pegala acá" />
      </div>
      <div className="flex h-80 flex-col">
        <ImagePasteBox src={src ?? photo("#db2777")} zoom={zoom} onZoomChange={setZoom} onPaste={() => setSrc(photo("#0d9488"))} />
      </div>
    </div>
  )
}

export function VerticalSummaryDemo() {
  return (
    <div className="flex h-96 w-full max-w-xs flex-col">
      <SheetSummary
        vertical
        image={<ProductPhoto src={SAMPLE[0].image} zoom={SAMPLE[0].zoom} className="size-full" />}
        fields={[
          { label: "Nombre", value: SAMPLE[0].title, wide: true },
          { label: "Categoría", value: "Tecnología" },
          { label: "Subcategoría", value: "Audio" },
        ]}
      />
    </div>
  )
}

export function ShareLinkDemo() {
  const [shared, setShared] = React.useState(true)
  return (
    <div className="grid w-full max-w-md gap-box-m">
      <ShareLinkCard shared={shared} url="https://wishlist-jade-zeta.vercel.app/w/abc123" onCreate={() => setShared(true)}
        onCopy={() => {}} onShare={() => {}} onStop={() => setShared(false)}
        emptyTitle="Compartí tu wishlist" sharedTitle="Tu wishlist está compartida" />
    </div>
  )
}

export function ProfileDemo() {
  return (
    <div className="w-full max-w-md">
      <ProfileCard name="Agustín" email="nombre@mail.com" onLogout={() => {}} onDeleteAccount={() => {}}>
        <ProfileRow label="Tema"><span className="text-sm text-muted-foreground">Claro</span></ProfileRow>
      </ProfileCard>
    </div>
  )
}

export function LoginDemo() {
  return (
    <div className="w-full max-w-md overflow-hidden rounded-box-l [&>[data-slot=login-screen]]:min-h-0 [&>[data-slot=login-screen]]:py-box-l">
      <LoginScreen icon={<span className="text-5xl leading-none">🎁</span>} name="Wishlist" description="Guardá los productos que querés" onLogin={() => {}} />
    </div>
  )
}

/** El Stepper sobre una foto (variante photo): el zoom (sin valor) y "sacar fondo" (con % y cancelar) */
export function PhotoStepperDemo() {
  const [zoom, setZoom] = React.useState(1)
  const [cut, setCut] = React.useState(50)
  return (
    <div className="flex w-full max-w-sm items-center justify-between rounded-box-s bg-inset p-box-xs">
      <Stepper variant="photo" showValue={false} value={zoom} min={0.5} max={2} step={0.05} onChange={setZoom} label="Zoom" />
      <Stepper variant="photo" value={cut} min={0} max={100} step={10} format={(v) => `${v}%`} onChange={setCut} label="Cuánto borra">
        <Button type="button" variant="raised" size="icon-sm" aria-label="Cancelar"><X /></Button>
      </Stepper>
    </div>
  )
}

export function ProductDetailDemo() {
  return (
    <div className="w-full max-w-sm rounded-box-l bg-card p-box-l">
      <ProductDetail item={SAMPLE[0]} />
    </div>
  )
}

export function EditRowsDemo() {
  const item = SAMPLE[0]
  return (
    <div className="w-full max-w-sm">
      <ExpandList>
        <ExpandRow title="Imagen" onClick={() => {}} media={<ProductPhoto src={item.image} zoom={item.zoom} small surface="white" className="size-10" />} />
        <ExpandRow title="Nombre" right={item.title} onClick={() => {}} />
        <ExpandRow title="Descripción" right={item.description} onClick={() => {}} />
        <ExpandRow title="Categoría" right={item.category} onClick={() => {}} />
        <ExpandRow title="Subcategoría" right={item.subcategories?.[0]} onClick={() => {}} />
        <ExpandRow title="Link" right="example.com" onClick={() => {}} />
      </ExpandList>
    </div>
  )
}
