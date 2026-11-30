import { Copy, ExternalLink, Link2, Share2 } from "lucide-react"

import { Button } from "@/components/ui/button"

// Compartir algo con un link público de solo lectura (de wishlist: "Compartir mi wishlist").
// - Sin compartir: ícono, qué es y el botón para crear el link.
// - Compartido: qué puede hacer quien lo recibe, el link en una caja gris (`inset`), Copiar y Compartir
//   (el menú de compartir del celu), y abajo "Ver cómo la ven" y "Dejar de compartir" (en rojo).
// La app guarda si está compartido y arma el link; la tarjeta solo muestra.
export function ShareLinkCard({
  shared,
  url,
  onCreate,
  onCopy,
  onShare,
  onStop,
  emptyTitle = "Compartí tu lista",
  emptyText = "Creá un link para que otros la vean. Solo van a poder mirar.",
  createLabel = "Crear link público",
  sharedTitle = "Tu lista está compartida",
  sharedText = "Cualquiera con este link puede verla. No puede editar ni borrar nada.",
  viewLabel = "Ver cómo la ven",
  stopLabel = "Dejar de compartir",
}: {
  shared: boolean
  url: string
  onCreate: () => void
  onCopy: () => void
  onShare: () => void
  onStop: () => void
  emptyTitle?: string
  emptyText?: string
  createLabel?: string
  sharedTitle?: string
  sharedText?: string
  viewLabel?: string
  stopLabel?: string
}) {
  if (!shared) {
    return (
      <div data-slot="share-link-card" className="flex flex-col items-center gap-box-m rounded-box-l bg-card p-box-l text-center">
        <Share2 aria-hidden className="size-8 text-primary" />
        <div className="flex flex-col gap-box-2xs">
          <p className="text-sm font-medium">{emptyTitle}</p>
          <p className="text-sm text-muted-foreground">{emptyText}</p>
        </div>
        <Button className="w-full" onClick={onCreate}><Link2 /> {createLabel}</Button>
      </div>
    )
  }
  return (
    <div data-slot="share-link-card" className="flex flex-col gap-box-m rounded-box-l bg-card p-box-m">
      <div className="flex flex-col gap-box-2xs">
        <p className="text-sm font-medium">{sharedTitle}</p>
        <p className="text-sm text-muted-foreground">{sharedText}</p>
      </div>
      <div className="flex items-center gap-box-xs rounded-box-s bg-inset p-box-s">
        <Link2 aria-hidden className="size-4 shrink-0 text-muted-foreground" />
        <span className="min-w-0 flex-1 truncate text-sm">{url.replace(/^https?:\/\//, "")}</span>
      </div>
      <div className="flex gap-box-xs *:flex-1">
        <Button variant="secondary" onClick={onCopy}><Copy /> Copiar</Button>
        <Button onClick={onShare}><Share2 /> Compartir</Button>
      </div>
      <div className="flex items-center justify-between">
        <Button variant="link" asChild><a href={url} target="_blank" rel="noopener noreferrer"><ExternalLink /> {viewLabel}</a></Button>
        <Button variant="destructive-link" onClick={onStop}>{stopLabel}</Button>
      </div>
    </div>
  )
}
