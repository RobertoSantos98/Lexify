import type { Nivel } from "../type";

export default function HandleNivel(nivel: Nivel): string {
  switch (nivel) {
    case "Muito Fácil":
      return "#15803d"; // verde-700 → mais fechado e natural
    case "Fácil":
      return "#4d7c0f"; // verde-800 → sutil e consistente
    case "Mediano":
      return "#a16207"; // amarelo-700 → dourado queimado, elegante
    case "Difícil":
      return "#b91c1c"; // vermelho-700 → forte sem ser neon
    case "Muito Difícil":
      return "#7f1d1d"; // vermelho-900 → profundo e sóbrio
    default:
      return "#52525b"; // neutral-600 → cinza para indefinido
  }
}