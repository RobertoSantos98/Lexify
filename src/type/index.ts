
export interface Baralho {
    title: string,
    cards: Card[],
    data: Date,
    nivel: Nivel,
    image: string | null
}

export interface Card {
    word: string,
    translation: string,
    example: string,
    nivel: Nivel,
}

export type Nivel =
  | "Muito Fácil"
  | "Fácil"
  | "Mediano"
  | "Difícil"
  | "Muito Difícil";