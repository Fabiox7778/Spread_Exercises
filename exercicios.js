console.log("Exercicio 1");

const numeros = [1, 2, 3];
const copiaNumeros = [...numeros];

console.log("numeros:", numeros);
console.log("copiaNumeros:", copiaNumeros);

console.log("------------------");

console.log("Exercicio 2");

const frutas = ["Maçã", "Banana"];
const novaLista = [...frutas];

novaLista.push("Laranja");

console.log("frutas:", frutas);
console.log("novaLista:", novaLista);

console.log("------------------");

console.log("Exercicio 3");

const cores = ["Azul", "Verde"];
const coresAtualizadas = [...cores];

coresAtualizadas.unshift("Vermelho");
console.log("coresAtualizadas:", coresAtualizadas);

console.log("------------------");

console.log("Exercicio 4");

const frontend = ["HTML", "CSS"];
const backend = ["Node", "SQL"];

const cursos = [...frontend, ...backend];
console.log("cursos:", cursos);

console.log("------------------");

console.log("Exercicio 5");

const alunos = ["Ana", "Carlos", "Marina"];
const alunosAtualizados = [...alunos];

alunosAtualizados.push("João");

console.log("alunosAtualizados:", alunosAtualizados);

console.log("------------------");

console.log("Exercicio 6");

const tarefasEx6 = ["Estudar", "Treinar"];
const tarefasAtualizadasEx6 = [...tarefasEx6];

tarefasAtualizadasEx6.push("Ler livro");

console.log("tarefasAtualizadasEx6:", tarefasAtualizadasEx6);

console.log("------------------");

console.log("Exercicio 7");

const aluno = {
	nome: "Lucas",
	idade: 17,
};
const alunoAtualizado = {
	...aluno,
	curso: "Desenvolvimento de Sistemas",
};

console.log("alunoAtualizado:", alunoAtualizado);

console.log("------------------");

console.log("Exercicio 8");
const produto = {
	nome: "Notebook",
	preco: 3000,
};
const produtoAtualizado = {
	...produto,
	preco: 3500,
};

console.log("produtoAtualizado:", produtoAtualizado);

console.log("------------------");

console.log("Exercicio 9");
const tarefasEx9 = [];
const tarefasFinaisEx9 = [...tarefasEx9];

tarefasFinaisEx9.push("Estudar JS", "Fazer exercício", "Dormir cedo");

console.log("tarefasFinaisEx9:", tarefasFinaisEx9);

console.log("------------------");

console.log("Exercicio 10");

const compras = ["Arroz", "Feijão"];
const comprasAtualizadas = [...compras];

comprasAtualizadas.push("Macarrão", "Leite", "Ovos");

console.log("comprasAtualizadas:", comprasAtualizadas);

console.log("------------------");

console.log("Desafio Final");

let tarefas = ["Estudar", "Treinar"];

tarefas.push("Programar");

tarefas.push("Assistir aula");

console.log("tarefasFinais:", tarefas);
