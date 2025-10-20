"use strict";
/*
    Crea dos interfaces:
        Volador con método volar()
        Nadador con método nadar()
    Crea una clase SuperHeroe que implemente ambas interfaces. Haz que los métodos impriman mensajes distintos.
*/
class SuperHeroe {
    personaje;
    constructor(personaje) {
        this.personaje = personaje;
    }
    nadar() {
        console.log(`${this.personaje} puede nadar`);
    }
    volar() {
        console.log(`${this.personaje} puede volar`);
    }
}
function probarSuperheroe() {
    console.log("\n\nPROBANDO SUPERHÉROES");
    const capi = new SuperHeroe("Capitana Marvel");
    capi.nadar();
    capi.volar();
}
probarSuperheroe();
