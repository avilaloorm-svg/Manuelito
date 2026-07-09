import { Personaje } from "./Personaje";

export class Aldeano implements Personaje {
  private poderBase: number;

  constructor(poderBase: number = 10) {
    this.poderBase = poderBase;
  }

  obtenerPoder(): number {
    return this.poderBase;
  }

  obtenerDescripcion(): string {
    return "Aldeano";
  }
}