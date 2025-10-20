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
  constructor(public nombre: string, public notas: number) {}
}
class Profesor {
  constructor(public nombre: string, public asignatura: string) {}
}
class Curso {
  private profe: Profesor;
  private alum: Alumno[];

  constructor(p: Profesor, a: Alumno[]) {
    this.profe = p;
    this.alum = a;
  }

  agregarAlumno(nuevo: Alumno): void {
    this.alum.push(nuevo);
  }

  calcularMediaCurso(): number {
    if (this.alum.length === 0) return 0;
    let media = 0;
    this.alum.forEach((a) => (media += a.notas));
    return media / this.alum.length;
  }

  mostrarProfe(): void {
    const { nombre, asignatura } = this.profe;
    console.log(`El profe ${nombre} imparte ${asignatura}`);
  }

  debenRecuperar(): Alumno[] {
    const pendientes = this.alum.filter((a) => a.notas < 5);
    return pendientes;
  }
}

function probarSistemaEscolar(): void {
  console.log("\n\nPROBANDO SISTEMA ESCOLAR");
  let curso: Curso = new Curso(new Profesor("Eva", "Optativa"), [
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
  let nombres: string = "";
  aux.forEach((a, i) => {
    nombres += a.nombre;
    if (i < aux.length - 1) nombres += `, `;
  });
  console.log(`Deben recuperar: ${nombres}`);
}

probarSistemaEscolar();
