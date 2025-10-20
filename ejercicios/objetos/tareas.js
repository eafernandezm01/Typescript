"use strict";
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
    titulo;
    completada;
    constructor(titulo, completada) {
        this.titulo = titulo;
        this.completada = completada;
    }
}
class GestorTarea {
    listaTarea = [];
    constructor(tareas) {
        this.listaTarea = tareas;
    }
    agregarTarea(nueva) {
        this.listaTarea.push(nueva);
    }
    completarTarea(titulo) {
        const tarea = this.listaTarea.find((data) => data.titulo === titulo);
        if (tarea)
            tarea.completada = true;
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
                console.log(`\tTarea ${data.titulo} - ${data.completada ? "ok" : "ko"}`);
            }
        });
    }
}
function probarTareas() {
    console.log("\n\nPROBANDO GESTOR TAREAS");
    let gestTarea = new GestorTarea([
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
