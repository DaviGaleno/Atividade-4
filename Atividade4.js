function arraysExercicio() {

  let nomes = ["Ana", "Bruno", "Carlos", "Daniela", "Eduardo"];
  console.log("terceiro nome:", nomes[2]);

  nomes.push("Fernanda");
  nomes.unshift("Zé");
  console.log("Array apos adiçoes:", nomes);

  nomes.pop();
  console.log("Array apos remover o último nome:", nomes);

  let numeros = [2, 4, 6, 8];
  let dobrados = numeros.map(num => num * 2);
  console.log("Array dobrado:", dobrados);

  let lista = [1, 3, 5, 7, 9];
  let maioresQue5 = lista.filter(num => num > 5);
  console.log("Numeros maiores que 5:", maioresQue5);
}
