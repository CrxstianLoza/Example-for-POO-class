"use strict";
//let message: string = "poo con typescript desde cero";
//console.log(message)
Object.defineProperty(exports, "__esModule", { value: true });
//desarrole una algoritmo estudiante que trabaje con una materia donde se puedan observar las notas de laboratorio y parcial 1
class Poo {
    constructor(_nombre, _codigo, _laboratorio, _parcial) {
        this.nombre = _nombre;
        this.codigo = _codigo;
        this.laboratorio = _laboratorio;
        this.parcial = _parcial;
    }
    mostrarDatos() {
        console.log("Estudiante " + this.nombre + " Sus notas son: Laboratorio: " + this.laboratorio + " Parcial: " + this.parcial);
    }
}
let estudiante1 = new Poo('Cristian Francisco Loza', 'u20230488', 5, 7);
//estudiante1.mostrarDatos();
class Logica {
    constructor(nombre, lab1, lab2, lab3, par1, par2, par3) {
        this.nombre = nombre;
        this.lab1 = lab1;
        this.lab2 = lab2;
        this.lab3 = lab3;
        this.par1 = par1;
        this.par2 = par2;
        this.par3 = par3;
    }
    notaFinal() {
        let C1 = ((this.lab1 * 0.60) + (this.par1 * 0.40)) / 3;
        let C2 = ((this.lab2 * 0.60) + (this.par2 * 0.40)) / 3;
        let C3 = ((this.lab3 * 0.60) + (this.par3 * 0.40)) / 3;
        let NF = C1 + C2 + C3;
        console.log("El estudiante " + this.nombre + " tiene una nota final de: " + NF);
    }
}
let estudiante2 = new Logica('Cristian', 8, 7, 8, 8, 9, 10);
estudiante2.notaFinal();
//# sourceMappingURL=index.js.map