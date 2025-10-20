"use strict";
/*
    Crea una clase Cuenta con método retirar().
    Crea una subclase CuentaPremium que sobrescriba el método para permitir descubierto hasta -500 €.
*/
class Cuenta {
    saldo;
    constructor(saldo) {
        this.saldo = saldo;
    }
    retirar(cantidad) {
        let retirado = false;
        if (cantidad && this.saldo - cantidad >= 0) {
            this.saldo -= cantidad;
            retirado = true;
        }
        return retirado;
    }
    getSaldo() {
        return this.saldo;
    }
}
class CuentaPremium extends Cuenta {
    retirar(cantidad) {
        let retirado = false;
        if (cantidad && this.saldo - cantidad > -500) {
            this.saldo -= cantidad;
            retirado = true;
        }
        return retirado;
    }
}
function probarCuenta() {
    console.log('\n\nPROBANDO CUENTAS');
    let cuentaNormal = new Cuenta(200);
    console.log(`Saldo en cuenta normal: ${cuentaNormal.getSaldo()}`);
    let retirado = cuentaNormal.retirar(50);
    console.log(`\t${(retirado) ? 'Se ha retirado 50' : 'No se ha podido retirar 50'} - Saldo en cuenta: ${cuentaNormal.getSaldo()}`);
    retirado = cuentaNormal.retirar(201);
    console.log(`\t${(retirado) ? 'Se ha retirado 201' : 'No se ha podido retirar 201'} - Saldo en cuenta: ${cuentaNormal.getSaldo()}`);
    let cuentaVip = new CuentaPremium(200);
    console.log(`Saldo en cuenta vip: ${cuentaVip.getSaldo()}`);
    retirado = cuentaVip.retirar(50);
    console.log(`\t${(retirado) ? 'Se ha retirado 50' : 'No se ha podido retirar 50'} - Saldo en cuenta: ${cuentaVip.getSaldo()}`);
    retirado = cuentaVip.retirar(201);
    console.log(`\t${(retirado) ? 'Se ha retirado 201' : 'No se ha podido retirar 201'} - Saldo en cuenta: ${cuentaVip.getSaldo()}`);
    retirado = cuentaVip.retirar(801);
    console.log(`\t${(retirado) ? 'Se ha retirado 801' : 'No se ha podido retirar 801'} - Saldo en cuenta: ${cuentaVip.getSaldo()}`);
}
probarCuenta();
