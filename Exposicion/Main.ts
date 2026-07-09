import { Personaje } from "./Personaje";
import { Aldeano } from "./Aldeano";
import { ArmaduraPesada } from "./Armadurapesada";
import { EspadaFuego } from "./Espadafuego";

const base: Personaje = new Aldeano();
const conArmadura: Personaje = new ArmaduraPesada(base);
const personajeFinal: Personaje = new EspadaFuego(conArmadura);

console.log("Descripción:", personajeFinal.obtenerDescripcion());
console.log("Poder final:", personajeFinal.obtenerPoder());