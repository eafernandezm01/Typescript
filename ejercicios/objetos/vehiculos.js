"use strict";
/*
    Crea una clase base Vehiculo con propiedades marca, modelo y método mostrarInfo().
    Crea dos subclases:
        Coche con propiedad puertas.
        Moto con propiedad cilindrada.
    Ambas deben sobrescribir el método mostrarInfo().
*/
class Vehiculo {
    marca;
    modelo;
    constructor(marca, modelo) {
        this.marca = marca;
        this.modelo = modelo;
    }
    mostrarInfo() {
        console.log(`${this.marca} ${this.modelo}`);
    }
}
class Coche extends Vehiculo {
    puertas;
    constructor(marca, modelo, puertas) {
        super(marca, modelo);
        this.puertas = puertas;
    }
    mostrarInfo() {
        console.log(`-------- COCHE --------`);
        super.mostrarInfo();
        console.log(`${this.puertas} puertas`);
    }
}
class Moto extends Vehiculo {
    cilindrada;
    constructor(marca, modelo, cilindrada) {
        super(marca, modelo);
        this.cilindrada = cilindrada;
    }
    mostrarInfo() {
        console.log(`-------- MOTO --------`);
        super.mostrarInfo();
        console.log(`${this.cilindrada} CV`);
    }
}
console.log("\n\nPROBANDO VEHÍCULOS");
const moto = new Moto("Kawasaki", "666", 200);
moto.mostrarInfo();
const coche = new Coche("Audi", "A3", 5);
coche.mostrarInfo();
