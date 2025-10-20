/*
Cálculo del Área del Rectángulo: Define una función llamada calcularAreaRectangulo que tome dos parámetros (ancho y altura) y devuelva el área del rectángulo. 
Llama varias veces a la función con distintos datos.
*/
const calcularAreaRectangulo = (ancho: number, altura: number): number => {
    return ancho * altura;
}
console.log(`Área rectangulo 2*4 = ${calcularAreaRectangulo(2, 4)}`);
console.log(`Área rectangulo 2*8 = ${calcularAreaRectangulo(2, 8)}`);
console.log(`\n\n`);


/*
Crea una función llamada celsiusToFahrenheit que convierta una temperatura dada en grados Celsius a Fahrenheit. La fórmula es: F = (C * 9/5) + 32.
*/
const celsiusToFahrenheit = (celsius: number): number => {
    return (celsius * 9 / 5) + 32.
}
console.log(`20ºC es ${celsiusToFahrenheit(20)}ºF`);
console.log(`-4ºC es ${celsiusToFahrenheit(-4)}ºF`);
console.log(`40ºC es ${celsiusToFahrenheit(40)}ºF`);
console.log(`\n\n`);


/**
Crea una función llamada calcularDescuento que tome un total y un porcentaje de descuento como parámetros. Devuelve el importe con el descuento aplicado.
 */
const calcularDescuento = (total: number, porcentaje: number): number => {
    return total - (total * porcentaje / 100);
}
console.log(`100 total y 10% = ${calcularDescuento(100, 10)}`);
console.log(`\n\n`);


/*
Crea una función areaTriangulo que reciba la base y la altura y devuelva el área.
*/
const areaTriangulo = (base: number, altura: number): number => (base * altura) / 2;
console.log(`Área triángulo  2*4 = ${areaTriangulo(2, 4)}`);
console.log(`Área triángulo 2*8 = ${areaTriangulo(2, 8)}`);
console.log(`\n\n`);


/*
Número Par o Impar: Pide al usuario ingresar un número e imprime en la consola si es par o impar.
*/
const parImpar = (): void => {
    const dato: string | null = prompt(`Introduce un número`) ?? null;
    if (dato) {
        const num = +dato;
        if (isNaN(num)) {
            console.log(`${dato} NO es numérico`);
            return
        } else
            (num % 2 == 0) ? console.log(`${num} es par`) : console.log(`${num} es impar`);
    }
    console.log(`\n\n`);
}
//parImpar();


/*
Calculadora de Descuento: Pide al usuario ingresar el total de una compra y su edad. Aplica un descuento del 10% si la edad es mayor o igual a 60; de lo contrario, no aplica descuento.
*/
const calculadoraDescuento = (): number | undefined => {
    const totalCompra: string | null = prompt(`Introduce total de la compra`) ?? null;
    const edadPersona: string | null = prompt(`Introduce tu edad`) ?? null;
    if (totalCompra && edadPersona) {
        const total = +totalCompra;
        const edad = +edadPersona;
        if (!isNaN(total) && !isNaN(edad)) { // podría controlar la edad (4-120) y el importe (>0)
            if (edad >= 60)
                return calcularDescuento(total, 10);
            return total;
        }
    }
    return undefined;
}

function calculadoraDescuentoFun (): number | undefined {
    const totalCompra: string | null = prompt(`Introduce total de la compra`) ?? null;
    const edadPersona: string | null = prompt(`Introduce tu edad`) ?? null;
    if (totalCompra && edadPersona) {
        const total = +totalCompra;
        const edad = +edadPersona;
        if (!isNaN(total) && !isNaN(edad)) { // podría controlar la edad (4-120) y el importe (>0)
            if (edad >= 60)
                return calcularDescuento(total, 10);
            return total;
        }
    }
    return undefined;
}


// console.log(`Total a pagar = ${calculadoraDescuento ()}\n\n`);


/**
Clasificación de Números: Solicita al usuario ingresar dos números e imprime en la consola si el primero es mayor, menor o igual al segundo.
 */
const clasificacionNum = (): void => {
    const dato1: string | null = prompt(`Introduce un número`) ?? null;
    const dato2: string | null = prompt(`Introduce otro número`) ?? null;
    if (dato1 && dato2) {
        const num1 = +dato1;
        const num2 = +dato2;
        if (isNaN(num1) || isNaN(num2))
            return;

        if (num1 === num2) {
            console.log(`${num1} = ${num2}`);
        } else {
            (num1 > num2) ? console.log(`${num1} > ${num2}`) : console.log(`${num2} > ${num1}`);
        }
        console.log(`\n\n`);
    }
}
//clasificacionNum();


