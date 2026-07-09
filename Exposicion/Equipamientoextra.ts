import { Personaje } from "./Personaje";

export abstract class EquipamientoExtra implements Personaje {
  protected personaje: Personaje;

  constructor(personaje: Personaje) {
    this.personaje = personaje;
  }

  obtenerPoder(): number {
    return this.personaje.obtenerPoder();
  }

  obtenerDescripcion(): string {
    return this.personaje.obtenerDescripcion();
  }
}