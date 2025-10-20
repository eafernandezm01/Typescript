/*
    Crea dos interfaces:
        Volador con método volar()
        Nadador con método nadar()
    Crea una clase SuperHeroe que implemente ambas interfaces. Haz que los métodos impriman mensajes distintos.
*/

interface Volador {
  volar(): void;
}

interface Nadador {
  nadar(): void;
}

class SuperHeroe implements Nadador, Volador {
  constructor(public personaje: string) {}

  nadar(): void {
    console.log(`${this.personaje} puede nadar`);
  }
  volar(): void {
    console.log(`${this.personaje} puede volar`);
  }
}

function probarSuperheroe(): void {
  console.log("\n\nPROBANDO SUPERHÉROES");
  const capi = new SuperHeroe("Capitana Marvel");
  capi.nadar();
  capi.volar();
}
probarSuperheroe();
