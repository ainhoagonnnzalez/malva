// context/sesion.js
// El "contexto" de la sesión: así cualquier componente sabe si hay alguien dentro
// sin tener que pasar props de padre a hijo.
import { createContext, useContext } from "react";

export const SesionContexto = createContext(null);

// Atajo para usarlo: const { usuaria, entrar, salir } = useSesion();
export function useSesion() {
  return useContext(SesionContexto);
}
