import { EquipamientoExtra } from "./Equipamientoextra";
import { Personaje } from "./Personaje";

export class ArmaduraPesada extends EquipamientoExtra {
  private readonly poderExtra: number = 15;

  constructor(personaje: Personaje) {
    super(personaje);
  }

  obtenerPoder(): number {
    return super.obtenerPoder() + this.poderExtra;
  }

  obtenerDescripcion(): string {
    return `${super.obtenerDescripcion()} + Armadura Pesada`;
  }
}