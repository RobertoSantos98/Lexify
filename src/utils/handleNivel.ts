import type { Nivel } from "../type";

export default function HandleNivel(nivel: Nivel): string {
  switch (nivel) {
    case "Muito Fácil":
      return "#34D399"; // verde claro
    case "Fácil":
      return "#60A5FA"; // azul claro
    case "Mediano":
      return "#FACC15"; // amarelo
    case "Difícil":
      return "#F87171"; // vermelho claro
    case "Muito Difícil":
      return "#B91C1C"; // vermelho escuro
    default:
      return "#9CA3AF"; // cinza neutro
  }
}