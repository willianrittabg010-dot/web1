const chaveDados = 'web1-catalogo-v1';

async function carregarDados() {
    const dadosSalvos = localStorage.getItem(chaveDados);
    let dados;

    if (dadosSalvos === null) {
        const resposta = await fetch('dados.json');
        if (!resposta.ok) throw new Error('Arquivo de dados indisponível');
        dados = await resposta.json();
    } else {
        dados = JSON.parse(dadosSalvos);
    }

    if (!dados || !['projetos', 'categorias', 'tecnologias'].every(chave => Array.isArray(dados[chave]))) {
        throw new Error('Dados inválidos');
    }
    return dados;
}
