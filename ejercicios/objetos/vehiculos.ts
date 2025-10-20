/*
    Crea una clase base Vehiculo con propiedades marca, modelo y método mostrarInfo().
    Crea dos subclases:
        Coche con propiedad puertas.
        Moto con propiedad cilindrada.
    Ambas deben sobrescribir el método mostrarInfo().
*/
class Vehiculo {
  constructor(private marca: string, private modelo: string) {}

  mostrarInfo(): void {
    console.log(`${this.marca} ${this.modelo}`);
  }
}

class Coche extends Vehiculo {
  constructor(marca: string, modelo: string, private puertas: number) {
    super(marca, modelo);
  }

  override mostrarInfo(): void {
    console.log(`-------- COCHE --------`);
    super.mostrarInfo();
    console.log(`${this.puertas} puertas`);
  }
}

class Moto extends Vehiculo {
  constructor(marca: string, modelo: string, private cilindrada: number) {
    super(marca, modelo);
  }

  override mostrarInfo(): void {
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
