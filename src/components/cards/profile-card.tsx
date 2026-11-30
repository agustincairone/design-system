import * as React from "react"
import { LogOut, User } from "lucide-react"

// Perfil de las apps: arriba quién sos (ícono, nombre y mail), después las filas que la app quiera
// (ProfileRow, ej: Tema con el ThemeToggle) y al final "Cerrar sesión". Una caja blanca con divisores.
// Con `onDeleteAccount`, abajo va otra caja con "Eliminar cuenta" en rojo (la app pide confirmación).
export function ProfileCard({
  name,
  email,
  onLogout,
  logoutLabel = "Cerrar sesión",
  onDeleteAccount,
  deleteAccountLabel = "Eliminar cuenta",
  children,
}: {
  name?: string | null
  email?: string | null
  onLogout: () => void
  logoutLabel?: string
  onDeleteAccount?: () => void
  deleteAccountLabel?: string
  children?: React.ReactNode
}) {
  const card = (
    <div data-slot="profile-card" className="overflow-hidden rounded-box-l bg-card">
      <div className="flex items-center gap-box-s border-b border-border p-box-m">
        <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-inset"><User className="size-5" /></div>
        <div className="min-w-0">
          <p className="truncate text-sm font-medium">{name || "Usuario"}</p>
          {email && <p className="truncate text-xs text-muted-foreground">{email}</p>}
        </div>
      </div>
      {children}
      <button type="button" onClick={onLogout} className="flex w-full items-center gap-box-xs p-box-m text-left text-sm font-medium hover:bg-card-hover">
        <LogOut className="size-4" /> {logoutLabel}
      </button>
    </div>
  )
  if (!onDeleteAccount) return card
  return (
    <div className="flex flex-col gap-box-gap">
      {card}
      <div className="overflow-hidden rounded-box-l bg-card">
        <button type="button" onClick={onDeleteAccount} className="w-full p-box-m text-left text-sm font-medium text-destructive hover:bg-card-hover">
          {deleteAccountLabel}
        </button>
      </div>
    </div>
  )
}

/** Una fila del perfil: el nombre a la izquierda y el control a la derecha (ej: Tema + ThemeToggle) */
export function ProfileRow({ label, children }: { label: string; children?: React.ReactNode }) {
  return (
    <div data-slot="profile-row" className="flex items-center justify-between gap-box-s border-b border-border p-box-m">
      <span className="text-sm font-medium">{label}</span>
      {children}
    </div>
  )
}
