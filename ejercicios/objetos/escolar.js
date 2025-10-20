"use strict";
/**
Sistema escolar.
Crea:
    Clase Alumno con nombre y notas.
    Clase Profesor con nombre y asignatura.
    Clase Curso con un array de alumnos y un profesor asignado.
        Métodos:
            agregarAlumno()
            calcularMediaCurso()
            mostrarProfesor()
 */
class Alumno {
    nombre;
    notas;
    constructor(nombre, notas) {
        this.nombre = nombre;
        this.notas = notas;
    }
}
class Profesor {
    nombre;
    asignatura;
    constructor(nombre, asignatura) {
        this.nombre = nombre;
        this.asignatura = asignatura;
    }
}
class Curso {
    profe;
    alum;
    constructor(p, a) {
        this.profe = p;
        this.alum = a;
    }
    agregarAlumno(nuevo) {
        this.alum.push(nuevo);
    }
    calcularMediaCurso() {
        if (this.alum.length === 0)
            return 0;
        let media = 0;
        this.alum.forEach((a) => (media += a.notas));
        return media / this.alum.length;
    }
    mostrarProfe() {
        const { nombre, asignatura } = this.profe;
        console.log(`El profe ${nombre} imparte ${asignatura}`);
    }
    debenRecuperar() {
        const pendientes = this.alum.filter((a) => a.notas < 5);
        return pendientes;
    }
}
function probarSistemaEscolar() {
    console.log("\n\nPROBANDO SISTEMA ESCOLAR");
    let curso = new Curso(new Profesor("Eva", "Optativa"), [
        new Alumno("Sara", 5),
        new Alumno("Pedro", 2),
        new Alumno("Iván", 10),
        new Alumno("Javier", 8),
        new Alumno("Samuel", 5.8),
        new Alumno("Celia", 7),
        new Alumno("Ana", 4.5),
    ]);
    curso.agregarAlumno(new Alumno("Silvia", 6));
    curso.mostrarProfe();
    console.log(`La nota media es: ${curso.calcularMediaCurso().toFixed(2)}`);
    let aux = curso.debenRecuperar();
    let nombres = "";
    aux.forEach((a, i) => {
        nombres += a.nombre;
        if (i < aux.length - 1)
            nombres += `, `;
    });
    console.log(`Deben recuperar: ${nombres}`);
}
probarSistemaEscolar();
