/*
Gestor de tareas
Crea:
    Clase Tarea con titulo, completada.
    Clase GestorTareas con una lista de tareas y métodos:
        agregarTarea(t: Tarea)
        completarTarea(titulo: string)
        mostrarPendientes()
*/

class Tarea {
  constructor(public titulo: string, public completada: boolean) {}
}

class GestorTarea {
  listaTarea: Tarea[] = [];

  constructor(tareas: Tarea[]) {
    this.listaTarea = tareas;
  }

  agregarTarea(nueva: Tarea): void {
    this.listaTarea.push(nueva);
  }

  completarTarea(titulo: string): void {
    const tarea = this.listaTarea.find((data) => data.titulo === titulo);
    if (tarea) tarea.completada = true;
  }

  mostrarPendientes() {
    const aux = this.listaTarea.filter((data) => !data.completada);
    console.log(`Listado de tareas pendientes: ${aux.length || "NINGUNA"}`);
    aux.forEach((data) => {
      console.log(`\tTarea ${data.titulo} sin completar`);
    });
  }

  mostrarTodas() {
    console.log(`Listado de tareas: ${this.listaTarea.length || "NINGUNA"}`);
    this.listaTarea.forEach((data) => {
      if (!data.completada) {
        console.log(
          `\tTarea ${data.titulo} - ${data.completada ? "ok" : "ko"}`
        );
      }
    });
  }
}

function probarTareas(): void {
  console.log("\n\nPROBANDO GESTOR TAREAS");
  let gestTarea: GestorTarea = new GestorTarea([
    new Tarea("Hacer la cama", true),
    new Tarea("Lavar platos", false),
    new Tarea("Colocar la habitación", false),
    new Tarea("Poner la lavadora", true),
    new Tarea("Comprar", false),
    new Tarea("Ir al instituto", false),
  ]);

  const nomb = "Sacar el perro";
  gestTarea.agregarTarea(new Tarea(nomb, false));
  gestTarea.mostrarTodas();
  gestTarea.completarTarea(nomb);
  gestTarea.mostrarPendientes();
}

probarTareas();
