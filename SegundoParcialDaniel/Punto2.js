const libros = [];

function agregarLibro(titulo, autor, año, isbn) {
    const libro = {
        titulo,
        autor,
        año,
        isbn
    };
    libros.push(libro);
    console.log(`Libro agregado: "${titulo}" por ${autor}`);
}

function listarLibros() {
    if (libros.length === 0) {
        console.log("No hay libros en la lista.");
        return;
    }

    console.log("Lista de libros:");
    libros.forEach((libro, index) => {
        console.log(`${index + 1}. "${libro.titulo}" - ${libro.autor} (${libro.año}) | ISBN: ${libro.isbn}`);
    });
}

function buscarLibros(criterio) {
    const resultado = libros.filter(libro =>
        libro.titulo.toLowerCase().includes(criterio.toLowerCase()) ||
        libro.autor.toLowerCase().includes(criterio.toLowerCase())
    );

    if (resultado.length === 0) {
        console.log(`No se encontro libros que coinciden con: "${criterio}"`);
    } else {
        console.log(`Resultados para "${criterio}":`);
        resultado.forEach((libro, index) => {
            console.log(`${index + 1}. "${libro.titulo}" - ${libro.autor} (${libro.año}) | ISBN: ${libro.isbn}`);
        });
    }
}
