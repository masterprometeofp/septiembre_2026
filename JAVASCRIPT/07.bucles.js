/* for (let i = 0; i < 4; i++) {
    console.log("Hola", i)
} */

/* const movies = ["The Evil Dead", "Jurassic Park", "Dune", "The Thing"];
                        //4
for (let i = 0; i < movies.length; i++){
    const movie = movies[i];
    console.log(movie)
} */

const puntos = [4, 7, 3, 9, 3, 6];

let total = 0;

for (let i = 0; i < puntos.length; i++) {
	const punto = puntos[i];
	total += punto;
}

console.log(total);

const numeros = [1, 2, 3, 4, 5, 6, 7, 8];

const numeros_dobles = [];

for (let i = 0; i < numeros.length; i++) {
	const numero_doble = numeros[i] * 2;
	numeros_dobles.push(numero_doble);
}

console.log(numeros_dobles);

//

/* for (let i = 0; i < emails.length; i++){
    const email = emails[i].trim().toLowerCase();
    emails_corregidos.push(email)
}

console.log(emails_corregidos) */

const emails = [" fulaNiTo@gmAil.cOm   ", "PACO@GMAIL.COM", "maRia@GmAil.CoM"];

const emails_corregidos = [];

for (const email of emails) {
	emails_corregidos.push(email.trim().toLowerCase());
}

console.log(emails_corregidos)