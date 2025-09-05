/* Você foi contratado para construir um sistema para gerenciamento dos livros de uma livraria. 
A princípio o proprietário irá trabalhar tanto com Livros Físicos como com EBook. 
Ambos os tipos de livros possuem as seguintes características: 
titulo, ano, isbn, preço, autor, editora, estoque. Preciso ter metodos para exibir dados do livro, bem como atualizar estoque
Para os ebooks precisamos adicionar também  o tamanho do arquivo.
Precisamos ter uma classe para gerenciar os livros da livraria: ela será responsável por adicionar, excluir, vender livros da livraria. 
Quando eu vendo um livro o estoque do livro será diminuído.
Use os conceitos de interface e classe além dos já conhecidos em Javascript para manipular arrays. 
Adicione alguns dados como exemplo e rode o código que não deve apresentar erros na tipagem durante a compilação / execução.*/

interface ILivraria {
    titulo: string;
    ano: number;
    isbn: string;
    autor: string;
    editora: string;
    estoque: number;
    preco: number;

    //Métodos
    //exibir dados do livro
    exibirDadosLivro(): void;
    //atualizar a quantidade de livros do estoque
    atualizarEstoque(quantidadeLivros: number): void;
}

class LivroFisico implements ILivraria {
    titulo: string;
    ano: number;
    isbn: string;
    autor: string;
    editora: string;
    estoque: number;
    preco: number;

    constructor(titulo: string, ano: number, isbn: string, autor: string, editora: string, estoque: number, preco: number){
        this.titulo = titulo;
        this.ano = ano;
        this.isbn = isbn;
        this.autor = autor;
        this.editora = editora;
        this.estoque = estoque;
        this.preco = preco;
    }
    atualizarEstoque(quantidadeLivros: number): void {
        this.estoque += quantidadeLivros;
    }

    exibirDadosLivro(): void {
        console.log(`\nDados do livro físico:`);
        console.log(`Título: ${this.titulo}`);
        console.log(`Ano: ${this.ano}`);
        console.log(`ISBN: ${this.isbn}`);
        console.log(`Autor: ${this.autor}`);
        console.log(`Editora: ${this.editora}`);
        console.log(`Quantidade no estoque: ${this.estoque}`);
        console.log(`Preço: R$ ${this.preco}`);
    }

}

class EBook implements ILivraria {
    titulo: string;
    ano: number;
    isbn: string;
    autor: string;
    editora: string;
    estoque: number;
    preco: number;
    private tamanhoArquivo: number;

    constructor(titulo: string, ano: number, isbn: string, autor: string, editora: string, estoque: number, preco: number, tamanhoArquivo: number){
        this.titulo = titulo;
        this.ano = ano;
        this.isbn = isbn;
        this.autor = autor;
        this.editora = editora;
        this.estoque = estoque;
        this.preco = preco;
        this.tamanhoArquivo = tamanhoArquivo;
    }
    atualizarEstoque(quantidadeLivros: number): void {
        this.estoque += quantidadeLivros;
    }

    exibirDadosLivro(): void {
        console.log(`\nDados do e-book:`);
        console.log(`Título: ${this.titulo}`);
        console.log(`Ano: ${this.ano}`);
        console.log(`ISBN: ${this.isbn}`);
        console.log(`Autor: ${this.autor}`);
        console.log(`Editora: ${this.editora}`);
        console.log(`Quantidade no estoque: ${this.estoque}`);
        console.log(`Preço: R$ ${this.preco}`);
        console.log(`Tamanho do arquivo: ${this.tamanhoArquivo}mb`);
    }

}

class GerenciaLivraria {
    private livros: ILivraria[] = []

    addLivro(livro:ILivraria){
        this.livros.push(livro)
    }

    exluirLivro(isbn: string): void{
        this.livros = this.livros.filter(livro => livro.isbn !== isbn);
        console.log(`\nLivro de ISBN ${isbn} excluído!`);
    }

    venderLivros(isbn: string): void {
        const livros = this.livros.find(livro => livro.isbn == isbn);
        if(livros && livros.estoque > 0){
            livros.atualizarEstoque(-1);
            console.log(`\nVenda do livro ${livros.titulo} concluída!`);
        } else {
            console.log(`\nLivro de ISBN ${isbn} indisponível!`);
        }
    }

    livrosNoEstoque(): void{
        console.log(`\nLivros disponíveis:`);
        this.livros.forEach(livro => livro.exibirDadosLivro());
    }
}

const livraria = new GerenciaLivraria();

const livro1 = new LivroFisico("Harry Potter", 2007, "1-1", "J.W", "Rocco", 5, 50);
const livro2 = new LivroFisico("Jogos Vorazes", 2008, "1-3", "Suzanne Collins", "Rocco", 3, 40);
const ebook1 = new EBook("Harry Potter", 2007, "1-2", "J.W", "Rocco", 4, 35, 500);
const ebook2 = new EBook("Jogos Vorazes", 2008, "1-4", "Suzanne Collins", "Rocco", 6, 20, 400);

livraria.addLivro(livro1);
livraria.addLivro(livro2);
livraria.addLivro(ebook1);
livraria.addLivro(ebook2);

livraria.livrosNoEstoque();
livraria.exluirLivro("1-4");
livraria.venderLivros("1-1");
livraria.venderLivros("1-7");
livraria.livrosNoEstoque();