function Telefone(ddd, numero) {
    this.ddd = ddd;
    this.numero = numero;

    this.getDdd = function() { return this.ddd; };
    this.setDdd = function(novoDdd) { this.ddd = novoDdd; };

    this.dddCaixaAlta = function() { return String(this.ddd).toUpperCase(); };
    this.dddCaixaBaixa = function() { return String(this.ddd).toLowerCase(); };
}

function Endereco(estado, cidade, rua, numero) {
    this.estado = estado;
    this.cidade = cidade;
    this.rua = rua;
    this.numero = numero;

    this.getEstado = function() { return this.estado; };
    this.setEstado = function(novoEstado) { this.estado = novoEstado; };

    this.cidadeCaixaAlta = function() { return this.cidade.toUpperCase(); };
    this.cidadeCaixaBaixa = function() { return this.cidade.toLowerCase(); };
}

function Cliente(nome, telefone, email, endereco) {
    this.nome = nome;
    this.telefone = telefone;
    this.email = email;
    this.endereco = endereco;

    this.getNome = function() { return this.nome; };
    this.setNome = function(novoNome) { this.nome = novoNome; };
    
    this.nomeCaixaAlta = function() { return this.nome.toUpperCase(); };

    Object.defineProperty(this, 'descricao', {
        get: function() {
            return `--------------------------------\n` +
                   `Informações do Cliente:\n` +
                   `${this.nome}\n` +
                   `Telefone:\n` +
                   `DDD: ${this.telefone.ddd}\n` +
                   `Número: ${this.telefone.numero}\n` +
                   `Endereço:\n` +
                   `Rua: ${this.endereco.rua}\n` +
                   `Número: ${this.endereco.numero}\n` +
                   `Cidade: ${this.endereco.cidade}\n` +
                   `Estado: ${this.endereco.estado}\n` +
                   `--------------------------------`;
        }
    });
}

function ordenarClientesPorNome(lista) {
    return [...lista].sort((a, b) => {
        if (a.nome > b.nome) return 1;
        if (a.nome < b.nome) return -1;
        return 0;
    });
}


let tel1 = new Telefone('11', '91234-5678');
let end1 = new Endereco('SP', 'São Paulo', 'Rua das Flores', '100');

let tel2 = new Telefone('21', '99876-5432');
let end2 = new Endereco('RJ', 'Rio de Janeiro', 'Av. Central', '500');

let cli1 = new Cliente('Maria Silva', tel1, 'maria@email.com', end1);
let cli2 = new Cliente('João Santos', tel2, 'joao@email.com', end2);
let cli3 = new Cliente('Ana Pereira', tel1, 'ana@email.com', end1);

console.log(cli1.descricao);

console.log("\n--- Clientes Ordenados ---");
let lista = [cli1, cli2, cli3];
ordenarClientesPorNome(lista).forEach(c => console.log(c.nome));