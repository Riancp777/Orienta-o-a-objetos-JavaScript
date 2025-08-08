class Filme{ // modelo de dados|"receita"
    constructor(titulo,ano,genero,diretor,ator,duracao){
        this.titulo = titulo;
        this.ano = ano;
        this.genero = genero;
        this.diretor = diretor;
        this.ator = ator;
        this.duracao = duracao;
    }

    Reproduzir(){
        console.log("Reproduzindo....");
    }

    Pausar(){
        console.log("Pausado ||");
    }

    Avançar(){
        console.log("Avançar >>");
    }

    Fechar(){
        console.log("Fechar X");
    }

    Ficha(){
        console.log("Título: " + Batman.titulo);
        console.log("Ano de lançamento: " + Batman.ano);
        console.log("Gênero: " + Batman.genero);
        this.Reproduzir();
        this.Avançar();
    }
}

var Batman = new Filme("Cavaleiro das Trevas", "2008","Ação/Crime","Christopher Nolan", "[ Christian Bale ]", "2h 32m" );

Batman.Ficha(); 