// Preenche nomes e data em qualquer página
document.querySelectorAll("[data-casal]").forEach(el => {
  el.innerHTML = `${CASAMENTO.noiva} <span>e</span> ${CASAMENTO.noivo}`;
});
document.querySelectorAll("[data-iniciais]").forEach(el => {
  el.textContent = `${CASAMENTO.noiva[0]} e ${CASAMENTO.noivo[0]}`;
});
const dataCasamento = new Date(CASAMENTO.data);
document.querySelectorAll("[data-data]").forEach(el => {
  el.textContent = dataCasamento.toLocaleDateString("pt-BR", { day: "2-digit", month: "long", year: "numeric" });
});

// Contagem regressiva (página inicial)
const contagem = document.getElementById("contagem");
if (contagem) {
  const atualizar = () => {
    const diff = Math.max(0, dataCasamento - new Date());
    const d = Math.floor(diff / 864e5);
    const h = Math.floor(diff / 36e5) % 24;
    const m = Math.floor(diff / 6e4) % 60;
    const s = Math.floor(diff / 1e3) % 60;
    contagem.innerHTML = [[d, "dias"], [h, "horas"], [m, "min"], [s, "seg"]]
      .map(([n, t]) => `<div><strong>${n}</strong><small>${t}</small></div>`).join("");
  };
  atualizar();
  setInterval(atualizar, 1000);
}

// Lista de presentes
const grade = document.getElementById("grade-presentes");
if (grade) {
  const moeda = v => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
  const filtros = document.getElementById("filtros");
  const categorias = ["Todos", ...new Set(PRESENTES.map(p => p.categoria))];

  filtros.innerHTML = categorias.map((c, i) =>
    `<button class="${i === 0 ? "ativo" : ""}" data-cat="${c}">${c}</button>`).join("");

  const render = cat => {
    grade.innerHTML = PRESENTES
      .filter(p => cat === "Todos" || p.categoria === cat)
      .map(p => {
        const ehImagem = /\.(png|jpe?g|webp|gif)$/i.test(p.icone);
        const icone = ehImagem ? `<img src="${p.icone}" alt="${p.nome}">` : p.icone;
        return `
          <article class="presente">
            <div class="icone">${icone}</div>
            <div class="corpo">
              <h3>${p.nome}</h3>
              <span class="preco">${moeda(p.valor)}</span>
              <button class="botao" data-nome="${p.nome}" data-valor="${p.valor}">Presentear</button>
            </div>
          </article>`;
      }).join("");
  };
  render("Todos");

  filtros.addEventListener("click", e => {
    if (!e.target.dataset.cat) return;
    filtros.querySelectorAll("button").forEach(b => b.classList.remove("ativo"));
    e.target.classList.add("ativo");
    render(e.target.dataset.cat);
  });

  // Modal Pix
  const modal = document.getElementById("modal-pix");
  const listaChaves = document.getElementById("pix-chaves");
  CASAMENTO.chavesPix.forEach(c => {
    const item = document.createElement("div");
    item.className = "item-pix";
    item.innerHTML = `<small></small><div class="chave-pix"></div><button class="botao">Copiar</button>`;
    item.querySelector("small").textContent = c.tipo;
    item.querySelector(".chave-pix").textContent = c.exibir || c.chave;
    item.querySelector("button").addEventListener("click", async e => {
      try {
        await navigator.clipboard.writeText(c.chave);
        e.target.textContent = "Chave copiada! ✓";
      } catch {
        e.target.textContent = "Copie a chave acima";
      }
      setTimeout(() => (e.target.textContent = "Copiar"), 2500);
    });
    listaChaves.appendChild(item);
  });
  document.getElementById("pix-titular").textContent = CASAMENTO.nomePix;

  grade.addEventListener("click", e => {
    const b = e.target.closest("button[data-nome]");
    if (!b) return;
    document.getElementById("pix-presente").textContent = b.dataset.nome;
    document.getElementById("pix-valor").textContent = moeda(Number(b.dataset.valor));
    modal.classList.add("aberto");
  });
  modal.addEventListener("click", e => {
    if (e.target === modal || e.target.classList.contains("fechar")) modal.classList.remove("aberto");
  });

}