/*
Días de la semana: Pide al usuario ingresar un número del 1 al 7 e imprime el día de la semana correspondiente (1 = Lunes... 7=Domingo)
*/
const diasSemanas = (): void => {
    const dato: string | null = prompt(`Introduce un número del 1-7`) ?? null;
    if (dato) {
        const dia = +dato;
        if (!isNaN(dia)) {
            switch (dia) {
                case 1:
                    console.log('Lunes');
                    break;
                case 2:
                    console.log('Martes');
                    break;
                case 3:
                    console.log('Miércoles');
                    break;
                case 4:
                    console.log('Jueves');
                    break;
                case 5:
                    console.log('Viernes');
                    break;
                case 6:
                    console.log('Sábado');
                    break;
                case 7:
                    console.log('Domingo');
                    break;
                default:
                    console.log('Opción no válida');
            }
            console.log(`\n\n`);
        }
    }
}
//diasSemanas ();

/*
Tabla de multiplicar: Solicita al usuario ingresar un número e imprime en la consola la tabla de multiplicar del 1 al 10 de ese número usando un bucle for. 
Repite el ejercicio con el resto de bucles.
*/
const tablaMultiplicarFor = (num: number): void => {
    console.log("Tabla con FOR");
    for (let i = 1; i < 11; i++) {
        console.log(`${num}*${i}=${num * i}`);
    }
}

const tablaMultiplicarWhile = (num: number): void => {
    console.log("Tabla con WHILE");
    let i = 1
    while (i < 11) {
        console.log(`${num}*${i}=${num * i}`);
        i++
    }
}

const tablaMultiplicarDoWhile = (num: number): void => {
    console.log("Tabla con WHILE");
    let i = 1
    do {
        console.log(`${num}*${i}=${num * i}`);
        i++
    } while (i < 11);
}

const tablaMultiplicarForEach = (num: number): void => {
    console.log("Tabla con FOR EACH");
    const arr: number[] = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
    arr.forEach(i => {
        console.log(`${num}*${i}=${num * i}`);
    })
}

const tablaMultiplicar = (): void => {
    const dato: string | null = prompt(`Introduce un número`) ?? null;
    if (dato) {
        const num = +dato;
        if (!isNaN(num)) {
            tablaMultiplicarFor(num);
            tablaMultiplicarWhile(num);
            tablaMultiplicarDoWhile(num);
            tablaMultiplicarForEach(num);
            console.log(`\n\n`);
        }
    }
}

//tablaMultiplicar();

/*
Validación de Contraseña: Pide al usuario ingresar una contraseña. Si la contraseña es incorrecta, permite que la ingresen nuevamente hasta que sea correcta. 
*/
const validaContrasena = (): void => {
    const PASS_DEFECTO = '12345';
    let pass: string | null;
    do {
        pass = prompt(`Introduce una contraseña`) ?? null;
        if (pass !== PASS_DEFECTO) {
            console.log(`${pass} es inválida`);
        }
    } while (pass !== PASS_DEFECTO);
    console.log(`${pass} es válida\n\n`);
}
//validaContrasena();

/*
Crea una función que calcule el factorial de un número. Ejemplo: 5!=5×4×3×2×1=120. Debes validar que el número sea positivo, en caso contrario devolver error. Y 0! = 1
*/
const factorialRecursivo = (num: number): number => {
    if (num === 0)
        return 1;
    return num * factorialRecursivo(num - 1);
}
const factorialIterativo = (num: number): number => {
    let res = 1;
    for (let i = num; i > 1; i--) {
        res = res * i;
    }
    return res;
}

console.log(`Factorial recursivo de 5! = ${factorialRecursivo(5)}`);
console.log(`Factorial iterativo de 5! = ${factorialIterativo(5)}`);
console.log(`\n\n`);

/*
Crea una función calculadoraBasica(a, b, operacion) que reciba dos números y una operación (“suma”, “resta”, “multiplicacion”, “division”) 
y devuelva el resultado correspondiente. Controla la división entre cero.
*/

enum OPERACIONES {
    suma,
    resta,
    multiplicacion,
    division
};

const calculadoraBasica = (a: number, b: number, operacion: OPERACIONES): number => {
    let res;
    switch (operacion) {
        case OPERACIONES.suma:
            res = a + b;
            break;
        case OPERACIONES.resta:
            res = a - b;
            break
        case OPERACIONES.multiplicacion:
            res = a * b;
            break
        case OPERACIONES.division:
            if (b === 0) throw Error('No puedes dividir entre 0');
            res = a / b;
            break
    }
    return res;
}

calculadoraBasica(2, 2, OPERACIONES.suma);
calculadoraBasica(2, 2, OPERACIONES.resta);
calculadoraBasica(2, 2, OPERACIONES.multiplicacion);
calculadoraBasica(2, 2, OPERACIONES.division);
try {
    calculadoraBasica(2, 0, OPERACIONES.division);
} catch (e) {
    console.log(e);
}
console.log(`\n\n`);

