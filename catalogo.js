const filtros = document.querySelector('#filtros');
const busca = document.querySelector('#busca');
const categoria = document.querySelector('#categoria');
const lista = document.querySelector('#lista-projetos');
const mensagem = document.querySelector('#mensagem');
let dados;

async function iniciar() {
    try {
        dados = await carregarDados();
    } catch {
        mensagem.textContent = 'Não foi possível carregar os projetos. Tente recarregar a página.';
        return;
    }

    for (const item of dados.categorias) {
        categoria.add(new Option(item.nome, item.id));
    }
    filtros.hidden = false;
    mostrarProjetos();
}

function normalizarTexto(texto) {
    return texto.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

function mostrarProjetos() {
    const termo = normalizarTexto(busca.value.trim());
    const projetos = dados.projetos.filter(projeto => {
        const texto = normalizarTexto(projeto.nome + ' ' + projeto.descricao);
        const combinaBusca = texto.includes(termo);
        const combinaCategoria = categoria.value === '' || projeto.categoriaId === Number(categoria.value);
        return combinaBusca && combinaCategoria;
    });

    lista.replaceChildren();
    mensagem.textContent = projetos.length === 0 ? 'Nenhum projeto encontrado.' : '';

    for (const projeto of projetos) {
        const artigo = document.createElement('article');
        artigo.className = 'projeto';

        const titulo = document.createElement('h2');
        titulo.textContent = projeto.nome;
        const resumo = document.createElement('p');
        resumo.textContent = projeto.descricao.length > 140
            ? projeto.descricao.slice(0, 140) + '…'
            : projeto.descricao;
        const nomeCategoria = document.createElement('p');
        nomeCategoria.textContent = 'Categoria: '
            + (dados.categorias.find(item => item.id === projeto.categoriaId)?.nome ?? 'Sem categoria');

        const detalhes = document.createElement('a');
        detalhes.href = 'projeto.html?id=' + projeto.id;
        detalhes.textContent = 'Ver detalhes';
        detalhes.setAttribute('aria-label', 'Ver detalhes de ' + projeto.nome);
        artigo.append(titulo, resumo, nomeCategoria, detalhes);
        lista.append(artigo);
    }
}

filtros.addEventListener('submit', evento => evento.preventDefault());
busca.addEventListener('input', mostrarProjetos);
categoria.addEventListener('change', mostrarProjetos);
filtros.addEventListener('reset', evento => {
    evento.preventDefault();
    busca.value = '';
    categoria.value = '';
    mostrarProjetos();
});

iniciar();
