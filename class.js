// Atividade 1 Cadastro de livros 
// Etapa 1: Criando a classe 
// Crie uma classe chamada Livro. 
// Dentro dela, crie um constructor que receba os seguintes parâmetros: 
// • titulo 
// • autor 
// • ano 
// • genero 
// Utilize o this para armazenar os valores recebidos nos atributos do objeto. 
// Etapa 2 Criando um método
// Dentro da classe Livro, crie um método chamado apresentarLivro(). 
// Esse método deverá exibir o título, autor, ano e gênero do livro. 
// Etapa 3 Criando objetos 
// Crie três objetos utilizando a classe Livro. 
// Utilize livros diferentes e informe todos os dados necessários durante a criação dos objetos. 
// Etapa 4 Utilizando os objetos 
// • Exiba o título do primeiro livro acessando diretamente seu atributo. 
// • Execute o método apresentarLivro() dos três objetos. 
// • Altere o gênero do segundo livro diretamente pelo objeto. 
// • Execute novamente o método do segundo livro para visualizar a alteração. 


class Livro {
    constructor(tituloLivro, autorLivro, anoLivro, generoLivro) {
        this.titulo = tituloLivro
        this.autor = autorLivro
        this.ano = anoLivro
        this.genero = generoLivro
    }
    apresentarLivro() {
        return `O livro ${this.titulo} foi escrito por ${this.autor}, pertence ao genero ${this.genero} e foi publicado no ano de ${this.ano}.`
    }

    alterarGeneroLivro(Genero) {
        if (Genero == "") {
            console.log("Por favor informe o genero do Livro!");
        }
        this.genero = Genero
    }
}

let livro1 = new Livro("O Pequeno Príncipe", "Antoine de Saint-Exupéry", 1943, "aventura")
let livro2 = new Livro("Hábitos Atômicos", "Jenes Clear", 2018, "Autoajuda")
let livro3 = new Livro("Pai Rico, Pai Pobre", "Robert Kiyosaki e Sharon Lechter", 1997, "mentalidade de riqueza")

console.log(livro1);
console.log(livro1.apresentarLivro());
console.log(livro2.apresentarLivro());
console.log(livro3.apresentarLivro());

livro2.alterarGeneroLivro("Comedia")
console.log(livro2.apresentarLivro());



// Atividade 2 Controle de funcionários
// Etapa 1  Criando a classe
// Crie uma classe chamada Funcionario.
// O constructor deverá receber:
// • nome
// • cargo
// • salario
// • horasTrabalhadas
// Armazene todas as informações utilizando this.
// Etapa 2  Criando um método de apresentação
// Crie um método chamado mostrarDados() que exiba todas as informações do funcionário.
// Etapa 3  Criando um método de reajuste
// Crie um método chamado aumentarSalario() que receba um percentual de aumento.
// O método deverá calcular o novo salário e atualizar o atributo salario.
// Exemplo: se o funcionário recebe R$ 2.000,00 e recebe um aumento de 10%, seu novo salário
// será R$ 2.200,00.
// Etapa 4  Criando objetos
// Crie dois objetos utilizando a classe Funcionario.
// Informe dados diferentes para cada funcionário.
// Etapa 5  Utilizando os métodos
// • Execute mostrarDados() para os dois funcionários.
// • Aplique um aumento de 10% no salário do primeiro funcionário.
// • Aplique um aumento de 15% no salário do segundo funcionário.
// • Execute novamente mostrarDados() para conferir os novos salários.
// • Altere diretamente o cargo do primeiro funcionário.
// • Exiba novamente os dados para verificar a alteração.

class Funcionario {
    constructor(nome, cargo, salario, horasTrabalhadas) {
        this.nomeFuncionario = nome
        this.cargoFuncionario = cargo
        this.salarioFuncionario = salario
        this.horasTrabalhadasFuncionario = horasTrabalhadas
    }

    mostrarDados() {
        console.log(`Nome Funcionario: ${this.nomeFuncionario}, Cargo: ${this.cargoFuncionario}, Salário: ${this.salarioFuncionario}, Horas Trabalhadas: ${this.horasTrabalhadasFuncionario}`)
    }

