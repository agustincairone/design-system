import * as React from "react"

import { Button } from "@/components/ui/button"

// Pantalla de inicio de sesión de las apps: una caja blanca centrada con el emoji de la app (como imagen,
// así en Android también se ve el de Apple), el nombre, qué hace y "Continuar con Google".
export function LoginScreen({
  icon,
  name,
  description,
  onLogin,
  buttonLabel = "Continuar con Google",
  busy = false,
  busyLabel = "Entrando...",
}: {
  /** el emoji de la app como imagen, ej: <img src="/emoji-gift.png" alt="🎁" className="size-12" /> */
  icon?: React.ReactNode
  name: string
  description?: string
  onLogin: () => void
  buttonLabel?: string
  /** mientras se abre la ventana de Google: el botón se apaga y dice "Entrando..." */
  busy?: boolean
  busyLabel?: string
}) {
  return (
    <div data-slot="login-screen" className="flex min-h-dvh items-center justify-center bg-background p-box-m text-foreground">
      <div className="flex w-full max-w-sm flex-col items-center gap-box-xs rounded-box-l bg-card p-box-l text-center">
        {icon}
        <h1 className="title-box">{name}</h1>
        {description && <p className="text-sm text-muted-foreground">{description}</p>}
        <Button className="mt-box-m w-full" onClick={onLogin} disabled={busy}><GoogleIcon /> {busy ? busyLabel : buttonLabel}</Button>
      </div>
    </div>
  )
}

export function GoogleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" />
      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
    </svg>
  )
}
