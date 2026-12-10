const CHAVE_SOLICITACAO = "vivacapilar_ultima_solicitacao";

const protocolosCapilares = [
  {
    id: "mapeamento-prevencao",
    titulo: "Mapeamento e Prevenção Inicial",
    categoria: "prevencao",
    rotuloCategoria: "PREVENÇÃO",
    imagem: "imagens/protocolo-prevencao.jpg",
    alt: "Acompanhamento de prevenção capilar e análise dos fios",
    descricao: "Identificação precoce de sinais de afinamento e definição de hábitos diários para preservar a densidade capilar."
  },
  {
    id: "fortalecimento-folicular",
    titulo: "Fortalecimento Folicular Não Cirúrgico",
    categoria: "fortalecimento",
    rotuloCategoria: "FORTALECIMENTO",
    imagem: "imagens/protocolo-fortalecimento.jpg",
    alt: "Aplicação de cuidado de fortalecimento folicular no couro cabeludo",
    descricao: "Abordagem direcionada ao suporte nutricional e estímulo dos folículos para fios mais resistentes e encorpados."
  },
  {
    id: "equilibrio-couro-cabeludo",
    titulo: "Equilíbrio do Couro Cabeludo",
    categoria: "couro-cabeludo",
    rotuloCategoria: "COURO CABELUDO",
    imagem: "imagens/protocolo-couro-cabeludo.jpg",
    alt: "Avaliação do equilíbrio e saúde do couro cabeludo",
    descricao: "Rotina de cuidado para controlar oleosidade, sensibilidade e desconfortos mantendo o ambiente folicular saudável."
  }
];

function filtrarProtocolos(categoriaSelecionada) {
  if (categoriaSelecionada === "todos") {
    return protocolosCapilares;
  }
  return protocolosCapilares.filter((protocolo) => protocolo.categoria === categoriaSelecionada);
}

function renderizarProtocolos(categoriaSelecionada = "todos") {
  const listaContainer = document.querySelector("#lista-protocolos");
  const statusFiltro = document.querySelector("#status-filtro");

  if (!listaContainer) {
    return;
  }

  const listaFiltrada = filtrarProtocolos(categoriaSelecionada);

  if (statusFiltro) {
    statusFiltro.textContent = `Exibindo ${listaFiltrada.length} protocolo(s) na categoria "${categoriaSelecionada}".`;
  }

  const cartoesHtml = listaFiltrada.map((item) => `
    <article class="cartao-protocolo">
      <img src="${item.imagem}" alt="${item.alt}" loading="lazy">
      <div class="cartao-corpo">
        <span class="etiqueta-categoria">${item.rotuloCategoria}</span>
        <h3>${item.titulo}</h3>
        <p>${item.descricao}</p>
      </div>
    </article>
  `);

  listaContainer.innerHTML = cartoesHtml.join("");
}

function configurarFiltros() {
  const botoesFiltro = document.querySelectorAll(".filtro-btn");

  if (botoesFiltro.length === 0) {
    return;
  }

  botoesFiltro.forEach((botao) => {
    botao.addEventListener("click", () => {
      const categoria = botao.dataset.categoria;

      botoesFiltro.forEach((btn) => btn.classList.remove("ativo"));
      botao.classList.add("ativo");

      renderizarProtocolos(categoria);
    });
  });
}

function exibirSolicitacaoSalva() {
  const retornoBox = document.querySelector("#retorno-solicitacao");
  const selectObjetivo = document.querySelector("#objetivo-capilar");

  if (!retornoBox) {
    return;
  }

  const dadosSalvosTexto = localStorage.getItem(CHAVE_SOLICITACAO);

  if (!dadosSalvosTexto) {
    return;
  }

  const dadosSalvos = JSON.parse(dadosSalvosTexto);

  if (selectObjetivo && dadosSalvos.objetivoCapilar) {
    selectObjetivo.value = dadosSalvos.objetivoCapilar;
  }

  retornoBox.innerHTML = `
    <p><strong>Última preferência salva:</strong> ${dadosSalvos.nomeCompleto} (${dadosSalvos.telefoneWhatsapp}) — Objetivo: <em>${dadosSalvos.objetivoCapilar}</em>.</p>
  `;
}

function configurarFormulario() {
  const formulario = document.querySelector("#form-orientacao");
  const retornoBox = document.querySelector("#retorno-solicitacao");

  if (!formulario || !retornoBox) {
    return;
  }

  formulario.addEventListener("submit", (evento) => {
    evento.preventDefault();

    const nome = document.querySelector("#nome-completo").value.trim();
    const telefone = document.querySelector("#telefone-whatsapp").value.trim();
    const objetivo = document.querySelector("#objetivo-capilar").value;
    const observacoes = document.querySelector("#observacoes").value.trim();

    if (nome === "" || telefone === "" || objetivo === "") {
      retornoBox.innerHTML = `<p class="erro-form">Por favor, preencha nome, telefone/WhatsApp e objetivo capilar.</p>`;
      return;
    }

    const registroSolicitacao = {
      nomeCompleto: nome,
      telefoneWhatsapp: telefone,
      objetivoCapilar: objetivo,
      observacoes: observacoes || "Sem observações adicionais."
    };

    localStorage.setItem(CHAVE_SOLICITACAO, JSON.stringify(registroSolicitacao));

    retornoBox.innerHTML = `
      <p><strong>Solicitação registrada!</strong> Obrigado, ${registroSolicitacao.nomeCompleto}. Sua preferência (${registroSolicitacao.objetivoCapilar}) foi salva neste navegador.</p>
    `;

    formulario.reset();
    document.querySelector("#objetivo-capilar").value = registroSolicitacao.objetivoCapilar;
  });
}

document.addEventListener("DOMContentLoaded", () => {
  renderizarProtocolos("todos");
  configurarFiltros();
  configurarFormulario();
  exibirSolicitacaoSalva();
});