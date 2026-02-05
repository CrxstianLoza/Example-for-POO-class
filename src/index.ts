//let message: string = "poo con typescript desde cero";
//console.log(message)

//desarrole una algoritmo estudiante que trabaje con una materia donde se puedan observar las notas de laboratorio y parcial 1

class Poo{
    nombre: string;
    codigo: string;
    laboratorio:number;
    parcial: number;

constructor(_nombre:string, _codigo:string, _laboratorio:number, _parcial:number){
    this.nombre = _nombre;
    this.codigo = _codigo;
    this.laboratorio = _laboratorio;
    this.parcial = _parcial
}

public mostrarDatos(): void{
    console.log("Estudiante "+this.nombre+ " Sus notas son: Laboratorio: " +this.laboratorio +" Parcial: " +this.parcial )
}
}

let estudiante1 = new Poo('Cristian Francisco Loza', 'u20230488', 5, 7)

//estudiante1.mostrarDatos();



class Logica{
    nombre: string;
    lab1: number;
    lab2: number;
    lab3: number;
    par1: number;
    par2: number;
    par3: number;

constructor(nombre:string, lab1: number, lab2: number, lab3: number, par1: number, par2: number, par3: number){
    this.nombre = nombre;
    this.lab1 = lab1;
    this.lab2 = lab2;
    this.lab3 = lab3;
    this.par1 = par1;
    this.par2 = par2;
    this.par3 = par3;
}
public notaFinal(): void{
    let C1 = ((this.lab1*0.60) + (this.par1 * 0.40))/3;
    let C2 = ((this.lab2*0.60) + (this.par2 * 0.40))/3;
    let C3 = ((this.lab3*0.60) + (this.par3 * 0.40))/3;

    let NF = C1 + C2 + C3;

    console.log("El estudiante " + this.nombre +" tiene una nota final de: " +NF)
}
}

let estudiante2 = new Logica('Cristian', 8, 7, 8, 8, 9, 10)

estudiante2.notaFinal();