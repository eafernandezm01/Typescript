"use strict";
class Cancion {
    titulo;
    artista;
    constructor(p_titulo, p_artista) {
        this.titulo = p_titulo;
        this.artista = p_artista;
    }
    reproducir() {
        console.log(`Canción: ${this.titulo} de ${this.artista}`);
    }
}
class Video {
    titulo;
    duracion;
    constructor(titulo, duracion) {
        this.titulo = titulo;
        this.duracion = duracion;
    }
    reproducir() {
        console.log(`Vídeo: ${this.titulo} de ${this.duracion} minutos`);
    }
}
function probarReproducible() {
    console.log("\n\nPROBANDO REPRODUCIBLE");
    let lista = [
        new Cancion("Levels", "Avicii"),
        new Video("El padrino", 180),
        new Cancion("Blue Fear", "Armin Van Buuren"),
        new Video("El Matrix", 120),
    ];
    lista.forEach((data) => {
        data.reproducir();
    });
}
probarReproducible();