/*
Crea una función clasificarNumero(num) que indique si un número es positivo, negativo o cero.
*/
const clasificarNumero = (num: number): void => {
    if (num === 0)
        console.log(`${num} es 0`);
    else {
        (num > 0) ? console.log(`${num} es positivo`) : console.log(`${num} es negativo`);
    }
}

clasificarNumero(0);
clasificarNumero(-2);
clasificarNumero(+2);
console.log(`\n\n`);


/*
Crea una función calcularPromedio(n1, n2, n3) que devuelva el promedio de tres notas y muestre si el alumno aprueba (≥5) o suspende.
*/
const calcularPromedio = (n1: number, n2: number, n3: number): number => {
    let res: number = (n1 + n2 + n3) / 3;
    const aprueba: string = (res >= 5) ? 'Aprueba' : 'Suspende';
    console.log(`Notas ${n1},${n2},${n3} - Media ${res.toFixed(2)} ${aprueba}`);
    return res;
}

calcularPromedio(2, 3.3, 4);
calcularPromedio(10, 2, 3);
console.log(`\n\n`);


/*
Define una función mayorDeTres(a, b, c) que devuelva el número más grande de los tres.
*/
const mayorDeTres = (n1: number, n2: number, n3: number): number => {
    let res = n1;

    if (n2 > n3)
        res = n2;
    else
        res = n3;

    if (n1 > res)
        res = n1

    return res;
}
console.log(`1,2,3 = ${mayorDeTres(1, 2, 3)}`);
console.log(`3,4,2 = ${mayorDeTres(3, 4, 2)}`);
console.log(`-3,-4,2 = ${mayorDeTres(-3, -4, 2)}`);
console.log(`\n\n`);

/*
Crea una función minutosAHoras(minutos) que devuelva cuántas horas y minutos son.
*/
const minutosAHoras = (min: number): string => {
    const horas = Math.floor(min / 60);
    const minutos = min % 60;
    return `${min} minutos = ${horas} hora y ${minutos} minutos`;
}
console.log(minutosAHoras(150));
console.log(minutosAHoras(60));
console.log(minutosAHoras(30));
console.log(`\n\n`);



/*
Crea una función convertirEurosADolares(euros, tasaCambio) que devuelva el valor equivalente en dólares.
*/
const convertirEurosADolares = (euros: number, tasaCambio: number = 1.17): number => euros * tasaCambio;
console.log(`2€ son ${convertirEurosADolares(2)}$`);
console.log(`2€ con tasa de cambio 1.5 son ${convertirEurosADolares(2, 1.5)}$`);
console.log(`\n\n`);

/*
Crea una función filtrarPares(listaNumeros) que devuelva un nuevo array con solo los números pares.
*/
const filtrarParesVsPRO = (listaNumeros: number[]): number[] => listaNumeros.filter(n => n % 2 === 0);
const filtrarPares = (listaNumeros: number[]): number[] => {
    const data: number[] = [];
    listaNumeros.forEach(num => {
        if (num % 2 === 0)
            data.push(num);
    })

    return data;
}

console.log(`Pares de [1,2,3,4,5,6,7] versión PRO: ${JSON.stringify(filtrarParesVsPRO([1, 2, 3, 4, 5, 6, 7]))}`);
console.log(`Pares de [1,2,3,4,5,6,7]: ${JSON.stringify(filtrarPares([1, 2, 3, 4, 5, 6, 7]))}`);
console.log(`\n\n`);


/**
 Crea una función invertirTexto(texto) que devuelva el texto al revés.
 */

const invertirTextoVsPro = (texto: string): string => texto.split('').reverse().join('');
const invertirTexto = (texto: string): string => {
    let rev = '';
    const arr = texto.split('');
    for (let i = arr.length - 1; i >= 0; i--) {
        rev += arr[i];
    }
    return rev;
}

console.log(`HOLA MUNDO al revés versión PRO: ${invertirTextoVsPro('HOLA MUNDO')}`);
console.log(`HOLA MUNDO al revés: ${invertirTexto('HOLA MUNDO')}`);
console.log(`\n\n`);


/**
 * Máximos y mínimos: maxMin(nums) que retorne {max, min} sin usar Math.max/min directamente sobre el array.
 */
interface MAXMIN {
    max: number;
    min: number;
}
const maxMin = (nums: number[]): MAXMIN | undefined => {
    let res: MAXMIN | undefined;

    let max = nums[0] || -1;
    let min = nums[0] || -1;

    for (let i = 1; i < nums.length; i++) {
        const aux = nums[i] || -1;
        if (aux > max) max = aux;
        if (aux < min) min = aux;
    }
    res = { max, min }

    return res;
}
console.log (`[-12,3.4,5,6,7,88] = ${JSON.stringify (maxMin([-12,3.4,5,6,7,88]))}`);
console.log(`\n\n`);