const mensagem = document.querySelector('#mensagem');

async function iniciar() {
    let dados;
    try {
        dados = await carregarDados();
    } catch {
        mensagem.textContent = 'Não foi possível carregar o projeto. Tente recarregar a página.';
        return;
    }

    const id = Number(new URLSearchParams(location.search).get('id'));
    const projeto = dados.projetos.find(item => item.id === id);
    if (!projeto) {
        mensagem.textContent = 'Projeto não encontrado. Volte ao catálogo para escolher outro.';
        return;
    }

    document.title = projeto.nome + ' | Catálogo de projetos';
    document.querySelector('#nome-projeto').textContent = projeto.nome;
    document.querySelector('#descricao').textContent = projeto.descricao;
    document.querySelector('#categoria-projeto').textContent =
        dados.categorias.find(item => item.id === projeto.categoriaId)?.nome ?? 'Sem categoria';
    document.querySelector('#tecnologia-projeto').textContent =
        dados.tecnologias.find(item => item.id === projeto.tecnologiaId)?.nome ?? 'Sem tecnologia';
    mensagem.textContent = '';
    document.querySelector('#detalhes').hidden = false;
}

iniciar();
