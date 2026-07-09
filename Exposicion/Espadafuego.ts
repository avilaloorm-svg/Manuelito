import { EquipamientoExtra } from "./Equipamientoextra";
import { Personaje } from "./Personaje";

export class EspadaFuego extends EquipamientoExtra {
  private readonly poderExtra: number = 25;

  constructor(personaje: Personaje) {
    super(personaje);
  }

  obtenerPoder(): number {
    return super.obtenerPoder() + this.poderExtra;
  }

  obtenerDescripcion(): string {
    return `${super.obtenerDescripcion()} + Espada de Fuego`;
  }
}