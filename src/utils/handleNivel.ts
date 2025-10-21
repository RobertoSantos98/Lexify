import type { Nivel } from "../type";

export default function HandleNivel(nivel: Nivel): string {
  switch (nivel) {
    case "Muito Fácil":
      return "#22C55E"; // verde escuro (green-500)
    case "Fácil":
      return "#86EFAC"; // verde claro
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