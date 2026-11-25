const nota = 8;

if (nota >= 9 && nota <= 10) {
	console.log("Sobresaliente");
} else if (nota < 9 && nota >= 8) {
	console.log("Notable");
} else if (nota < 8 && nota >= 5) {
	console.log("Suficiente");
} else {
	console.log("Suspenso");
}

///////////////////////////

const carnet_de_conducir = true;
const edad = 18;

if (carnet_de_conducir && edad >= 18) {
	console.log("Puedes conducir");
} else {
	console.log("No puedes conducir");
}

///////////////////////////////////// TERNARIOS
carnet_de_conducir && edad >= 18
	? console.log("Puedes conducir")
	: console.log("No puedes conducir");

if (edad >= 18) {
	console.log("Hola");
}
