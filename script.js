
/*
  SITE: IMPLANTARE ODONTOLOGIA

  Funcionalidades:
  - Menu de navegação.
  - Animações das seções.
  - Catálogo dinâmico de tratamentos com imagens.
  - Pesquisa e filtros.
  - Solicitação de informações pelo WhatsApp.
  - Formulário de agendamento.
  - Dica de saúde bucal.
  - Ilustração com Canvas.
*/

"use strict";

document.addEventListener("DOMContentLoaded", () => {

  // =====================================================
  // 1. ELEMENTOS DA PÁGINA
  // =====================================================

  const ano = document.querySelector("#ano");
  const menuToggle = document.querySelector("#menu-toggle");
  const menu = document.querySelector("#menu");
  const campoData = document.querySelector("#data");

  const formulario = document.querySelector("#formAgendamento");
  const mensagem = document.querySelector("#mensagemAgendamento");

  const listaTratamentos = document.querySelector("#listaTratamentos");
  const buscaTratamentos = document.querySelector("#buscaTratamentos");

  const nenhumResultado = document.querySelector("#nenhumResultado");
  const totalTratamentos = document.querySelector("#totalTratamentos");
  const tempoMedio = document.querySelector("#tempoMedio");

  const filtros = document.querySelector(".filtros-catalogo");

  const botaoDica = document.querySelector("#botaoDica");
  const dicaSorriso = document.querySelector("#dicaSorriso");

  // Janela de solicitação de informações.
  const modalInformacoes = document.querySelector("#modalInformacoes");
  const fecharModalInformacoes = document.querySelector("#fecharModalInformacoes");
  const formularioInformacoes = document.querySelector("#formInformacoes");

  const tratamentoSelecionado = document.querySelector("#tratamentoSelecionado");

  const nomeSolicitante = document.querySelector("#nomeSolicitante");
  const whatsappSolicitante = document.querySelector("#whatsappSolicitante");

  // Número oficial do WhatsApp da Implantare.
  const whatsappClinica = "5583998354850";

  let tratamentoAtual = "";
  let elementoAnteriorModal = null;


  // =====================================================
  // 2. ANO AUTOMÁTICO NO RODAPÉ
  // =====================================================

  if (ano) {
    ano.textContent = String(new Date().getFullYear());
  }


  // =====================================================
  // 3. MENU DE NAVEGAÇÃO
  // =====================================================

  if (menuToggle && menu) {

    const atualizarMenu = () => {
      menuToggle.setAttribute(
        "aria-expanded",
        String(menuToggle.checked)
      );
    };

    menuToggle.addEventListener("change", atualizarMenu);

    menu.querySelectorAll("a").forEach((link) => {

      link.addEventListener("click", () => {
        menuToggle.checked = false;
        atualizarMenu();
      });

    });

    document.addEventListener("keydown", (evento) => {

      if (evento.key === "Escape" && menuToggle.checked) {
        menuToggle.checked = false;
        atualizarMenu();
        menuToggle.focus();
      }

    });

  }


  // =====================================================
  // 4. ANIMAÇÃO DAS SEÇÕES
  // =====================================================

  const elementos = document.querySelectorAll(".revelar");

  if ("IntersectionObserver" in window) {

    const observador = new IntersectionObserver(
      (entradas, observadorAtual) => {

        entradas.forEach((entrada) => {

          if (entrada.isIntersecting) {
            entrada.target.classList.add("visivel");
            observadorAtual.unobserve(entrada.target);
          }

        });

      },
      {
        threshold: 0.12
      }
    );

    elementos.forEach((elemento) => {
      observador.observe(elemento);
    });

  } else {

    elementos.forEach((elemento) => {
      elemento.classList.add("visivel");
    });

  }


  // =====================================================
  // 5. DATA MÍNIMA DO AGENDAMENTO
  // =====================================================

  if (campoData) {

    const hoje = new Date();

    const anoAtual = hoje.getFullYear();
    const mesAtual = String(hoje.getMonth() + 1).padStart(2, "0");
    const diaAtual = String(hoje.getDate()).padStart(2, "0");

    campoData.min = `${anoAtual}-${mesAtual}-${diaAtual}`;

  }


  // =====================================================
  // 6. LISTA DE TRATAMENTOS E SUAS IMAGENS
  // =====================================================

  const tratamentos = [

    {
      nome: "Prevenção",
      categoria: "prevenção",
      duracao: 30,
      descricao: "Cuidados preventivos e orientações para manter a saúde bucal.",
      imagem: "https://cdn.prod.website-files.com/645da650ed7bc34887c44634/64b5a145ab22b74b6049cbf9_profilaxia1.webp",
      textoAlternativo: "Cuidados preventivos de saúde bucal"
    },

    {
      nome: "Estética dental",
      categoria: "estética",
      duracao: 45,
      descricao: "Conheça as possibilidades de cuidado estético para o seu sorriso.",
      imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTnqSCbWyjxaP7ZcjJsvW-pbpd_3qv-DYvz_9yYozP6YQ&s=10",
      textoAlternativo: "Tratamento de estética dental"
    },

    {
      nome: "Implantodontia",
      categoria: "reabilitação",
      duracao: 60,
      descricao: "Avaliação individual para conhecer possibilidades de reabilitação oral.",
      imagem: "https://www.clinicavitruviana.com.br/wp-content/uploads/2021/06/implante-dental.jpg",
      textoAlternativo: "Procedimento de implante dentário"
    },

    {
      nome: "Ortodontia",
      categoria: "reabilitação",
      duracao: 40,
      descricao: "Avaliação e acompanhamento relacionados ao alinhamento dos dentes.",
      imagem: "https://institutopaulamachado.com.br/odontologia/wp-content/uploads/2020/02/aparelhos-odontologicos-ortodontica-quais-principais-diferencas.jpg",
      textoAlternativo: "Aparelhos ortodônticos"
    },

    {
      nome: "Clareamento dental",
      categoria: "estética",
      duracao: 45,
      descricao: "Orientações sobre opções de clareamento, conforme avaliação profissional.",
      imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTsCEERz4piYJIUhx_06ghYGkyhdlNxz1UG5Xu7ldsh4KmGIewKhAwsK4E&s=10",
      textoAlternativo: "Clareamento dental"
    },

    {
      nome: "Higiene e limpeza",
      categoria: "prevenção",
      duracao: 30,
      descricao: "Cuidados de higiene e avaliação das necessidades de cada paciente.",
      imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSC8_X2WD64OhFDo70jjTi_9Ls2bFybuBq5BmSr6iLG3w&s=10",
      textoAlternativo: "Limpeza e higiene dental"
    }

  ];


  // =====================================================
  // 7. CLASSIFICAÇÃO DOS TRATAMENTOS
  // =====================================================

  function classificarTratamento(categoria) {

    switch (categoria) {

      case "prevenção":
        return "Cuidados preventivos";

      case "estética":
        return "Cuidados estéticos";

      case "reabilitação":
        return "Avaliação e reabilitação";

      default:
        return "Informações gerais";

    }

  }


  // =====================================================
  // 8. PREPARAÇÃO DOS DADOS
  // =====================================================

  function processarTratamentos(lista) {

    return lista.map((item) => ({

      ...item,

      duracao: Number(item.duracao),

      tipo: classificarTratamento(item.categoria)

    }));

  }


  // =====================================================
  // 9. ATUALIZAÇÃO DO CATÁLOGO
  // =====================================================

  function atualizarCatalogo() {

    if (!listaTratamentos) return;

    const termo = buscaTratamentos
      ? buscaTratamentos.value.trim().toLocaleLowerCase("pt-BR")
      : "";

    const filtroAtivo = filtros
      ? filtros.querySelector('[aria-pressed="true"]')?.dataset.filtro || "todos"
      : "todos";

    const listaProcessada = processarTratamentos(tratamentos);

    const encontrados = listaProcessada.filter((item) => {

      const correspondeTexto =
        item.nome.toLocaleLowerCase("pt-BR").includes(termo) ||
        item.descricao.toLocaleLowerCase("pt-BR").includes(termo) ||
        item.tipo.toLocaleLowerCase("pt-BR").includes(termo);

      const correspondeCategoria =
        filtroAtivo === "todos" || item.categoria === filtroAtivo;

      return correspondeTexto && correspondeCategoria;

    });


    // Calcula os resultados encontrados.
    const quantidade = encontrados.length;

    const minutosTotais = encontrados.reduce(
      (acumulador, item) => acumulador + item.duracao,
      0
    );

    const media = quantidade > 0
      ? Math.round(minutosTotais / quantidade)
      : 0;


    // Limpa os cards anteriores.
    listaTratamentos.replaceChildren();


    // =====================================================
    // 9.1. CRIAÇÃO DOS CARDS DE TRATAMENTOS
    // =====================================================

    encontrados.forEach((item) => {

      // Card principal.
      const artigo = document.createElement("article");

      artigo.className = "tratamento-card tratamento-dinamico";


      // ---------------------------------------------
      // IMAGEM
      // ---------------------------------------------

      const imagem = document.createElement("img");

      imagem.src = item.imagem;
      imagem.alt = item.textoAlternativo;
      imagem.className = "tratamento-imagem";
      imagem.loading = "lazy";

      imagem.addEventListener("error", () => {
        imagem.hidden = true;
      });


      // ---------------------------------------------
      // CONTEÚDO DO CARD
      // ---------------------------------------------

      const conteudo = document.createElement("div");

      conteudo.className = "tratamento-conteudo";


      // Nome do tratamento.
      const titulo = document.createElement("h3");

      titulo.className = "tratamento-titulo";
      titulo.textContent = item.nome;


      // Categoria do tratamento.
      const classificacao = document.createElement("span");

      classificacao.className = "tratamento-categoria";
      classificacao.textContent = item.tipo;


      // Descrição do tratamento.
      const descricao = document.createElement("p");

      descricao.className = "tratamento-descricao";
      descricao.textContent = item.descricao;


      // ---------------------------------------------
      // LINK SAIBA MAIS
      // ---------------------------------------------

      const link = document.createElement("a");

      link.href = "#modalInformacoes";
      link.className = "tratamento-link";

      link.dataset.acao = "informacoes";
      link.dataset.tratamento = item.nome;

      link.setAttribute(
        "aria-label",
        `Saiba mais sobre ${item.nome}`
      );


      // Texto do link.
      const textoLink = document.createElement("span");

      textoLink.className = "tratamento-link-texto";
      textoLink.textContent = "Saiba mais";


      // Seta do link.
      const seta = document.createElement("span");

      seta.className = "tratamento-seta";
      seta.setAttribute("aria-hidden", "true");
      seta.textContent = "→";


      // Junta o texto e a seta.
      link.append(
        textoLink,
        seta
      );


      // ---------------------------------------------
      // ORGANIZAÇÃO DOS ELEMENTOS
      // ---------------------------------------------

      conteudo.append(
        titulo,
        classificacao,
        descricao,
        link
      );

      artigo.append(
        imagem,
        conteudo
      );

      listaTratamentos.appendChild(artigo);

    });


    // =====================================================
    // 9.2. ATUALIZAÇÃO DO RESUMO DO CATÁLOGO
    // =====================================================

    if (totalTratamentos) {

      totalTratamentos.textContent =
        `${quantidade} ${quantidade === 1 ? "área encontrada" : "áreas encontradas"}`;

    }

    if (tempoMedio) {

      tempoMedio.textContent =
        `Tempo médio estimado: ${media} minutos`;

    }

    if (nenhumResultado) {

      nenhumResultado.hidden = quantidade !== 0;

    }

  }


  // Inicializa o catálogo.
  if (listaTratamentos) {
    atualizarCatalogo();
  }


  // =====================================================
  // 10. PESQUISA DE TRATAMENTOS
  // =====================================================

  if (buscaTratamentos) {

    buscaTratamentos.addEventListener("input", atualizarCatalogo);

    buscaTratamentos.addEventListener("change", atualizarCatalogo);

  }


  // =====================================================
  // 11. JANELA DE SOLICITAÇÃO DE INFORMAÇÕES
  // =====================================================

  function abrirModal(tratamento, elementoOrigem) {

    if (!modalInformacoes) return;

    tratamentoAtual = tratamento;

    elementoAnteriorModal = elementoOrigem || document.activeElement;

    if (tratamentoSelecionado) {
      tratamentoSelecionado.textContent = tratamento;
    }

    modalInformacoes.hidden = false;

    modalInformacoes.classList.add("modal-aberto");

    document.body.classList.add("modal-ativo");

    if (nomeSolicitante) {
      nomeSolicitante.focus();
    }

  }


  function fecharModal() {

    if (!modalInformacoes) return;

    modalInformacoes.classList.remove("modal-aberto");

    modalInformacoes.hidden = true;

    document.body.classList.remove("modal-ativo");

    if (formularioInformacoes) {
      formularioInformacoes.reset();
    }

    tratamentoAtual = "";

    if (elementoAnteriorModal && elementoAnteriorModal.focus) {
      elementoAnteriorModal.focus();
    }

  }


  // Abre o formulário ao clicar em Saiba mais.
  if (listaTratamentos) {

    listaTratamentos.addEventListener("click", (evento) => {

      const link = evento.target.closest('[data-acao="informacoes"]');

      if (!link) return;

      evento.preventDefault();

      const nomeTratamento = link.dataset.tratamento || "";

      if (!nomeTratamento) return;

      abrirModal(nomeTratamento, link);

    });

  }


  // Fecha a janela pelo botão.
  if (fecharModalInformacoes) {

    fecharModalInformacoes.addEventListener("click", fecharModal);

  }


  // Fecha a janela ao clicar fora do conteúdo.
  if (modalInformacoes) {

    modalInformacoes.addEventListener("click", (evento) => {

      if (evento.target === modalInformacoes) {
        fecharModal();
      }

    });

  }


  // Fecha a janela ao pressionar Escape.
  document.addEventListener("keydown", (evento) => {

    if (
      evento.key === "Escape" &&
      modalInformacoes &&
      !modalInformacoes.hidden
    ) {

      fecharModal();

    }

  });


  // =====================================================
  // 12. ENVIO DE INFORMAÇÕES PELO WHATSAPP
  // =====================================================

  if (formularioInformacoes) {

    formularioInformacoes.addEventListener("submit", (evento) => {

      evento.preventDefault();

      const nome = nomeSolicitante?.value.trim() || "";

      const telefone = whatsappSolicitante?.value.trim() || "";

      const telefoneNumeros = telefone.replace(/\D/g, "");


      if (!tratamentoAtual) {

        alert("Selecione um tratamento antes de continuar.");

        return;

      }


      if (!nome || !telefone) {

        alert("Preencha seu nome e número de WhatsApp para continuar.");

        return;

      }


      if (telefoneNumeros.length < 10 || telefoneNumeros.length > 13) {

        alert("Confira o número de WhatsApp informado.");

        whatsappSolicitante?.focus();

        return;

      }


      // Mensagem personalizada conforme o tratamento escolhido.
      const texto = `Olá! Gostaria de receber mais informações sobre o tratamento de ${tratamentoAtual}.

Gostaria de saber os valores, como funciona o procedimento e quais são os horários disponíveis para avaliação.

Aguardo o retorno. Obrigada!

Meu nome: ${nome}
Meu WhatsApp: ${telefone}`;


      const linkWhatsApp =
        `https://wa.me/${whatsappClinica}?text=${encodeURIComponent(texto)}`;


      // Abre a conversa com a mensagem preparada.
      window.open(
        linkWhatsApp,
        "_blank",
        "noopener,noreferrer"
      );


      fecharModal();

    });

  }


  // =====================================================
  // 13. FILTROS DO CATÁLOGO
  // =====================================================

  if (filtros) {

    filtros.addEventListener("click", (evento) => {

      const botao = evento.target.closest("button[data-filtro]");

      if (!botao) return;

      filtros.querySelectorAll("button[data-filtro]").forEach((item) => {

        const selecionado = item === botao;

        item.classList.toggle("filtro-ativo", selecionado);

        item.setAttribute(
          "aria-pressed",
          String(selecionado)
        );

      });

      atualizarCatalogo();

    });

  }


  // =====================================================
  // 14. DICA DE SAÚDE BUCAL
  // =====================================================

  if (botaoDica && dicaSorriso) {

    botaoDica.addEventListener("click", () => {

      const vaiAbrir = dicaSorriso.hidden;

      dicaSorriso.hidden = !vaiAbrir;

      botaoDica.setAttribute(
        "aria-expanded",
        String(vaiAbrir)
      );

      botaoDica.textContent = vaiAbrir
        ? "Ocultar dica"
        : "Ver dica";

    });

  }


  // =====================================================
  // 15. ILUSTRAÇÃO COM CANVAS
  // =====================================================

  const canvas = document.querySelector("#canvasSorriso");

  if (canvas && canvas.getContext) {

    const contexto = canvas.getContext("2d");

    if (contexto) {

      contexto.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
      );

      contexto.strokeStyle = "#176b9e";
      contexto.lineWidth = 8;
      contexto.lineCap = "round";

      contexto.beginPath();

      contexto.arc(
        110,
        45,
        76,
        0.25,
        Math.PI - 0.25
      );

      contexto.stroke();

      contexto.fillStyle = "#ffffff";
      contexto.strokeStyle = "#45b9c6";
      contexto.lineWidth = 3;

      contexto.beginPath();

      contexto.moveTo(52, 78);

      contexto.quadraticCurveTo(
        110,
        125,
        168,
        78
      );

      contexto.lineTo(157, 105);

      contexto.quadraticCurveTo(
        110,
        132,
        63,
        105
      );

      contexto.closePath();

      contexto.fill();
      contexto.stroke();

    }

  }


  // =====================================================
  // 16. FORMULÁRIO DE AGENDAMENTO
  // =====================================================

  if (formulario && mensagem) {

    formulario.addEventListener("submit", (evento) => {

      evento.preventDefault();

      const nome =
        document.querySelector("#nome")?.value.trim() || "";

      const telefone =
        document.querySelector("#telefone")?.value.trim() || "";

      const tratamento =
        document.querySelector("#tratamento")?.value || "";

      const data =
        document.querySelector("#data")?.value || "";

      const periodo =
        document.querySelector("#periodo")?.value || "";

      const observacoes =
        document.querySelector("#observacoes")?.value.trim() || "";

      const consentimento =
        document.querySelector("#consentimento");


      // Verifica os campos obrigatórios.
      if (!nome || !telefone || !tratamento || !data || !periodo) {

        mensagem.textContent =
          "Preencha todos os campos obrigatórios para continuar.";

        return;

      }


      // Verifica a autorização de contato.
      if (consentimento && !consentimento.checked) {

        mensagem.textContent =
          "Leia e aceite o aviso de privacidade para continuar.";

        consentimento.focus();

        return;

      }


      // Verifica se a data escolhida é válida.
      const dataEscolhida = new Date(`${data}T00:00:00`);

      const dataMinima = campoData?.min
        ? new Date(`${campoData.min}T00:00:00`)
        : null;

      if (dataMinima && dataEscolhida < dataMinima) {

        mensagem.textContent =
          "Escolha uma data igual ou posterior a hoje.";

        return;

      }


      const dataFormatada = data.split("-").reverse().join("/");


      // Monta a mensagem de solicitação de agendamento.
      const texto = `Olá! Gostaria de solicitar um agendamento na Implantare Odontologia.

Nome: ${nome}
WhatsApp: ${telefone}
Tratamento desejado: ${tratamento}
Data preferida: ${dataFormatada}
Período preferido: ${periodo}
Observações: ${observacoes || "Nenhuma"}

Entendo que a data e o horário precisam ser confirmados pela clínica. Aguardo o retorno.`;


      const linkWhatsApp =
        `https://wa.me/${whatsappClinica}?text=${encodeURIComponent(texto)}`;


      mensagem.textContent =
        "Estamos abrindo o WhatsApp. Confira os dados e envie a mensagem para solicitar seu agendamento.";


      window.open(
        linkWhatsApp,
        "_blank",
        "noopener,noreferrer"
      );

    });

  }

});
