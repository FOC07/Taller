// Algoritmo de recomendación tipo Netflix / Amazon

function recomendarProducto(historial) {

    // Regla 1: videojuegos
    if (historial.includes("videojuegos")) {
        return "Recomendación: accesorios gamer";
    }

    // Regla 2: ciencia ficción
    if (historial.includes("ciencia ficcion")) {
        return "Recomendación: películas de ciencia ficción";
    }

    // Regla 3: terror
    if (historial.includes("terror")) {
        return "Recomendación: series de terror";
    }

    // Regla 4: libros
    if (historial.includes("libros")) {
        return "Recomendación: libros populares";
    }

    // Regla 5: sin historial
    if (historial.length === 0) {
        return "Recomendación: productos populares";
    }

    // Regla general
    return "Recomendación: contenido similar a tus gustos";
}


// PRUEBAS DEL ALGORITMO

let usuario1 = ["videojuegos"];
let usuario2 = ["ciencia ficcion"];
let usuario3 = ["terror"];
let usuario4 = [];
let usuario5 = ["libros"];

console.log("Usuario 1:", recomendarProducto(usuario1));
console.log("Usuario 2:", recomendarProducto(usuario2));
console.log("Usuario 3:", recomendarProducto(usuario3));
console.log("Usuario 4:", recomendarProducto(usuario4));
console.log("Usuario 5:", recomendarProducto(usuario5));