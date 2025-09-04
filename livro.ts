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
    estoque: boolean;
    preco: number;

    //Métodos
    //exibir dados do livro
    exibirDadosLivro(): void;
    //adicionar livros no estoque
    adicionarLivrosEstoque(): void;
    //excluir livros do estoque
    excluirLivrosEstoque(): void;
    //vender livros
    venderLivros(): void;
}

class LivroFisico implements ILivraria {
    titulo: string;
    ano: number;
    isbn: string;
    autor: string;
    editora: string;
    estoque: boolean;
    preco: number;

    constructor(titulo: string, ano: number, isbn: string, autor: string, editora: string, estoque: boolean, preco: number){
        this.titulo = titulo;
        this.ano = ano;
        this.isbn = isbn;
        this.autor = autor;
        this.editora = editora;
        this.estoque = estoque;
        this.preco = preco;
    }

    exibirDadosLivro(): void {
        throw new Error("Method not implemented.");
    }
    adicionarLivrosEstoque(): void {
        throw new Error("Method not implemented.");
    }
    excluirLivrosEstoque(): void {
        throw new Error("Method not implemented.");
    }
    venderLivros(): void {
        throw new Error("Method not implemented.");
    }

}

class EBook implements ILivraria {
    titulo: string;
    ano: number;
    isbn: string;
    autor: string;
    editora: string;
    estoque: boolean;
    preco: number;
    private tamanhoArquivo: number;

    constructor(titulo: string, ano: number, isbn: string, autor: string, editora: string, estoque: boolean, preco: number, tamanhoArquivo: number){
        this.titulo = titulo;
        this.ano = ano;
        this.isbn = isbn;
        this.autor = autor;
        this.editora = editora;
        this.estoque = estoque;
        this.preco = preco;
        this.tamanhoArquivo = tamanhoArquivo;
    }

    exibirDadosLivro(): void {
        throw new Error("Method not implemented.");
    }
    adicionarLivrosEstoque(): void {
        throw new Error("Method not implemented.");
    }
    excluirLivrosEstoque(): void {
        throw new Error("Method not implemented.");
    }
    venderLivros(): void {
        throw new Error("Method not implemented.");
    }

}

class GerenciaLivraria {
    private livros: ILivraria[] = []
    addLivro(livro:ILivraria){
        this.livros.push(livro)
    }
}

const livro1 = new LivroFisico("Harry Potter", 2007, "1-1", "J.W", "Rocco", true, 50);
const ebook1 = new EBook("Harry Potter", 2007, "1-1", "J.W", "Rocco", true, 35, 500);