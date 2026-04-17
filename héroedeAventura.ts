class heroedeAventuras {
    nombre: string;
    nivel: number;
    estaVivo: boolean;
    fechaCreacion: Date;
    habilidades: string[];
    estadisticas: string;

    constructor(nombre: string, habilidades: string[], nivel: number, estaVivo: boolean, fechaCreacion: Date) {
        this.nombre = nombre;
        this.habilidades= habilidades;
        this.nivel = 1;
        this.estaVivo = true;
        this.fechaCreacion = new Date();
        this.estadisticas = '50'

    }
    recibirDanio(puntos: number): void {
    this.estaVivo = false;
    }

    subirNivel(): void {
    this.nivel++;
    }

    generarFicha(): string {
    return "Heroe: " + this.nombre + " - Nivel: " + this.nivel;
    }

}
