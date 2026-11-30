import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import * as React from "react";
import { LogOut, User } from "lucide-react";
// Perfil de las apps: arriba quién sos (ícono, nombre y mail), después las filas que la app quiera
// (ProfileRow, ej: Tema con el ThemeToggle) y al final "Cerrar sesión". Una caja blanca con divisores.
// Con `onDeleteAccount`, abajo va otra caja con "Eliminar cuenta" en rojo (la app pide confirmación).
export function ProfileCard({ name, email, onLogout, logoutLabel = "Cerrar sesión", onDeleteAccount, deleteAccountLabel = "Eliminar cuenta", children, }) {
    const card = (_jsxs("div", { "data-slot": "profile-card", className: "overflow-hidden rounded-box-l bg-card", children: [_jsxs("div", { className: "flex items-center gap-box-s border-b border-border p-box-m", children: [_jsx("div", { className: "flex size-10 shrink-0 items-center justify-center rounded-full bg-inset", children: _jsx(User, { className: "size-5" }) }), _jsxs("div", { className: "min-w-0", children: [_jsx("p", { className: "truncate text-sm font-medium", children: name || "Usuario" }), email && _jsx("p", { className: "truncate text-xs text-muted-foreground", children: email })] })] }), children, _jsxs("button", { type: "button", onClick: onLogout, className: "flex w-full items-center gap-box-xs p-box-m text-left text-sm font-medium hover:bg-card-hover", children: [_jsx(LogOut, { className: "size-4" }), " ", logoutLabel] })] }));
    if (!onDeleteAccount)
        return card;
    return (_jsxs("div", { className: "flex flex-col gap-box-gap", children: [card, _jsx("div", { className: "overflow-hidden rounded-box-l bg-card", children: _jsx("button", { type: "button", onClick: onDeleteAccount, className: "w-full p-box-m text-left text-sm font-medium text-destructive hover:bg-card-hover", children: deleteAccountLabel }) })] }));
}
/** Una fila del perfil: el nombre a la izquierda y el control a la derecha (ej: Tema + ThemeToggle) */
export function ProfileRow({ label, children }) {
    return (_jsxs("div", { "data-slot": "profile-row", className: "flex items-center justify-between gap-box-s border-b border-border p-box-m", children: [_jsx("span", { className: "text-sm font-medium", children: label }), children] }));
}
