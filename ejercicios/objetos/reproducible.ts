/*
    Crea una interfaz Reproducible con método reproducir().
    Crea dos clases:
        Canción con título, artista.
        Vídeo con ttulo, duración.
    Ambas deben implementar reproducir() mostrando un mensaje en consola.
*/
interface Reproducible {
  reproducir(): void;
}

class Cancion implements Reproducible {
  private titulo: string;
  private artista: string;

  constructor(p_titulo: string, p_artista: string) {
    this.titulo = p_titulo;
    this.artista = p_artista;
  }

  reproducir(): void {
    console.log(`Canción: ${this.titulo} de ${this.artista}`);
  }
}

class Video implements Reproducible {
  constructor(public titulo: string, public duracion: number) {}

  reproducir(): void {
    console.log(`Vídeo: ${this.titulo} de ${this.duracion} minutos`);
  }
}

function probarReproducible(): void {
  console.log("\n\nPROBANDO REPRODUCIBLE");
  let lista: Reproducible[] = [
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
