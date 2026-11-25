const gtavi = {
	titulo: "Grand Theft Auto: VI",
	desarrolladora: "Rockstar Games",
	pegi: 18,
	precio: 70,
	plataformas: ["PlayStation 5", "Xbox Series X"],
};

// CRUD -> Create Read Update Delete

//Acceder
console.log(gtavi.desarrolladora)
console.log(gtavi["desarrolladora"])
//Modificar
gtavi.precio = 100
console.log(gtavi)
//Crear
gtavi.stock = true
console.log(gtavi)
//Eliminar
delete gtavi.stock
console.log(gtavi)