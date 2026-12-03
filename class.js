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
    constructor(nomeFuncionario, cargoFuncionario, salarioFuncionario, horasTrabalhadasFuncionario) {
        this.nome = nomeFuncionario
        this.cargo = cargoFuncionario
        this.salario = salarioFuncionario
        this.horasTralhada = horasTrabalhadasFuncionario
    }

    mostrarDados() {
        return `O funcionário ${this.nome} ocupa o cargo de ${this.cargo}, recebe um salário de R$ ${this.salario} e trabalhou ${this.horasTrabalhadasFuncionario} horas.`
    }

    aumentarSalario(porcertagem) {
        let aumentoSalario = (this.salario * porcertagem) / 100 + this.salario

        console.log(`O salario atual é ${this.salario}, após a alteração de ${porcertagem} % alterado ficou ${aumentoSalario} reais`);

    }

    alterarCargoFuncionario(cargo){
        let cargoFuturo = this.cargo
        cargoFuturo = cargo

        console.log(O funcionario exercia o cargo ${this.cargo} e foi alterado para ${this.cargoFuturo});
        
        }
        
    }


}

let funcionario = new Funcionario("Maria Joaquina", "Advocacia", 2000, 40)
let funcionario2 = new Funcionario("Cirilo", "Engenheiro", 2000, 40)
let funcionario3 = new Funcionario ("Jaime", "Dentista", 2000, 40)


console.log(funcionario.mostrarDados());
funcionario.aumentarSalario(10)

console.log(funcionario2.mostrarDados());
funcionario.aumentarSalario(15)

funcionario.alterarCargoFuncionario("Social Media")
console.log(funcionario.alterarCargoFuncionario());












