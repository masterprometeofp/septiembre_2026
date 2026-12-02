const lista = ["Primero", "Segundo", "Tercero", true, 25, {}];

const animales = ["Perro", "Gato", "Elefante", "Loro"];

// Longitud -> GO TO HELL
console.log(animales.length);
// Posición
console.log(animales[2]);

// Para sustituir un elemento podemos reasignarlo con su posición
animales[2] = "León";
console.log(animales);

// Para encontrar el ultimo elemento del array...
console.log(animales[animales.length - 1]);

// Métodos de arrays
const alumnos = ["Paco", "Julián"];

alumnos.push("María");
console.log(alumnos);
alumnos.pop();
console.log(alumnos);
alumnos.unshift("María");
console.log(alumnos);
alumnos.shift();
console.log(alumnos);

const movies = ["The Evil Dead", "Jurassic Park", "Dune", "The Thing"];

console.log(movies.slice(1, 3));
console.log(movies);

movies.splice(1, 2, "Spider-Man")
console.log(movies);

movies.reverse();
console.log(movies)

movies.sort()
console.log(movies)

const numeros = [1, 3, 6, 10, 20, 2, 78, 5, 12, 98, 9]
numeros.sort((a, b) => a - b);
console.log(numeros)

const movies2 = ["The Evil Dead", "Jurassic Park", "Dune", "The Thing"];
console.log(movies2.indexOf("Paco"))