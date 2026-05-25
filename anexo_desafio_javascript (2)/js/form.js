// Classe Contato atualizada para receber a mensagem também
class Contato {
    constructor(nome, email, telefone, contato, mensagem) {
        this.nome = nome;
        this.email = email;
        this.telefone = telefone;
        this.contato = contato; // Corresponde ao tipo de contato
        this.mensagem = mensagem;
    }
}

function Post(form, event) {
    // Evita o recarregamento da página
    event.preventDefault();

    // Capturando os dados (atenção ao 'mensagem' com "m" minúsculo se mudar no HTML)
    let dadosContato = new Contato(
        form.elements["nome"].value, 
        form.elements["email"].value, 
        form.elements["telefone"].value, 
        form.elements["contato"].value,
        form.elements["mensagem"].value
    );

    // Executa a função enviar e mostra o console se for bem-sucedido
    if (Enviar(dadosContato)) {
        console.log("Dados enviados com sucesso: ", dadosContato);
    }

    return false;
}

function Enviar(dados) {
    // Validação corrigida com as propriedades certas do objeto 'dados'
    if (
        dados.nome.trim() === "" ||
        dados.email.trim() === "" ||
        dados.telefone.trim() === "" ||
        dados.contato.trim() === "Tipo de contato" || // Evita enviar com o texto padrão do select
        dados.mensagem.trim() === ""
    ) {
        alert("Por favor, preencha todos os campos obrigatórios.");
        return false;
    }

    // Mensagem de sucesso
    alert(
        "Obrigado " +
        dados.nome +
        "! Sua mensagem foi enviada com sucesso."
    );

    return true;
}