    aumentarSalario(porcentagem) {
        let aumento = (this.salarioFuncionario * porcentagem) / 100 + this.salarioFuncionario

        console.log(`Salário Atual: R$${this.salarioFuncionario} e reajuste de ${porcentagem}% do Salário, novo Salário: R$${aumento} `)

    }

    alterarCargo(cargo) {
        if (cargo == "") {
            console.log("Por favor informe o cargo do funcionario!");
        }
        this.cargoFuncionario = cargo
    }

}


let funcionario1 = new Funcionario("Maria Joaquina", "Advocacia", 2000, 40)
let funcionario2 = new Funcionario("Cirilo", "Engenheiro", 2000, 40)
let funcionario3 = new Funcionario("Jaime", "Dentista", 2000, 40)


console.log(funcionario1.mostrarDados());
funcionario1.aumentarSalario(10)

console.log(funcionario2.mostrarDados());
funcionario2.aumentarSalario(15)

funcionario3.alterarCargo("Social Media")
console.log(funcionario3.alterarCargo());

// Atividade 3 Sistema de gerenciamento de jogos 
// Etapa 1 Criando a classe 
// Crie uma classe chamada Jogo. 
// O constructor deverá receber: 
// • nome 
// • genero 
// • plataforma 
// • horasJogadas 
// • nota 
// Utilize this para armazenar as informações. 
// Etapa 2 Criando um método de apresentação 
// Crie um método chamado mostrarJogo() que apresente todas as informações cadastradas. 
// Etapa 3 Registrando horas jogadas 
// Crie um método chamado registrarHoras() que receba uma quantidade de horas e adicione 
// esse valor ao atributo horasJogadas. 
// Etapa 4 Atualizando a avaliação 
// Crie um método chamado avaliarJogo() que receba uma nota e atualize o atributo nota. 
// A nota deverá ser um número entre 0 e 10. Caso seja informado um valor fora desse 
// intervalo, o método deverá informar que a nota é inválida e não deverá alterar a avaliação 
// anterior. 
// Etapa 5 Criando objetos 
// Crie três objetos utilizando a classe Jogo. 
// Cadastre jogos diferentes, informando todos os atributos necessários.
// Etapa 6 Utilizando os métodos 
// • Exiba as informações dos três jogos. 
// • Registre 5 horas jogadas no primeiro jogo. 
// • Registre 12 horas jogadas no segundo jogo. 
// • Atualize a nota do primeiro jogo para 9. 
// • Tente atualizar a nota do segundo jogo para 11. 
// • Exiba novamente as informações dos três jogos. 
// • Acesse diretamente o atributo horasJogadas do terceiro jogo e altere seu valor. 
// • Exiba novamente as informações do terceiro jogo.

class Jogo {
    constructor(nome, genero, plataforma, horasJogadas, nota) {
        this.nome = nome
        this.genero = genero
        this.plataforma = plataforma
        this.horas = horasJogadas
        this.nota = nota
    }

    mostrarJogos() {
        console.log(`O jogo ${this.nome} pertence ao gênero ${this.genero}, está disponível na plataforma ${this.plataforma}, possui ${this.horasJogadas} horas jogadas e recebeu a nota ${this.nota}.`);
    }

    registroDeHoras(horas) {
        this.horasJogadas += horas
        console.log(`ele tem ${this.horasJogadas} horas do jogo ${this.nome} `);

    }

    avaliarJogo(avaliação) {
        this.nota += avaliação
        console.log(`ele tem ${this.nota} nota ${this.}`);


    }

}

let Jogo1 = new Jogo("GTA V", "Ação e aventura", "PC", 120, 9.5)
let Jogo2 = new Jogo("The Sims 4", "Simulação", "PC", 85, 9)
let Jogo3 = new Jogo("FIFA 25", "Esportes", "PlayStation 5", 60, 8.5)

console.log(Jogo1.mostrarJogos());

Jogo2.registroDeHoras();

