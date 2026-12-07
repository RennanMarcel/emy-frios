/* ===== Emy Frios – funcionalidades ===== */
(() => {
  "use strict";

  /* ---------- Configuração ---------- */
  const WHATSAPP = "5581995432299"; // (81) 99543-2299
  const STORAGE_KEY = "emyfrios.pedido.v1";

  const CATEGORIAS = [
    { id: "todos", nome: "Todos" },
    { id: "queijos", nome: "Queijos" },
    { id: "presuntos", nome: "Presuntos e fatiados" },
    { id: "embutidos", nome: "Embutidos" },
    { id: "defumados", nome: "Bacon e defumados" },
    { id: "cremosos", nome: "Cremosos" },
  ];

  // Catálogo de exemplo: ajustar com o mix real da Emy Frios
  const PRODUTOS = [
    { id: "mussarela", nome: "Queijo Mussarela Davaca", cat: "queijos", desc: "Peça inteira. A estrela das pizzas e lanches.", arte: "queijo", un: ["kg",  "peça"], tag: "Pizzarias", foto: "assets/produtos/mussarela-davaca.jpg" },
    { id: "mussarelaSoberano", nome: "Queijo Mussarela Soberano", cat: "queijos", desc: "Peça inteira, ótima para fatiar, gratinar e rechear.", arte: "queijo", un: ["kg",  "peça"], foto: "assets/produtos/mussarela-soberano.jpg" },
    { id: "prato", nome: "Queijo Prato Las Tres Niñas", cat: "queijos", desc: "Derrete fácil, ideal para sanduíches e gratinados.", arte: "queijo", un: ["kg",  "peça"], foto: "assets/produtos/prato-las-tres-ninas.jpg" },
    { id: "coalho", nome: "Queijo Coalho", cat: "queijos", desc: "Em barra ou espeto. Clássico do Nordeste.", arte: "queijoBranco", un: ["kg",  "pacote"] },
    { id: "provolone", nome: "Queijo Provolone Opa", cat: "queijos", desc: "Fresco e defumado. Sabor marcante para pizzas e petiscos.", arte: "queijo", un: ["kg",  "peça"], foto: "assets/produtos/provolone-opa.jpg" },
    { id: "ricota", nome: "Ricota fresca Garanhuns", cat: "queijos", desc: "Leve e macia, para recheios, tortas e pratos leves.", arte: "queijoBranco", un: ["kg",  "unid."], foto: "assets/produtos/ricota-garanhuns.jpg" },
    { id: "parmesao", nome: "Queijo Parmesão", cat: "queijos", desc: "Peça ou ralado, para finalizar pratos e massas.", arte: "queijo", un: ["kg",  "pacote"] },
    { id: "cheddar", nome: "Cheddar fatiado", cat: "queijos", desc: "Para hambúrgueres e lanches de lanchonete.", arte: "cheddar", un: ["kg",  "pacote"] },
    { id: "presunto", nome: "Presunto cozido", cat: "presuntos", desc: "Peça ou fatiado, para pizzas, misto e salgados.", arte: "presunto", un: ["kg",  "peça"], tag: "Lanches" },
    { id: "apresuntado", nome: "Apresuntado", cat: "presuntos", desc: "Ótimo custo-benefício para a produção do dia a dia.", arte: "presunto", un: ["kg",  "peça"] },
    { id: "peru", nome: "Peito de peru", cat: "presuntos", desc: "Opção leve para lanches naturais e cafés.", arte: "peru", un: ["kg",  "peça"] },
    { id: "lombo", nome: "Lombo canadense", cat: "presuntos", desc: "Fatiado fino, para pizzas especiais e tábuas.", arte: "presunto", un: ["kg",  "peça"] },
    { id: "calabresa", nome: "Linguiça calabresa Friella", cat: "embutidos", desc: "Cozida e defumada. A base da pizza de calabresa e de petiscos.", arte: "calabresa", un: ["kg",  "pacote"], tag: "Pizzarias", foto: "assets/produtos/calabresa-friella.jpg" },
    { id: "calabresaNobre", nome: "Linguiça calabresa Nobre", cat: "embutidos", desc: "Cozida e defumada, ideal para fatiar. Pacote de 2,5 kg.", arte: "calabresa", un: ["kg",  "pacote"], foto: "assets/produtos/calabresa-nobre.jpg" },
    { id: "pepperoni", nome: "Pepperoni", cat: "embutidos", desc: "Fatiado, levemente picante, para pizzas.", arte: "salame", un: ["kg",  "pacote"] },
    { id: "salame", nome: "Salame", cat: "embutidos", desc: "Para tábuas de frios, entradas e sanduíches.", arte: "salame", un: ["kg",  "peça"] },
    { id: "mortadela", nome: "Mortadela", cat: "embutidos", desc: "Peça ou fatiada, campeã de vendas em padarias.", arte: "mortadela", un: ["kg",  "peça"] },
    { id: "salsicha", nome: "Salsicha", cat: "embutidos", desc: "Para cachorro-quente e preparos de lanchonete.", arte: "calabresa", un: ["kg",  "pacote"] },
    { id: "bacon", nome: "Bacon inteiro Sadia", cat: "defumados", desc: "Manta defumada para lanches, porções e pratos.", arte: "bacon", un: ["kg",  "pacote"], foto: "assets/produtos/bacon-sadia.jpg" },
    { id: "baconFriella", nome: "Bacon com pele Friella", cat: "defumados", desc: "Defumado, com pele. Ideal para feijoadas e caldos.", arte: "bacon", un: ["kg",  "pacote"], foto: "assets/produtos/bacon-friella.jpg" },
    { id: "requeijao", nome: "Requeijão culinário Latpassos", cat: "cremosos", desc: "Linha profissional, bisnaga de 1,5 kg para borda e cobertura.", arte: "cremoso", un: ["unid.",  "caixa"], tag: "Bordas", foto: "assets/produtos/requeijao-latpassos.jpg" },
    { id: "cheddarCremoso", nome: "Cheddar cremoso", cat: "cremosos", desc: "Bisnaga para lanches, batatas e porções.", arte: "cremosoCheddar", un: ["unid.",  "caixa"] },
  ];

  const CIDADES = [
    { n: "Recife", x: 62, y: 56 }, { n: "Olinda", x: 66, y: 43 }, { n: "Paulista", x: 62, y: 31 },
    { n: "Abreu e Lima", x: 52, y: 23 }, { n: "Igarassu", x: 57, y: 13 }, { n: "Itapissuma", x: 66, y: 7 },
    { n: "Ilha de Itamaracá", x: 70, y: 17 }, { n: "Araçoiaba", x: 38, y: 11 }, { n: "Camaragibe", x: 46, y: 49 },
    { n: "São Lourenço da Mata", x: 28, y: 45 }, { n: "Moreno", x: 22, y: 66 }, { n: "Jaboatão dos Guararapes", x: 50, y: 69 },
    { n: "Cabo de Santo Agostinho", x: 44, y: 83 }, { n: "Ipojuca", x: 30, y: 93 },
  ];

  /* ---------- Ilustrações (SVG) ---------- */
  const ARTES = {
    queijo: `<svg viewBox="0 0 120 120"><path d="M10 70 L70 30 L110 52 L110 92 L10 92 Z" fill="#ffd23f" stroke="#d79a00" stroke-width="3" stroke-linejoin="round"/><path d="M10 70 L110 52 L110 64 L10 82Z" fill="#f2b705"/><circle cx="34" cy="80" r="5" fill="#e3a000"/><circle cx="62" cy="76" r="7" fill="#e3a000"/><circle cx="92" cy="82" r="4" fill="#e3a000"/><circle cx="72" cy="48" r="4" fill="#e3a000"/></svg>`,
    queijoBranco: `<svg viewBox="0 0 120 120"><rect x="14" y="44" width="92" height="40" rx="8" fill="#fffbea" stroke="#d9c88f" stroke-width="3"/><path d="M14 56h92" stroke="#e8d9a3" stroke-width="3"/><path d="M22 84 l6 -8 6 8 6 -8 6 8" stroke="#c99a52" stroke-width="3" fill="none" opacity=".6"/><rect x="56" y="20" width="8" height="30" rx="3" fill="#b07a3c"/></svg>`,
    cheddar: `<svg viewBox="0 0 120 120"><rect x="22" y="30" width="64" height="64" rx="6" fill="#ff9f1c" transform="rotate(-8 54 62)"/><rect x="34" y="26" width="64" height="64" rx="6" fill="#ffb347" stroke="#e07b00" stroke-width="3"/></svg>`,
    presunto: `<svg viewBox="0 0 120 120"><ellipse cx="60" cy="66" rx="46" ry="34" fill="#f7a9a0" stroke="#d86f66" stroke-width="3"/><ellipse cx="60" cy="66" rx="36" ry="25" fill="#fbc3bc"/><path d="M40 60c10-8 30-8 40 2" stroke="#f3a39a" stroke-width="4" fill="none"/></svg>`,
    peru: `<svg viewBox="0 0 120 120"><ellipse cx="60" cy="66" rx="46" ry="32" fill="#f3d9c6" stroke="#cfa98c" stroke-width="3"/><ellipse cx="60" cy="66" rx="36" ry="23" fill="#f8e7da"/></svg>`,
    mortadela: `<svg viewBox="0 0 120 120"><circle cx="60" cy="62" r="42" fill="#f5a3ad" stroke="#c9707b" stroke-width="4"/><g fill="#fff3f3"><circle cx="44" cy="50" r="5"/><circle cx="72" cy="46" r="4"/><circle cx="62" cy="72" r="5"/><circle cx="40" cy="76" r="3"/><circle cx="82" cy="70" r="4"/></g></svg>`,
    salame: `<svg viewBox="0 0 120 120"><circle cx="48" cy="66" r="34" fill="#a3202a" stroke="#6e1218" stroke-width="4"/><circle cx="80" cy="50" r="28" fill="#b42a33" stroke="#6e1218" stroke-width="4"/><g fill="#f6c1b8"><circle cx="38" cy="58" r="4"/><circle cx="56" cy="76" r="5"/><circle cx="40" cy="80" r="3"/><circle cx="76" cy="44" r="4"/><circle cx="88" cy="58" r="3"/></g></svg>`,
    calabresa: `<svg viewBox="0 0 120 120"><path d="M16 78c18-40 70-52 92-30" stroke="#8a2b16" stroke-width="22" stroke-linecap="round" fill="none"/><path d="M16 78c18-40 70-52 92-30" stroke="#b5452a" stroke-width="14" stroke-linecap="round" fill="none"/><circle cx="34" cy="92" r="12" fill="#c75a3d" stroke="#8a2b16" stroke-width="3"/><circle cx="34" cy="92" r="3" fill="#f2c1a8"/></svg>`,
    bacon: `<svg viewBox="0 0 120 120"><path d="M16 40c16-10 26 8 44 0s30 8 44 0v16c-14 8-26-8-44 0s-28-10-44 0Z" fill="#c2412d"/><path d="M16 46c16-10 26 8 44 0s30 8 44 0" stroke="#ffe0d1" stroke-width="4" fill="none"/><path d="M16 70c16-10 26 8 44 0s30 8 44 0v16c-14 8-26-8-44 0s-28-10-44 0Z" fill="#b13a28"/><path d="M16 76c16-10 26 8 44 0s30 8 44 0" stroke="#ffe0d1" stroke-width="4" fill="none"/></svg>`,
    cremoso: `<svg viewBox="0 0 120 120"><path d="M30 40h60l-6 56H36Z" fill="#fff" stroke="#9db3e8" stroke-width="3"/><rect x="26" y="32" width="68" height="12" rx="4" fill="#1d4fd1"/><path d="M38 62h44" stroke="#ffc928" stroke-width="10"/><path d="M42 26c6-10 30-10 36 0" fill="#fffdf4" stroke="#e8e0c0" stroke-width="3"/></svg>`,
    cremosoCheddar: `<svg viewBox="0 0 120 120"><rect x="44" y="16" width="32" height="12" rx="4" fill="#0b1f55"/><path d="M38 28h44v68a8 8 0 0 1-8 8H46a8 8 0 0 1-8-8Z" fill="#ff9f1c" stroke="#d97a00" stroke-width="3"/><rect x="44" y="52" width="32" height="22" rx="4" fill="#fff" opacity=".9"/></svg>`,
  };

  /* ---------- Utilidades ---------- */
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const waLink = (msg) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;
  const fmt = (n) => String(n).replace(".", ",");
  const norm = (s) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

  function toast(msg) {
    const t = $("#toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(toast._t);
    toast._t = setTimeout(() => t.classList.remove("show"), 2200);
  }

  /* ---------- Links de WhatsApp ---------- */
  document.addEventListener("click", (e) => {
    const a = e.target.closest(".js-wa");
    if (!a) return;
    e.preventDefault();
    window.open(waLink(a.dataset.msg || "Olá, Emy Frios!"), "_blank", "noopener");
  });

  /* ---------- Menu mobile ---------- */
  const nav = $("#nav"), toggle = $("#menuToggle");
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open);
  });
  $$("#nav a").forEach((a) => a.addEventListener("click", () => { nav.classList.remove("open"); toggle.setAttribute("aria-expanded", false); }));

  /* ---------- Catálogo ---------- */
  let filtro = "todos", busca = "";
  const grid = $("#grid"), chips = $("#chips");

  chips.innerHTML = CATEGORIAS.map((c) => `<button class="chip" role="tab" data-cat="${c.id}" aria-selected="${c.id === filtro}">${c.nome}</button>`).join("");
  chips.addEventListener("click", (e) => {
    const b = e.target.closest(".chip"); if (!b) return;
    filtro = b.dataset.cat;
    $$(".chip", chips).forEach((c) => c.setAttribute("aria-selected", c === b));
    renderGrid();
  });
  $("#search").addEventListener("input", (e) => { busca = norm(e.target.value.trim()); renderGrid(); });

  function renderGrid() {
    const lista = PRODUTOS.filter((p) => (filtro === "todos" || p.cat === filtro) && (!busca || norm(p.nome + " " + p.desc).includes(busca)));
    $("#empty").hidden = lista.length > 0;
    grid.innerHTML = lista.map((p) => {
      const cat = CATEGORIAS.find((c) => c.id === p.cat).nome;
      return `<article class="card" data-id="${p.id}">
        <div class="card__img bg-${p.cat}${p.foto ? " card__img--foto" : ""}">${p.foto ? `<img class="card__foto" src="${p.foto}" alt="${p.nome}" loading="lazy">` : ARTES[p.arte]}<span class="card__cat">${cat}</span>${p.tag ? `<span class="card__tag">${p.tag}</span>` : ""}</div>
        <div class="card__body">
          <h3>${p.nome}</h3>
          <p class="card__desc">${p.desc}</p>
          <div class="card__buy">
            <div class="qty"><button type="button" data-step="-1" aria-label="Diminuir">−</button><input type="number" min="1" step="1" value="1" aria-label="Quantidade de ${p.nome}"><button type="button" data-step="1" aria-label="Aumentar">+</button></div>
            <select class="unit" aria-label="Unidade">${p.un.map((u) => `<option>${u}</option>`).join("")}</select>
            <button class="add" type="button">Adicionar</button>
          </div>
        </div>
      </article>`;
    }).join("");
  }

  grid.addEventListener("click", (e) => {
    const card = e.target.closest(".card"); if (!card) return;
    const input = $(".qty input", card);
    const step = e.target.closest("[data-step]");
    if (step) { input.value = Math.max(1, (+input.value || 1) + +step.dataset.step); return; }
    const add = e.target.closest(".add");
    if (add) {
      const qtd = Math.max(1, +input.value || 1);
      addItem(card.dataset.id, qtd, $(".unit", card).value);
      add.textContent = "✓ Adicionado"; add.classList.add("ok");
      setTimeout(() => { add.textContent = "Adicionar"; add.classList.remove("ok"); }, 1300);
    }
  });

  /* ---------- Pedido (carrinho) ---------- */
  let pedido = [];
  try { pedido = JSON.parse(localStorage.getItem(STORAGE_KEY)) || []; } catch { pedido = []; }
  const salvar = () => { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(pedido)); } catch {} };

  function addItem(id, qtd, un) {
    const it = pedido.find((i) => i.id === id && i.un === un);
    if (it) it.qtd += qtd; else pedido.push({ id, qtd, un });
    salvar(); renderCart();
    const c = $("#cartCount"); c.classList.remove("bump"); void c.offsetWidth; c.classList.add("bump");
    toast(`${PRODUTOS.find((p) => p.id === id).nome} adicionado ao pedido`);
  }

  function renderCart() {
    const total = pedido.length;
    $("#cartCount").textContent = total;
    $("#cartEmpty").hidden = total > 0;
    $("#orderForm").hidden = total === 0;
    $("#sendOrder").disabled = total === 0;
    $("#cartList").innerHTML = pedido.map((i, idx) => {
      const p = PRODUTOS.find((x) => x.id === i.id);
      return `<li class="cart-item" data-idx="${idx}">
        <div><strong>${p.nome}</strong><small>${i.un}</small></div>
        <div class="qty"><button type="button" data-d="-1" aria-label="Diminuir">−</button><input type="number" min="1" value="${i.qtd}" aria-label="Quantidade"><button type="button" data-d="1" aria-label="Aumentar">+</button></div>
        <button class="rm" type="button" aria-label="Remover ${p.nome}">🗑</button>
      </li>`;
    }).join("");
  }

  $("#cartList").addEventListener("click", (e) => {
    const li = e.target.closest(".cart-item"); if (!li) return;
    const idx = +li.dataset.idx;
    if (e.target.closest(".rm")) { pedido.splice(idx, 1); }
    else if (e.target.closest("[data-d]")) {
      pedido[idx].qtd += +e.target.closest("[data-d]").dataset.d;
      if (pedido[idx].qtd < 1) pedido.splice(idx, 1);
    } else return;
    salvar(); renderCart();
  });
  $("#cartList").addEventListener("change", (e) => {
    const li = e.target.closest(".cart-item"); if (!li || e.target.tagName !== "INPUT") return;
    const v = Math.floor(+e.target.value);
    if (v >= 1) pedido[+li.dataset.idx].qtd = v; else pedido.splice(+li.dataset.idx, 1);
    salvar(); renderCart();
  });

  const drawer = $("#drawer"), overlay = $("#overlay");
  function openCart() { drawer.classList.add("open"); drawer.setAttribute("aria-hidden", "false"); overlay.hidden = false; document.body.style.overflow = "hidden"; }
  function closeCart() { drawer.classList.remove("open"); drawer.setAttribute("aria-hidden", "true"); overlay.hidden = true; document.body.style.overflow = ""; }
  $("#openCart").addEventListener("click", openCart);
  $("#closeCart").addEventListener("click", closeCart);
  overlay.addEventListener("click", closeCart);
  $("#goShop").addEventListener("click", closeCart);
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeCart(); });
  $("#clearCart").addEventListener("click", () => {
    if (!pedido.length || confirm("Limpar todos os itens do pedido?")) { pedido = []; salvar(); renderCart(); }
  });

  // Formulário: lembra os dados do cliente
  const form = $("#orderForm");
  const FORM_KEY = "emyfrios.cliente.v1";
  try { const d = JSON.parse(localStorage.getItem(FORM_KEY)) || {}; Object.entries(d).forEach(([k, v]) => { if (form.elements[k]) form.elements[k].value = v; }); } catch {}

  $("#sendOrder").addEventListener("click", () => {
    const err = $("#formError");
    const req = ["estab", "nome", "cidade", "bairro"];
    let ok = true;
    req.forEach((n) => { const el = form.elements[n]; const bad = !el.value.trim(); el.classList.toggle("invalid", bad); if (bad) ok = false; });
    if (!ok) { err.textContent = "Preencha os campos obrigatórios (*) para enviar."; err.hidden = false; form.elements[req.find((n) => !form.elements[n].value.trim())].focus(); return; }
    err.hidden = true;
    const d = Object.fromEntries(new FormData(form));
    try { localStorage.setItem(FORM_KEY, JSON.stringify({ estab: d.estab, nome: d.nome, cidade: d.cidade, bairro: d.bairro, pag: d.pag })); } catch {}

    const linhas = pedido.map((i) => `• ${fmt(i.qtd)} ${i.un} – ${PRODUTOS.find((p) => p.id === i.id).nome}`);
    const msg = [
      "*Novo pedido pelo site – Emy Frios* 🧀",
      "",
      `*Estabelecimento:* ${d.estab}`,
      `*Responsável:* ${d.nome}`,
      `*Local:* ${d.bairro} – ${d.cidade}`,
      `*Pagamento preferido:* ${d.pag}`,
      "",
      "*Itens:*",
      ...linhas,
      ...(d.obs ? ["", `*Observações:* ${d.obs}`] : []),
      "",
      "Aguardo a confirmação de valores e entrega. Obrigado!",
    ].join("\n");
    window.open(waLink(msg), "_blank", "noopener");
    toast("Abrindo o WhatsApp com o seu pedido…");
  });

  /* ---------- Área de entrega ---------- */
  const opts = CIDADES.map((c) => `<option>${c.n}</option>`).join("");
  $("#cidade").insertAdjacentHTML("beforeend", opts);
  $("#formCidade").innerHTML = `<option value="">Selecione…</option>${opts}<option>Outra cidade</option>`;
  try { const d = JSON.parse(localStorage.getItem(FORM_KEY)) || {}; if (d.cidade) $("#formCidade").value = d.cidade; } catch {}

  $("#mapCities").innerHTML = CIDADES.map((c) => `<li style="left:${c.x}%;top:${c.y}%" data-n="${c.n}">${c.n.replace(" dos Guararapes", "").replace(" de Santo Agostinho", "").replace("Ilha de ", "")}</li>`).join("");
  $("#cidade").addEventListener("change", (e) => {
    const v = e.target.value, r = $("#cidadeResult");
    $$("#mapCities li").forEach((li) => li.classList.toggle("on", li.dataset.n === v));
    if (!v) { r.textContent = ""; r.className = "checker__result"; return; }
    r.innerHTML = `✅ Entregamos em <b>${v}</b> com <b>frete grátis</b>!`;
    r.className = "checker__result ok";
    if (!$("#formCidade").value) $("#formCidade").value = v;
  });

  /* ---------- Início ---------- */
  $("#ano").textContent = new Date().getFullYear();
  renderGrid();
  renderCart();
})();