// Carrossel de fotos (página inicial)
const carrossel = document.getElementById("carrossel");
if (carrossel) {
  const slides = carrossel.querySelector(".slides");
  const total = slides.children.length;
  const pontos = carrossel.querySelector(".car-pontos");
  let atual = 0, timer;

  pontos.innerHTML = Array.from({ length: total }, (_, i) =>
    `<button aria-label="Foto ${i + 1}" data-i="${i}"></button>`).join("");

  const ir = i => {
    atual = (i + total) % total;
    slides.style.transform = `translateX(-${atual * 100}%)`;
    pontos.querySelectorAll("button").forEach((p, j) => p.classList.toggle("ativo", j === atual));
  };
  const reiniciar = () => { clearInterval(timer); timer = setInterval(() => ir(atual + 1), 4500); };

  carrossel.querySelector(".car-prev").addEventListener("click", () => { ir(atual - 1); reiniciar(); });
  carrossel.querySelector(".car-next").addEventListener("click", () => { ir(atual + 1); reiniciar(); });
  pontos.addEventListener("click", e => {
    if (e.target.dataset.i) { ir(Number(e.target.dataset.i)); reiniciar(); }
  });

  // Arrastar no celular
  let inicioX = null;
  carrossel.addEventListener("touchstart", e => { inicioX = e.touches[0].clientX; }, { passive: true });
  carrossel.addEventListener("touchend", e => {
    if (inicioX === null) return;
    const dx = e.changedTouches[0].clientX - inicioX;
    if (Math.abs(dx) > 40) { ir(atual + (dx < 0 ? 1 : -1)); reiniciar(); }
    inicioX = null;
  });

  ir(0);
  reiniciar();
}

// Confirmação de presença -> abre o WhatsApp com a mensagem pronta
const form = document.getElementById("form-rsvp");
if (form) {
  const campoPessoas = document.getElementById("campo-pessoas");
  const acompanhantes = document.getElementById("acompanhantes");

  // Mostra um campo de nome obrigatório para cada acompanhante
  const atualizarAcompanhantes = () => {
    const vai = form.elements.presenca.value === "sim";
    const qtd = vai ? Number(form.elements.pessoas.value) - 1 : 0;
    campoPessoas.hidden = !vai;
    acompanhantes.hidden = qtd === 0;
    while (acompanhantes.children.length > qtd) acompanhantes.lastElementChild.remove();
    while (acompanhantes.children.length < qtd) {
      const n = acompanhantes.children.length + 1;
      const label = document.createElement("label");
      label.innerHTML = `Nome completo do acompanhante ${n}
        <input type="text" name="acompanhante" required pattern=".*\\S.*" title="Escreva o nome de quem vai com você" placeholder="Quem vai com você?">`;
      acompanhantes.appendChild(label);
    }
  };
  form.addEventListener("change", atualizarAcompanhantes);
  window.addEventListener("pageshow", atualizarAcompanhantes);
  atualizarAcompanhantes();

  form.addEventListener("submit", e => {
    e.preventDefault();
    const f = new FormData(form);
    const vai = f.get("presenca") === "sim";
    let msg = `Olá! Aqui é *${f.get("nome")}*.\nRelação com os noivos: ${f.get("relacao")}\n`;
    msg += vai
      ? `✅ Confirmo minha presença no casamento!\nTotal de pessoas: ${f.get("pessoas")}`
      : `❌ Infelizmente não poderei comparecer ao casamento.`;
    const nomes = f.getAll("acompanhante");
    if (nomes.length) msg += `\nQuem vai comigo:\n${nomes.map(n => `- ${n.trim()}`).join("\n")}`;
    if (f.get("recado")) msg += `\n\nRecado: ${f.get("recado")}`;
    window.open(`https://wa.me/${CASAMENTO.whatsapp}?text=${encodeURIComponent(msg)}`, "_blank");
  });
}
