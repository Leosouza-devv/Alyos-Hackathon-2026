import { cenarios } from "./cenarios.js";

const element = (id) => document.getElementById(id);
const action = (target, label, primary = false) =>
  `<button type="button" class="action ${primary ? "primary" : ""}" data-go="${target}">${label}</button>`;
const box = (title, text, accent = "") =>
  `<div class="panel ${accent}"><strong>${title}</strong><p>${text}</p></div>`;

// Apenas o conteúdo estático de cenarios.js entra nesses modelos.
function documento([origem, destaque, detalhe]) {
  return `<div class="documento"><small>${origem}</small><strong>${destaque}</strong><span>${detalhe}</span></div>`;
}

function telefone(contato, origem, conteudo, opcoes) {
  return `<div class="contact"><span class="avatar" aria-hidden="true">${contato[0]}</span>
    <div><strong>${contato}</strong><small>${origem}</small></div></div>
    <div class="chat enter"><div class="date">Hoje · Simulação</div>${conteudo}</div>
    <div class="choices">${opcoes}</div>`;
}

function resultado(rotulo, titulo, corpo, acoes, aviso = false) {
  return `<div class="result enter"><span class="micro ${aviso ? "warn" : ""}">${rotulo}</span>
    <h2>${titulo}</h2>${corpo}${acoes}</div>`;
}

export function iniciarSimulador() {
  const experiencia = element("experiencia");
  const cards = [...document.querySelectorAll(".cartao-cena")];
  const repetir = action("start", "Tentar outro caminho");
  let caso, origem, escolha;

  function mostrar(etapa, titulo, contexto, conteudo) {
    element("headline").textContent = titulo;
    element("lead").textContent = contexto;
    experiencia.querySelectorAll(".progress div").forEach((item, i) => {
      item.className = i === etapa ? "on" : i < etapa ? "past" : "";
      if (i === etapa) item.setAttribute("aria-current", "step");
      else item.removeAttribute("aria-current");
    });
    element("scene").innerHTML = conteudo;
    if (!experiencia.open) experiencia.showModal();
    element("headline").focus({ preventScroll: true });
    experiencia.scrollTop = 0;
  }

  function iniciar() {
    escolha = [];
    const opcoes = {
      investigar: action("investigar", caso.investigar),
      verificar: action("verificar", caso.verificar),
      risco: action("risco", caso.risco),
    };
    // As alternativas têm o mesmo peso e mudam de posição entre histórias.
    const ordem = Object.keys(opcoes);
    const posicao = Object.keys(cenarios).indexOf(origem.dataset.case);
    const mensagens = caso.mensagens.map((texto, i) =>
      `<div class="bubble"><p>${texto}</p><time>09:4${i}</time></div>`).join("");
    const anexo = documento(caso.anexo);
    mostrar(0, caso.titulo, caso.contexto, telefone(caso.contato, caso.origem,
      caso === cenarios.sms ? anexo + mensagens : mensagens + anexo,
      ordem.slice(posicao).concat(ordem.slice(0, posicao)).map(key => opcoes[key]).join("")));
  }

  cards.forEach((card, index) => {
    if (!card.dataset.case) return;
    card.addEventListener("click", () => {
      origem = card;
      caso = cenarios[card.dataset.case];
      element("label").innerHTML = `<b>${String(index + 1).padStart(2, "0")}</b> ${card.querySelector("strong").textContent}`;
      iniciar();
    });
  });
  experiencia.addEventListener("close", () => {
    if (experiencia.open) return;
    element("scene").replaceChildren();
    escolha = [];
    origem?.focus({ preventScroll: true });
  });

  document.addEventListener("click", (event) => {
    const botao = event.target.closest("[data-go]");
    if (!botao) return;
    const rota = botao.dataset.go;
    if (rota === "sources") return element("info").showModal();
    if (!experiencia.contains(botao)) return;
    if (rota === "menu") return experiencia.close();
    if (rota === "start") return iniciar();
    if (rota === "investigar") {
      escolha.push(caso.investigar);
      return mostrar(0, caso.pergunta, caso.contexto,
        telefone(caso.contato, caso.origem, documento(caso.anexo) +
          box(caso === cenarios.comprovante ? "Detalhes da imagem" : "Nova mensagem", caso.resposta),
          action("risco", caso.risco) + action("verificar", caso.verificar)));
    }
    if (rota === "verificar") {
      escolha.push(caso.verificar);
      return mostrar(0, caso.decisao, caso.verificar,
        telefone(caso.canal, "Consulta simulada", documento(caso.evidencia),
          action("proteger", caso.proteger) + action("risco", caso.risco)));
    }
    if (rota === "risco" || rota === "proteger") {
      const risco = rota === "risco";
      const verificou = escolha.includes(caso.verificar);
      const leitura = !verificou
        ? escolha.length ? "Você investigou, mas só usou informações fornecidas pelo contato." : "Você agiu antes de conferir o pedido por outro canal."
        : risco ? "Você conferiu por outro canal, mas seguiu o pedido mesmo com a contradição." : "Você usou uma fonte independente e levou a resposta em conta.";
      escolha.push(caso[rota]);
      const [titulo, texto] = risco ? caso.perda : caso.sucesso;
      return mostrar(1, "O que aconteceu?", leitura,
        resultado("Consequência simulada", titulo, `<p>${texto}</p>`,
          action("review", "Rever as pistas", true) + repetir, risco));
    }
    if (rota === "review") {
      return mostrar(2, "Quais eram as pistas?", caso.regra,
        resultado("Raio-X da conversa", "Três pistas",
          caso.pistas.map(([sinal, motivo], i) => box(`0${i + 1} · ${sinal}`, motivo)).join(""),
          action("end", "E se acontecer comigo?", true) + repetir));
    }
    if (rota === "end") {
      mostrar(3, "Como agir agora?", caso.regra,
        resultado("Simulação concluída", caso.ajuda[0],
          `<p>${caso.ajuda[1]}</p><p>${caso.registro}</p>` +
          box("Seu caminho", escolha.join(" → ")),
          action("menu", "Escolher outra situação", true) + repetir + action("sources", "Consultar fontes")));
    }
  });
}
