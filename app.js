/* StockLab v1.4 - cenário fictício para continuidade de projeto. */
(() => {
  "use strict";
  const KEY = "stocklab.demo.v14";
  const initialData = () => ({
    products: [
      {
        id: 1,
        name: "Notebook Slim 14",
        sku: "INF-101",
        category: "Informática",
        price: 2899.9,
        stock: 7,
      },
      {
        id: 2,
        name: "Mouse sem fio Pro",
        sku: "ACE-202",
        category: "Acessórios",
        price: 89.9,
        stock: 3,
      },
      {
        id: 3,
        name: "Teclado compacto",
        sku: "ACE-203",
        category: "Acessórios",
        price: 159.9,
        stock: 12,
      },
      {
        id: 4,
        name: "Caderno executivo A5",
        sku: "ESC-104",
        category: "Escritório",
        price: 27.5,
        stock: 4,
      },
      {
        id: 5,
        name: "Monitor LED 24",
        sku: "INF-105",
        category: "Informática",
        price: 829.0,
        stock: 2,
      },
      {
        id: 6,
        name: "Caneta gel azul",
        sku: "ESC-106",
        category: "Escritório",
        price: 7.9,
        stock: 28,
      },
      {
        id: 7,
        name: "Hub USB-C",
        sku: "ACE-207",
        category: "Acessórios",
        price: 119.0,
        stock: 5,
      },
      {
        id: 8,
        name: "Webcam Full HD",
        sku: "INF-108",
        category: "Informática",
        price: 249.0,
        stock: 0,
      },
    ],
    movements: [
      {
        id: 1,
        product: "Mouse sem fio Pro",
        type: "saida",
        quantity: 2,
        note: "Venda balcão",
        date: "2026-11-18T10:05:00",
      },
      {
        id: 2,
        product: "Caneta gel azul",
        type: "entrada",
        quantity: 12,
        note: "Reposição",
        date: "2026-11-18T11:20:00",
      },
      {
        id: 3,
        product: "Monitor LED 24",
        type: "saida",
        quantity: 1,
        note: "Pedido 387",
        date: "2026-11-19T14:40:00",
      },
    ],
  });
  const $ = (id) => document.getElementById(id);
  const money = (n) =>
    Number(n).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
  const number = (n) => Number(n).toLocaleString("pt-BR");
  const escape = (value) =>
    String(value).replace(
      /[&<>"']/g,
      (ch) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[ch],
    );
  let data;
  try {
    const saved = JSON.parse(localStorage.getItem(KEY));
    data = saved?.products && saved?.movements ? saved : initialData();
  } catch {
    data = initialData();
  }
  const persist = () => {
    try {
      localStorage.setItem(KEY, JSON.stringify(data));
    } catch {
      notify("O navegador não conseguiu salvar os dados localmente.");
    }
  };
  let currentTab = "inicio";
  let notificationTimer;
  function notify(message) {
    const el = $("toast");
    el.textContent = message;
    el.classList.add("visible");
    clearTimeout(notificationTimer);
    notificationTimer = setTimeout(() => el.classList.remove("visible"), 3500);
  }
  function tab(name) {
    if (name === "funcionarios" && me()?.role !== "admin") name = "inicio";
    currentTab = name;
    for (const b of document.querySelectorAll(".nav-link"))
      b.classList.toggle("active", b.dataset.tab === name);
    for (const s of document.querySelectorAll(".tab-content"))
      s.classList.toggle("hidden", s.id !== `tab-${name}`);
    const titles = {
      inicio: [
        "Visão geral",
        "Visão geral do estoque",
        "Acompanhe os produtos, o saldo disponível e as últimas movimentações.",
      ],
      estoque: [
        "Estoque baixo",
        "Estoque baixo",
        "Acompanhe os produtos com poucas unidades e organize a reposição do estoque.",
      ],
      produtos: [
        "Produtos",
        "Catálogo de produtos",
        "Cadastre e mantenha as informações dos itens comercializados.",
      ],
      movimentacoes: [
        "Movimentações",
        "Entradas e saídas",
        "Consulte o histórico de movimentações e registre novas operações.",
      ],
      perfil: [
        "Meu perfil",
        "Configuração de perfil",
        "Gerencie os dados da sua conta e a senha de acesso.",
      ],
      funcionarios: [
        "Funcionários",
        "Gestão de acesso",
        "Controle quem pode entrar no sistema e com qual perfil.",
      ],
      sobre: [
        "Sobre o sistema",
        "Conheça o StockLab",
        "Informações para a equipe responsável pela evolução desta solução.",
      ],
    };
    const [crumb, title, desc] = titles[name];
    $("crumb").textContent = crumb;
    $("page-title").textContent = title;
    $("page-description").textContent = desc;
    $("catalog-btn").classList.toggle("hidden", name !== "estoque");
    const noActions = ["estoque", "perfil", "funcionarios"].includes(name);
    $("reset-btn").classList.toggle("hidden", noActions);
    $("add-btn").classList.toggle("hidden", noActions);
    if (name === "perfil") fillProfile();
    if (name === "funcionarios") renderEmployees();
    render();
  }
  // Produtos salvos antes do campo "mínimo" usam o limite antigo (5).
  const minOf = (p) => p.min ?? 5;
  const isLow = (p) => !p.inactive && p.stock < minOf(p);
  const status = (p) =>
    p.inactive
      ? ["Inativo", "zero"]
      : p.stock === 0
      ? ["Sem estoque", "zero"]
      : p.stock < minOf(p)
        ? ["Estoque baixo", "low"]
        : ["Disponível", "good"];
  function render() {
    $("metric-products").textContent = number(data.products.length);
    $("metric-units").textContent = number(
      data.products.reduce((sum, p) => sum + p.stock, 0),
    );
    $("metric-value").textContent = money(
      data.products.reduce((sum, p) => sum + p.price, 0),
    );
    $("metric-alerts").textContent = number(
      data.products.filter(isLow).length,
    );
    const low = data.products
      .filter(isLow)
      .sort((a, b) => a.stock - b.stock);
    $("low-stock-list").innerHTML = low.length
      ? low
          .map(
            (p) =>
              `<div class="item-row"><div><div class="item-name">${escape(p.name)}</div><div class="item-sub">${escape(p.sku)} · ${escape(p.category)}</div></div><span class="qty-tag">${number(p.stock)} unidade(s)</span></div>`,
          )
          .join("")
      : '<div class="empty">Nenhum produto em atenção neste momento.</div>';
    const latest = [...data.movements].reverse().slice(0, 4);
    $("recent-movements").innerHTML = latest.length
      ? latest
          .map(
            (m) =>
              `<div class="item-row"><div class="movement-meta"><span class="movement-type ${m.type === "saida" ? "saida" : ""}">${m.type === "saida" ? "↗" : "↙"}</span><div><div class="item-name">${escape(m.product)}</div><div class="item-sub">${m.type === "saida" ? "Saída" : "Entrada"} · ${new Date(m.date).toLocaleDateString("pt-BR")}</div></div></div><strong>${m.type === "saida" ? "-" : "+"}${number(m.quantity)}</strong></div>`,
          )
          .join("")
      : '<div class="empty">Ainda não há movimentações registradas.</div>';
    renderProducts();
    renderLowStock();
    renderMovements();
  }
  const allLow = () => data.products.filter(isLow);
  function filteredLow() {
    const query = $("low-search").value.trim().toLowerCase();
    const cat = $("low-category").value;
    const byName = $("low-sort").value === "name";
    return allLow()
      .filter(
        (p) =>
          (!cat || p.category === cat) &&
          (!query ||
            p.name.toLowerCase().includes(query) ||
            p.sku.toLowerCase().includes(query)),
      )
      .sort((a, b) =>
        byName ? a.name.localeCompare(b.name, "pt-BR") : a.stock - b.stock,
      );
  }
  function renderLowStock() {
    const all = allLow();
    const cats = [...new Set(all.map((p) => p.category))];
    $("low-badge").textContent = number(all.length);
    $("low-count").textContent = number(all.length);
    $("low-categories").textContent = number(cats.length);
    $("low-categories-list").textContent = cats.length
      ? new Intl.ListFormat("pt-BR").format(cats)
      : "Nenhuma categoria";
    $("low-summary").textContent =
      `${number(all.length)} produto(s) sinalizado(s) como estoque baixo no catálogo.`;
    const rows = filteredLow();
    $("low-table-summary").textContent =
      `Exibindo ${rows.length} de ${all.length} produto(s)`;
    $("low-sort-label").textContent =
      $("low-sort").value === "name" ? "Ordenado pelo nome" : "Ordenado pelo menor estoque";
    $("low-table").innerHTML = rows.length
      ? rows
          .map((p) => {
            const [s, c] = status(p);
            return `<tr><td><strong>${escape(p.name)}</strong><small>${escape(p.sku)}</small></td><td>${escape(p.category)}</td><td class="stock-low">${number(p.stock)} unidade(s)</td><td>${number(minOf(p))} unidade(s)</td><td>${money(p.price)}</td><td><span class="state-badge ${c}">${s}</span></td><td><button type="button" class="entry-btn" data-entry="${p.id}">+ Registrar entrada</button></td></tr>`;
          })
          .join("")
      : '<tr><td colspan="7" style="text-align:center;padding:35px">Nenhum produto com estoque baixo.</td></tr>';
  }
  function filtered() {
    const query = $("search-input").value.trim().toLowerCase();
    const cat = $("category-filter").value;
    const situation = $("status-filter").value;
    return data.products.filter(
      (p) =>
        (!cat || p.category === cat) &&
        (!situation || status(p)[0] === situation) &&
        (!query ||
          p.name.toLowerCase().includes(query) ||
          p.sku.toLowerCase().includes(query)),
    );
  }
  function renderProducts() {
    let products = filtered();
    $("table-summary").textContent =
      `Exibindo ${products.length} de ${data.products.length} produto(s)`;
    $("product-table").innerHTML = products.length
      ? products
          .map((p) => {
            const [s, c] = status(p);
            const actions = isAdmin()
              ? `<div class="table-actions"><button type="button" data-edit="${p.id}">Editar</button>${p.inactive ? `<button type="button" class="success" data-reactivate="${p.id}">Reativar</button>` : `<button type="button" class="danger" data-remove="${p.id}">Inativar</button>`}</div>`
              : "—";
            return `<tr><td><strong>${escape(p.name)}</strong><small>${escape(p.sku)}</small></td><td>${escape(p.category)}</td><td>${money(p.price)}</td><td>${number(p.stock)}</td><td><span class="state-badge ${c}">${s}</span></td><td>${actions}</td></tr>`;
          })
          .join("")
      : '<tr><td colspan="6" style="text-align:center;padding:35px">Nenhum produto encontrado.</td></tr>';
  }
  function renderMovements() {
    $("movement-table").innerHTML = data.movements.length
      ? [...data.movements]
          .reverse()
          .map(
            (m) =>
              `<tr><td>${new Date(m.date).toLocaleString("pt-BR")}</td><td><strong>${escape(m.product)}</strong></td><td><span class="state-badge ${m.type === "entrada" ? "good" : "low"}">${m.type === "entrada" ? "Entrada" : "Saída"}</span></td><td>${number(m.quantity)}</td><td>${escape(m.note || "—")}</td></tr>`,
          )
          .join("")
      : '<tr><td colspan="5">Nenhuma movimentação registrada.</td></tr>';
  }
  function openProduct(id) {
    if (id && !isAdmin()) return;
    $("product-form").reset();
    const p = data.products.find((x) => x.id === id);
    $("product-dialog-title").textContent = p
      ? "Editar produto"
      : "Novo produto";
    $("product-id").value = p?.id ?? "";
    $("input-name").value = p?.name ?? "";
    $("input-sku").value = p?.sku ?? "";
    $("input-category").value = p?.category ?? "Informática";
    $("input-price").value = p?.price ?? "";
    $("input-stock").value = p?.stock ?? "";
    $("input-min").value = p ? minOf(p) : 5;
    $("product-dialog").showModal();
  }
  function saveProduct(event) {
    event.preventDefault();
    const id = Number($("product-id").value);
    const name = $("input-name").value.trim(),
      sku = $("input-sku").value.trim(),
      category = $("input-category").value,
      price = Number($("input-price").value),
      stock = Number($("input-stock").value),
      min = Number($("input-min").value);
    if (
      !Number.isInteger(min) ||
      min < 0 ||

      !name ||
      !sku ||
      !Number.isFinite(price) ||
      !Number.isInteger(stock) ||
      stock < 0
    ) {
      notify("Revise os campos do produto.");
      return;
    }
    if (id) {
      const p = isAdmin() && data.products.find((x) => x.id === id);
      if (p) {
        p.name = name;
        p.sku = sku;
        p.category = category;
        p.stock = stock;
        p.min = min;
      }
    } else {
      data.products.push({
        id: Math.max(0, ...data.products.map((p) => p.id)) + 1,
        name,
        sku,
        category,
        price,
        stock,
        min,
      });
    }
    persist();
    render();
    $("product-dialog").close();
    notify(id ? "Produto atualizado." : "Produto cadastrado.");
  }
  let pendingInactivate = null;
  function askInactivate(id) {
    const p = data.products.find((x) => x.id === id);
    if (!p) return;
    pendingInactivate = id;
    $("inactivate-name").textContent = p.name;
    $("inactivate-dialog").showModal();
  }
  function setInactive(id, inactive) {
    const p = data.products.find((x) => x.id === id);
    if (!p || !isAdmin()) return;
    p.inactive = inactive;
    persist();
    render();
    notify(inactive ? "Produto inativado." : "Produto reativado.");
  }
  function openMovement(productId, type) {
    if (!data.products.length) {
      notify("Cadastre um produto antes de movimentar.");
      return;
    }
    $("movement-form").reset();
    // Vindo de "Registrar entrada": produto e tipo ficam travados.
    $("move-product").disabled = $("move-type").disabled = Boolean(productId);
    $("move-product").innerHTML = data.products
      .filter((p) => !productId || p.id === productId)
      .map(
        (p) =>
          `<option value="${p.id}">${escape(p.name)} · ${escape(p.sku)}</option>`,
      )
      .join("");
    if (productId) $("move-product").value = productId;
    if (type) $("move-type").value = type;
    $("movement-dialog").showModal();
  }
  function saveMovement(event) {
    event.preventDefault();
    const id = Number($("move-product").value),
      type = $("move-type").value,
      quantity = Number($("move-quantity").value),
      note = $("move-note").value.trim(),
      p = data.products.find((x) => x.id === id);
    if (!p || !Number.isInteger(quantity) || quantity < 1) {
      notify("Verifique os dados da movimentação.");
      return;
    }
    if (type === "saida" && quantity > p.stock) {
      notify("A quantidade solicitada supera o estoque disponível.");
      return;
    }
    if (type === "entrada") p.stock += quantity;
    data.movements.push({
      id: Math.max(0, ...data.movements.map((m) => m.id)) + 1,
      product: p.name,
      type,
      quantity,
      note,
      date: new Date().toISOString(),
    });
    persist();
    render();
    $("movement-dialog").close();
    notify("Movimentação registrada com sucesso.");
    if (type === "saida") p.stock -= quantity;
    data.movements.push({
      id: Math.max(0, ...data.movements.map((m) => m.id)) + 1,
      product: p.name,
      type,
      quantity,
      note,
      date: new Date().toISOString(),
    });
    persist();
    render();
    $("movement-dialog").close();
    notify("Movimentação registrada com sucesso.");
  }
  function exportCsv() {
    downloadCsv(
      "stocklab-produtos.csv",
      ["Código", "Nome", "Categoria", "Preço", "Estoque"],
      filtered().map((p) => [p.sku, p.name, p.category, p.price, p.stock]),
    );
  }
  function exportLowCsv() {
    downloadCsv(
      "stocklab-estoque-baixo.csv",
      ["Código", "Nome", "Categoria", "Estoque", "Mínimo", "Faltam", "Preço", "Situação"],
      filteredLow().map((p) => [
        p.sku,
        p.name,
        p.category,
        p.stock,
        minOf(p),
        minOf(p) - p.stock,
        p.price,
        status(p)[0],
      ]),
    );
  }
  function downloadCsv(filename, header, lines) {
    const csv = [header, ...lines]
      .map((a) =>
        a
          .map((value) => '"' + String(value).replace(/"/g, '""') + '"')
          .join(";"),
      )
      .join("\r\n");
    const blob = new Blob(["\ufeff" + csv], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 500);
    notify("Exportação concluída.");
  }
  document
    .querySelectorAll(".nav-link")
    .forEach((b) => b.addEventListener("click", () => tab(b.dataset.tab)));
  document
    .querySelectorAll("[data-open-tab]")
    .forEach((b) => b.addEventListener("click", () => tab(b.dataset.openTab)));
  document
    .querySelectorAll("[data-close]")
    .forEach((b) =>
      b.addEventListener("click", () => $(b.dataset.close).close()),
    );
  $("add-btn").addEventListener("click", () => openProduct());
  $("product-form").addEventListener("submit", saveProduct);
  $("product-table").addEventListener("click", (e) => {
    const edit = e.target.closest("[data-edit]"),
      remove = e.target.closest("[data-remove]"),
      reactivate = e.target.closest("[data-reactivate]");
    if (edit) openProduct(Number(edit.dataset.edit));
    if (remove) askInactivate(Number(remove.dataset.remove));
    if (reactivate) setInactive(Number(reactivate.dataset.reactivate), false);
  });
  $("inactivate-confirm").addEventListener("click", () => {
    setInactive(pendingInactivate, true);
    $("inactivate-dialog").close();
  });
  $("search-input").addEventListener("input", renderProducts);
  $("category-filter").addEventListener("change", renderProducts);
  $("status-filter").addEventListener("change", renderProducts);
  $("move-btn").addEventListener("click", () => openMovement());
  $("low-table").addEventListener("click", (e) => {
    const entry = e.target.closest("[data-entry]");
    if (entry) openMovement(Number(entry.dataset.entry), "entrada");
  });
  $("low-search").addEventListener("input", renderLowStock);
  $("low-category").addEventListener("change", renderLowStock);
  $("low-sort").addEventListener("change", renderLowStock);
  $("low-export-btn").addEventListener("click", exportLowCsv);
  $("movement-form").addEventListener("submit", saveMovement);
  $("export-btn").addEventListener("click", exportCsv);
  $("reset-btn").addEventListener("click", () => {
    if (
      confirm(
        "Restaurar os dados iniciais da demonstração? As alterações feitas neste navegador serão perdidas.",
      )
    ) {
      data = initialData();
      persist();
      $("search-input").value = "";
      $("category-filter").value = "";
      $("status-filter").value = "";
      render();
      notify("Dados da demonstração restaurados.");
    }
  });
  // shortcut: login e senhas só no navegador (sem backend, senha em texto puro), não protegem dados de verdade; trocar por autenticação no servidor quando houver um.
  const USERS_KEY = "stocklab.users";
  const SESSION = "stocklab.session";
  let users;
  try {
    users = JSON.parse(localStorage.getItem(USERS_KEY));
  } catch {}
  if (!Array.isArray(users) || !users.length)
    users = [{ user: "admin", password: "stocklab", name: "Administrador", email: "" }];
  // Contas salvas antes do login por e-mail não tinham e-mail.
  for (const u of users) if (!u.email) u.email = `${u.user}@stocklab.com`;
  // Contas salvas antes dos perfis: só a conta "admin" vira administradora.
  for (const u of users) u.role ??= u.user === "admin" ? "admin" : "funcionario";
  const saveUsers = () => {
    try {
      localStorage.setItem(USERS_KEY, JSON.stringify(users));
      return true;
    } catch {
      notify("O navegador não conseguiu salvar os dados da conta.");
      return false;
    }
  };
  let currentUser = null;
  const me = () => users.find((u) => u.user === currentUser);
  const isAdmin = () => me()?.role === "admin";
  const initials = (name) =>
    name.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join("").toUpperCase();
  function fillProfile() {
    const u = me();
    if (!u) return;
    $("profile-form").reset();
    $("profile-name").value = u.name || "";
    $("profile-email").value = u.email || "";
    $("avatar").textContent = initials(u.name || u.user);
  }
  function saveProfile(e) {
    e.preventDefault();
    const u = me();
    if (!u) return;
    const name = $("profile-name").value.trim(),
      email = $("profile-email").value.trim().toLowerCase(),
      current = $("profile-current").value,
      next = $("profile-new").value,
      confirmNext = $("profile-confirm").value;
    if (!name || !email) {
      notify("Informe o nome e o e-mail.");
      return;
    }
    if (users.some((x) => x !== u && x.email === email)) {
      notify("Este e-mail já está em uso por outra conta.");
      return;
    }
    const changingPassword = Boolean(current || next || confirmNext);
    if (changingPassword) {
      if (current !== u.password) {
        notify("Senha atual incorreta.");
        return;
      }
      if (next.length < 6) {
        notify("A nova senha precisa ter pelo menos 6 caracteres.");
        return;
      }
      if (next !== confirmNext) {
        notify("A confirmação não confere com a nova senha.");
        return;
      }
    }
    const before = { ...u };
    u.name = name;
    u.email = email;
    if (changingPassword) u.password = next;
    if (!saveUsers()) {
      Object.assign(u, before);
      return;
    }
    fillProfile();
    notify(changingPassword ? "Perfil e senha atualizados." : "Perfil atualizado.");
  }
  function renderEmployees() {
    $("employee-table").innerHTML = users
      .map((u) => {
        const self = u.user === currentUser;
        const toggle = self
          ? ""
          : u.blocked
            ? `<button type="button" class="success" data-unblock="${escape(u.user)}">Liberar</button>`
            : `<button type="button" class="danger" data-block="${escape(u.user)}">Bloquear</button>`;
        return `<tr><td><strong>${escape(u.name || u.user)}${self ? " (você)" : ""}</strong><small>${escape(u.email)}</small></td><td>${u.role === "admin" ? "Administrador" : "Funcionário"}</td><td><span class="state-badge ${u.blocked ? "zero" : "good"}">${u.blocked ? "Bloqueado" : "Liberado"}</span></td><td><div class="table-actions"><button type="button" data-employee="${escape(u.user)}">Editar</button>${toggle}</div></td></tr>`;
      })
      .join("");
  }
  function openEmployee(id) {
    const u = users.find((x) => x.user === id);
    $("employee-form").reset();
    $("employee-dialog-title").textContent = u ? "Editar funcionário" : "Novo funcionário";
    $("employee-id").value = u?.user ?? "";
    $("employee-name").value = u?.name ?? "";
    $("employee-email").value = u?.email ?? "";
    $("employee-role").value = u?.role ?? "funcionario";
    // O admin não pode rebaixar a si mesmo: garante que sempre exista um administrador.
    $("employee-role").disabled = id === currentUser;
    $("employee-password").required = !u;
    $("employee-password").placeholder = u ? "Deixe em branco para manter" : "Mín. 6 caracteres";
    $("employee-dialog").showModal();
  }
  function saveEmployee(e) {
    e.preventDefault();
    if (me()?.role !== "admin") return;
    const id = $("employee-id").value,
      u = users.find((x) => x.user === id),
      name = $("employee-name").value.trim(),
      email = $("employee-email").value.trim().toLowerCase(),
      role = $("employee-role").value,
      password = $("employee-password").value;
    if (!name || !email) {
      notify("Informe o nome e o e-mail.");
      return;
    }
    if (users.some((x) => x !== u && x.email === email)) {
      notify("Este e-mail já está em uso por outra conta.");
      return;
    }
    if ((!u || password) && password.length < 6) {
      notify("A senha precisa ter pelo menos 6 caracteres.");
      return;
    }
    const before = u && { ...u };
    if (u) {
      Object.assign(u, { name, email });
      if (id !== currentUser) u.role = role;
      if (password) u.password = password;
    } else {
      users.push({ user: `u${Date.now()}`, name, email, role, password });
    }
    if (!saveUsers()) {
      u ? Object.assign(u, before) : users.pop();
      return;
    }
    if (id === currentUser) fillProfile();
    renderEmployees();
    $("employee-dialog").close();
    notify(u ? "Funcionário atualizado." : "Funcionário cadastrado.");
  }
  function setBlocked(id, blocked) {
    const u = users.find((x) => x.user === id);
    if (!u || id === currentUser || me()?.role !== "admin") return;
    u.blocked = blocked;
    if (!saveUsers()) {
      u.blocked = !blocked;
      return;
    }
    renderEmployees();
    notify(blocked ? "Acesso bloqueado." : "Acesso liberado.");
  }
  $("employee-add-btn").addEventListener("click", () => openEmployee());
  $("employee-form").addEventListener("submit", saveEmployee);
  $("employee-table").addEventListener("click", (e) => {
    const edit = e.target.closest("[data-employee]"),
      block = e.target.closest("[data-block]"),
      unblock = e.target.closest("[data-unblock]");
    if (edit) openEmployee(edit.dataset.employee);
    if (block) setBlocked(block.dataset.block, true);
    if (unblock) setBlocked(unblock.dataset.unblock, false);
  });
  function showApp(user) {
    currentUser = user;
    $("nav-funcionarios").classList.toggle("hidden", !isAdmin());
    render(); // a tabela de produtos muda conforme o perfil de quem entrou
    $("login-screen").classList.toggle("hidden", Boolean(user));
    $("app").classList.toggle("hidden", !user);
    if (user) fillProfile();
    else $("login-email").focus();
  }
  $("login-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const email = $("login-email").value.trim().toLowerCase();
    const account = users.find(
      (u) => u.email === email && u.password === $("login-password").value,
    );
    $("login-error").textContent = !account
      ? "E-mail ou senha inválidos."
      : account.blocked
        ? "Seu acesso está bloqueado. Fale com o administrador."
        : "";
    if (!account || account.blocked) return;
    sessionStorage.setItem(SESSION, account.user);
    $("login-form").reset();
    showApp(account.user);
  });
  $("logout-btn").addEventListener("click", () => {
    sessionStorage.removeItem(SESSION);
    tab("inicio");
    showApp(null);
  });
  $("profile-form").addEventListener("submit", saveProfile);
  const sessionUser = sessionStorage.getItem(SESSION);
  showApp(users.some((u) => u.user === sessionUser && !u.blocked) ? sessionUser : null);
  render();
})();
