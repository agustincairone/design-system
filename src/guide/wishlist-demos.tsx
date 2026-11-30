// Guía: ejemplos de las piezas de wishlist (ficha de producto, caja para pegar una imagen y resumen vertical).
import * as React from "react"

import { ProductCard, ProductPhoto, ProductRow, type ProductItem } from "@/components/cards/product-card"
import { ImagePasteBox } from "@/components/ui/image-paste-box"
import { SheetSummary } from "@/components/ui/bottom-sheet"

// Foto de ejemplo (en la app, cada producto tiene la que pegaste)
const photo = (fill: string) =>
  "data:image/svg+xml;utf8," +
  encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400"><rect x="110" y="70" width="180" height="260" rx="40" fill="${fill}"/><circle cx="200" cy="160" r="48" fill="#fff" opacity=".35"/><circle cx="200" cy="265" r="34" fill="#fff" opacity=".2"/></svg>`)

const SAMPLE: ProductItem[] = [
  { url: "https://example.com/parlante", title: "Parlante portátil gris oscuro", image: photo("#44403b"), zoom: 0.9, category: "Tecnología", subcategories: ["Audio"] },
  { url: "https://example.com/parlante-turquesa", title: "Parlante portátil turquesa", image: photo("#0d9488"), category: "Tecnología", subcategories: ["Audio"] },
]

export function ProductCardsDemo() {
  return (
    <div className="flex w-full flex-col gap-box-m">
      <div className="grid max-w-md grid-cols-2 gap-box-gap">
        {SAMPLE.map((p) => <ProductCard key={p.url} item={p} onEdit={() => {}} onDelete={() => {}} />)}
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
        image={<ProductPhoto src={SAMPLE[0].image} zoom={SAMPLE[0].zoom} className="aspect-square h-full max-w-full" />}
        fields={[
          { label: "Nombre", value: SAMPLE[0].title, wide: true },
          { label: "Categoría", value: "Tecnología" },
          { label: "Subcategoría", value: "Audio" },
        ]}
      />
    </div>
  )
}
