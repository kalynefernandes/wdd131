const CHAVE_FILTRO_STORAGE = "vivacapilar_filtro_selecionado";
const CHAVE_SOLICITACAO_STORAGE = "vivacapilar_ultima_solicitacao";

const protocolosCapilares = [
  {
    id: "tricoscopia-preventiva",
    titulo: "Mapeamento e Prevenção Inicial",
    categoria: "prevencao",
    rotuloCategoria: "Prevenção",
    imagem: "imagens/protocolo-prevencao.jpg",
    alt: "Avaliação preventiva do couro cabeludo e dos fios",
    descricao: "Identificação precoce de sinais de afinamento e definição de hábitos diários para preservar a densidade capilar."
  },
  {
    id: "bioestimulo-folicular",
    titulo: "Fortalecimento Folicular Não Cirúrgico",
    categoria: "fortalecimento",
    rotuloCategoria: "Fortalecimento",
    imagem: "imagens/protocolo-fortalecimento.jpg",
    alt: "Protocolo focado no fortalecimento da raiz e dos fios",
    descricao: "Abordagem direcionada ao suporte nutricional e estímulo dos folículos para fios mais resistentes e encorpados."
  },
  {
    id: "equilibrio-couro-cabeludo",
    titulo: "Equilíbrio do Couro Cabeludo",
    categoria: "couro-cabeludo",
    rotuloCategoria: "Couro Cabeludo",
    imagem: "imagens/protocolo-couro-cabeludo.jpg",
    alt: "Cuidados voltados ao equilíbrio e limpeza do couro cabeludo",
    descricao: "Rotina de cuidado para controlar oleosidade, sensibilidade e desconfortos mantendo o ambiente folicular saudável."
  }
];

const containerProtocolos = document.querySelector("#lista-protocolos");
const resumoFiltro = document.querySelector("#resumo-filtro");
const botoesFiltro = document.querySelectorAll(".filtro-btn");
const botaoMenu = document.querySelector("#btn-menu");
const menuNavegacao = document.querySelector("#menu-navegacao");
const formularioOrientacao = document.querySelector("#form-orientacao");
const caixaFeedback = document.querySelector("#mensagem-confirmacao");

function obterProtocolosFiltrados(categoriaSelecionada) {
  if (categoriaSelecionada === "todos") {
    return protocolosCapilares;
  }
  return protocolosCapilares.filter((item) => item.categoria === categoriaSelecionada);
}

function atualizarBotaoAtivo(categoriaSelecionada) {
  botoesFiltro.forEach((botao) => {
    const estaAtivo = botao.dataset.categoria === categoriaSelecionada;
    botao.classList.toggle("ativo", estaAtivo);
  });
}

function renderizarProtocolos(categoriaSelecionada) {
  const itensFiltrados = obterProtocolosFiltrados(categoriaSelecionada);
  atualizarBotaoAtivo(categoriaSelecionada);

  resumoFiltro.textContent = `Exibindo ${itensFiltrados.length} protocolo(s) na categoria "${categoriaSelecionada}".`;

  containerProtocolos.innerHTML = itensFiltrados
    .map(
      (protocolo) => `
        <article class="cartao-protocolo">
          <img src="${protocolo.imagem}" alt="${protocolo.alt}" loading="lazy">
          <span class="etiqueta-categoria">${protocolo.rotuloCategoria}</span>
          <h3>${protocolo.titulo}</h3>
          <p>${protocolo.descricao}</p>
        </article>
      `
    )
    .join("");
}

function salvarPreferenciaNoStorage(chave, valor) {
  localStorage.setItem(chave, valor);
}

function tratarEnvioFormulario(evento) {
  evento.preventDefault();

  const nome = document.querySelector("#nome-paciente").value.trim();
  const contato = document.querySelector("#contato-paciente").value.trim();
  const objetivo = document.querySelector("#objetivo-foco").value;

  if (!nome || !contato || !objetivo) {
    caixaFeedback.textContent = "Por favor, preencha nome, contato e objetivo capilar antes de registrar.";
    return;
  }

  const registroSolicitacao = {
    nome,
    contato,
    objetivo,
    dataRegistro: new Date().toLocaleDateString("pt-BR")
  };

  salvarPreferenciaNoStorage(CHAVE_SOLICITACAO_STORAGE, JSON.stringify(registroSolicitacao));
  salvarPreferenciaNoStorage(CHAVE_FILTRO_STORAGE, objetivo);
  renderizarProtocolos(objetivo);

  caixaFeedback.textContent = `Solicitação registrada para ${nome} (${registroSolicitacao.dataRegistro}) com foco em "${objetivo}".`;
  formularioOrientacao.reset();
}

botaoMenu.addEventListener("click", () => {
  const estaAberto = menuNavegacao.classList.toggle("aberto");
  botaoMenu.setAttribute("aria-expanded", String(estaAberto));
});

botoesFiltro.forEach((botao) => {
  botao.addEventListener("click", () => {
    const categoriaEscolhida = botao.dataset.categoria;
    salvarPreferenciaNoStorage(CHAVE_FILTRO_STORAGE, categoriaEscolhida);
    renderizarProtocolos(categoriaEscolhida);
  });
});

formularioOrientacao.addEventListener("submit", tratarEnvioFormulario);

const filtroSalvo = localStorage.getItem(CHAVE_FILTRO_STORAGE) || "todos";
renderizarProtocolos(filtroSalvo);

const ultimaSolicitacaoSalva = localStorage.getItem(CHAVE_SOLICITACAO_STORAGE);
if (ultimaSolicitacaoSalva) {
  const dadosSalvos = JSON.parse(ultimaSolicitacaoSalva);
  caixaFeedback.textContent = `Última solicitação salva neste navegador: ${dadosSalvos.nome} (${dadosSalvos.dataRegistro}).`;
}