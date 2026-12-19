(() => {
  const el = id => document.getElementById(id);
  const trad = key => (window.t ? window.t(key) : key);
  const isAr = () => document.documentElement.lang === 'ar';
  const argent = valeur => `${Math.round(Number(valeur || 0)).toLocaleString('fr-FR')} ${isAr() ? 'دج' : 'DA'}`;
  let clientsAutorises = [];
  let cachedAdminClients = [];
  let clientChoisi = null;
  let clientRepayChoisi = null;

  function makeSvg(paths, size = 14) {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('width', String(size));
    svg.setAttribute('height', String(size));
    svg.setAttribute('fill', 'none');
    svg.setAttribute('stroke', 'currentColor');
    svg.setAttribute('stroke-width', '2');
    svg.setAttribute('stroke-linecap', 'round');
    svg.setAttribute('stroke-linejoin', 'round');
    svg.setAttribute('aria-hidden', 'true');
    for (const def of paths) {
      const node = document.createElementNS('http://www.w3.org/2000/svg', def.tag || 'path');
      for (const [k, v] of Object.entries(def)) {
        if (k !== 'tag') node.setAttribute(k, String(v));
      }
      svg.append(node);
    }
    return svg;
  }

  function makeIconBtn(label, className, svgPaths, titleText = '') {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = className;
    if (titleText) {
      btn.title = titleText;
      btn.setAttribute('aria-label', titleText);
    }
    btn.append(makeSvg(svgPaths, 14));
    if (label) {
      const span = document.createElement('span');
      span.textContent = label;
      btn.append(span);
    }
    return btn;
  }

  function normalizeDzPhone(raw) {
    const digits = String(raw || '').replace(/[^\d]/g, '');
    if (!digits) return '';
    if (digits.startsWith('213')) return digits;
    if (digits.startsWith('0')) return `213${digits.slice(1)}`;
    return digits;
  }

  function buildReminderUrl(client) {
    const phone = normalizeDzPhone(client.phone);
    if (!phone) return '';
    const shop = (typeof data !== 'undefined' && data.shopName) ? data.shopName : '';
    const amount = argent(client.total_owed);
    const fullName = `${client.first_name || ''} ${client.last_name || ''}`.trim();
    const message = isAr()
      ? `السلام عليكم ${fullName}، تذكير ودي من ${shop || 'المتجر'}: رصيدكم الحالي المستحق هو ${amount}. شكراً لتفهمكم.`
      : `Bonjour ${fullName}, petit rappel cordial de ${shop || 'la boutique'} : votre solde de crédit actuel est de ${amount}. Merci pour votre confiance.`;
    return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
  }

  function initElements() {
    const fenetreCaisse = el('credit-cashier-dialog');
    const fenetreAdmin = el('edit-credit-client-dialog');
    const boutonDette = el('open-debt');

    if (boutonDette) {
      boutonDette.onclick = ouvrirCarnet;
    }

    const closeCreditDialogBtn = el('close-credit-dialog');
    if (closeCreditDialogBtn && fenetreCaisse) {
      closeCreditDialogBtn.onclick = () => fenetreCaisse.close();
    }

    const confirmCreditSaleBtn = el('confirm-credit-sale');
    if (confirmCreditSaleBtn) {
      confirmCreditSaleBtn.onclick = confirmerDette;
    }

    const creditSearchInput = el('credit-client-search');
    if (creditSearchInput) {
      creditSearchInput.oninput = dessinerClientsCaisse;
    }

    const adminSearchInput = el('credit-admin-search');
    if (adminSearchInput) {
      adminSearchInput.oninput = () => dessinerClientsAdmin(cachedAdminClients);
    }

    const cancelCreditClientBtn = el('cancel-credit-client');
    if (cancelCreditClientBtn && fenetreAdmin) {
      cancelCreditClientBtn.onclick = () => fenetreAdmin.close();
    }

    const formAjoutClient = el('credit-client-form');
    if (formAjoutClient) {
      formAjoutClient.onsubmit = ajouterClient;
    }

    const formEditClient = el('edit-credit-client-form');
    if (formEditClient) {
      formEditClient.onsubmit = modifierClient;
    }

    const toggleDettes = el('debt-enabled-toggle');
    if (toggleDettes) {
      toggleDettes.onchange = basculerDettes;
    }

    // Règlement de dette (Versement)
    const repayForm = el('repay-form');
    if (repayForm) {
      repayForm.onsubmit = async event => {
        event.preventDefault();
        const amount = Number(el('repay-amount').value);
        const note = el('repay-note').value.trim();
        if (!amount || amount <= 0) return notice(trad('invalidRepayAmount'));
        try {
          await window.boutique.addCreditPayment(adminSession, clientRepayChoisi, amount, note);
          el('repay-dialog').close();
          await refreshData();
          appliquerEtatCaisse();
          await chargerAdministration();
          notice(trad('paymentRecordedSuccess'));
        } catch (err) {
          notice(err.message || trad('repayError'));
        }
      };
    }

    const cancelRepayBtn = el('cancel-repay');
    if (cancelRepayBtn && el('repay-dialog')) {
      cancelRepayBtn.onclick = () => el('repay-dialog').close();
    }
  }

  function appliquerEtatCaisse() {
    const btn = el('open-debt');
    if (btn) btn.hidden = !data.debtEnabled;
    clientsAutorises = data.approvedClients || [];
    const toggle = el('debt-enabled-toggle');
    if (toggle) toggle.checked = Boolean(data.debtEnabled);
    const statusText = el('debt-status-text');
    if (statusText) {
      statusText.textContent = data.debtEnabled ? trad('statusActive') : trad('statusDisabled');
      statusText.style.color = data.debtEnabled ? '#059669' : '#dc2626';
    }
    const adminPanel = el('debt-admin-content');
    if (adminPanel) adminPanel.classList.toggle('is-enabled', Boolean(data.debtEnabled));
  }

  function afficherPanierDette() {
    const zone = el('credit-cart-items');
    if (!zone) return;
    zone.replaceChildren();
    if (!cart.length) {
      zone.append(txt('p', trad('emptyCart'), 'empty-state'));
    }
    for (const article of cart) {
      zone.append(txt('p', `${article.name} × ${article.quantity} — ${argent(article.price * article.quantity)}`));
    }
    const cartTotal = cart.reduce((total, article) => total + article.price * article.quantity, 0);
    el('credit-cart-total').textContent = argent(cartTotal);

    const selectedClient = clientsAutorises.find(c => c.id === clientChoisi);
    const limit = Number(selectedClient?.credit_limit) || 0;
    const owed = Number(selectedClient?.total_owed) || 0;
    const overLimit = selectedClient && limit > 0 && (owed + cartTotal) > limit;
    el('confirm-credit-sale').disabled = !clientChoisi || !cart.length || overLimit;
  }

  function txt(tag, valeur, classe) {
    const noeud = document.createElement(tag);
    noeud.textContent = String(valeur ?? '');
    if (classe) noeud.className = classe;
    return noeud;
  }

  async function ouvrirCarnet(options = {}) {
    const isProposal = Boolean(options && options.fromEmptyCheckout);
    if (!data.debtEnabled) return;
    if (!cart.length) {
      notice(trad('emptyCartDebtNotice'));
      return;
    }
    try {
      await refreshData();
      appliquerEtatCaisse();
    } catch {}
    clientChoisi = null;
    if (el('credit-client-search')) el('credit-client-search').value = '';
    const banner = el('credit-proposal-banner');
    if (banner) banner.hidden = !isProposal;
    const dtEl = el('credit-meta-datetime');
    const cEl = el('credit-meta-cashier');
    if (dtEl) {
      const now = new Date();
      dtEl.textContent = now.toLocaleString(isAr() ? 'ar-DZ' : 'fr-FR', {
        day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit'
      });
    }
    if (cEl) {
      cEl.textContent = window.activeCashierAccount
        ? `${window.activeCashierAccount.firstName} ${window.activeCashierAccount.lastName}`.trim()
        : trad('cashier');
    }
    afficherPanierDette();
    dessinerClientsCaisse();
    const fenetreCaisse = el('credit-cashier-dialog');
    if (fenetreCaisse) {
      if (!fenetreCaisse.open) fenetreCaisse.showModal();
      setTimeout(() => el('credit-client-search')?.focus(), 40);
    }
  }

  function dessinerClientsCaisse() {
    const zone = el('credit-clients');
    if (!zone) return;
    zone.replaceChildren();
    const query = el('credit-client-search') ? el('credit-client-search').value.trim().toLowerCase() : '';
    const cartTotal = cart.reduce((sum, article) => sum + article.price * article.quantity, 0);

    const filtres = clientsAutorises.filter(c =>
      !query ||
      `${c.first_name} ${c.last_name}`.toLowerCase().includes(query) ||
      String(c.phone || '').toLowerCase().includes(query)
    );

    if (!filtres.length) {
      zone.append(txt('p', clientsAutorises.length ? trad('noClientMatches') : trad('noApprovedClients'), 'empty-state'));
      return;
    }

    for (const client of filtres) {
      const owed = Number(client.total_owed) || 0;
      const limit = Number(client.credit_limit) || 0;
      const willExceed = limit > 0 && (owed + cartTotal) > limit;

      const choix = document.createElement('button');
      choix.type = 'button';
      choix.className = `credit-client-choice${clientChoisi === client.id ? ' selected' : ''}${willExceed ? ' is-overlimit' : ''}`;
      const infoRow = document.createElement('div');
      infoRow.className = 'credit-client-choice-head';
      infoRow.append(txt('strong', `${client.first_name} ${client.last_name}`));
      if (owed > 0) {
        infoRow.append(txt('span', `-${argent(owed)}`, 'credit-client-owed'));
      }
      const metaParts = [client.phone || '—'];
      if (limit > 0) {
        metaParts.push(`${trad('creditLimitShort')}: ${argent(limit)}`);
      }
      choix.append(infoRow, txt('small', metaParts.join(' · ')));
      if (willExceed) {
        choix.append(txt('small', trad('creditLimitExceeded'), 'credit-limit-warn'));
      }
      choix.addEventListener('click', () => {
        clientChoisi = client.id;
        dessinerClientsCaisse();
        afficherPanierDette();
      });
      zone.append(choix);
    }
  }

  async function confirmerDette() {
    if (!clientChoisi || !cart.length || !data.debtEnabled) return;
    const total = cart.reduce((sum, article) => sum + article.price * article.quantity, 0);
    const date = new Date();
    const vente = {
      id: `V-${Date.now()}`,
      date: date.toLocaleString(isAr() ? 'ar-DZ' : 'fr-FR'),
      timestamp: date.toISOString(),
      items: cart.map(article => ({ ...article })),
      total,
      cashierId: window.activeCashierAccount ? window.activeCashierAccount.id : null,
      cashierName: window.activeCashierAccount ? `${window.activeCashierAccount.firstName} ${window.activeCashierAccount.lastName}`.trim() : ''
    };
    const bouton = el('confirm-credit-sale');
    bouton.disabled = true;

    try {
      await window.boutique.addCreditSale(clientChoisi, vente);
      await refreshData();
      appliquerEtatCaisse();
      renderHistory();
      renderProducts();
      renderTodayTotal();
      renderReport();
      cart = [];
      if (el('received')) el('received').value = '';
      renderCart();
      const fenetreCaisse = el('credit-cashier-dialog');
      if (fenetreCaisse) fenetreCaisse.close();
      const client = clientsAutorises.find(p => p.id === clientChoisi);
      fillReceipt({
        ...vente,
        paymentMethod: 'debt',
        clientName: client ? `${client.first_name} ${client.last_name}` : '',
        clientPhone: client ? client.phone : '',
        received: 0,
        change: 0
      });
      if (!data.noPrinterMode) {
        await window.boutique.print();
      }
      notice(trad('debtRecordedSuccess'));
      document.getElementById('barcode')?.focus();
    } catch (erreur) {
      notice(erreur.message || trad('debtRecordFailure'));
      bouton.disabled = false;
    }
  }

  function updateCreditKpis(clients) {
    const activeCount = clients.filter(c => Boolean(c.active)).length;
    const totalOwed = clients.reduce((sum, c) => sum + Math.max(0, Number(c.total_owed) || 0), 0);
    const indebtedCount = clients.filter(c => (Number(c.total_owed) || 0) > 0).length;
    if (el('credit-kpi-active')) el('credit-kpi-active').textContent = String(activeCount);
    if (el('credit-kpi-total')) el('credit-kpi-total').textContent = argent(totalOwed);
    if (el('credit-kpi-indebted')) el('credit-kpi-indebted').textContent = String(indebtedCount);
  }

  async function chargerAdministration() {
    if (!adminSession) return;
    try {
      const resultat = await window.boutique.loadCreditData(adminSession);
      cachedAdminClients = resultat.clients || [];
      updateCreditKpis(cachedAdminClients);
      dessinerClientsAdmin(cachedAdminClients);
      dessinerDettes(resultat.debts || []);
      dessinerEvolution(resultat.debts || []);
      appliquerEtatCaisse();
    } catch (err) {
      console.error('Erreur chargement crédit:', err);
    }
  }

  function dessinerClientsAdmin(clients) {
    const zone = el('credit-client-list');
    if (!zone) return;
    zone.replaceChildren();

    const query = (el('credit-admin-search')?.value || '').trim().toLowerCase();
    const list = (clients || []).filter(c =>
      !query ||
      `${c.first_name} ${c.last_name}`.toLowerCase().includes(query) ||
      String(c.phone || '').toLowerCase().includes(query)
    );

    if (!list.length) {
      zone.append(txt('p', clients.length ? trad('noClientMatches') : trad('noClientsRegistered'), 'empty-state'));
      return;
    }

    for (const client of list) {
      const owed = Number(client.total_owed) || 0;
      const limit = Number(client.credit_limit) || 0;
      const ratio = limit > 0 ? Math.min(100, Math.round((owed / limit) * 100)) : 0;

      const card = document.createElement('article');
      card.className = `credit-admin-client${client.active ? '' : ' inactive'}`;

      const topRow = document.createElement('div');
      topRow.className = 'credit-admin-top';

      const info = document.createElement('div');
      info.className = 'credit-admin-client-info';
      const titleLine = document.createElement('div');
      titleLine.className = 'credit-client-name-line';
      titleLine.append(
        txt('strong', `${client.first_name} ${client.last_name}`),
        txt('span', client.active ? trad('statusActive') : trad('statusDisabled'), `credit-state-tag ${client.active ? 'is-active' : 'is-paused'}`)
      );
      const phoneEl = txt('small', client.phone || '—', 'credit-client-phone-text');
      phoneEl.dir = 'ltr';
      info.append(titleLine, phoneEl);

      const balBox = document.createElement('div');
      balBox.className = 'credit-balance-box';
      balBox.append(
        txt('small', trad('debtRemaining')),
        txt('strong', argent(owed), owed > 0 ? 'credit-owed-amt' : 'credit-clear-amt')
      );

      topRow.append(info, balBox);
      card.append(topRow);

      if (limit > 0) {
        const meterWrap = document.createElement('div');
        meterWrap.className = 'credit-limit-meter';
        const meterMeta = document.createElement('div');
        meterMeta.className = 'credit-limit-meta';
        meterMeta.append(
          txt('span', `${trad('creditLimitShort')}: ${argent(limit)}`),
          txt('span', `${ratio}%`, ratio >= 90 ? 'is-danger' : ratio >= 70 ? 'is-warn' : '')
        );
        const track = document.createElement('div');
        track.className = 'credit-limit-track';
        const fill = document.createElement('div');
        fill.className = `credit-limit-fill${ratio >= 90 ? ' is-danger' : ratio >= 70 ? ' is-warn' : ''}`;
        fill.style.width = `${ratio}%`;
        track.append(fill);
        meterWrap.append(meterMeta, track);
        card.append(meterWrap);
      }

      const actions = document.createElement('div');
      actions.className = 'credit-admin-actions';

      // Encaisser versement
      const verser = makeIconBtn(
        trad('recordRepaymentBtn'),
        'repay-btn',
        [{ tag: 'polyline', points: '20 6 9 17 4 12' }],
        trad('recordRepaymentBtn')
      );
      verser.addEventListener('click', () => {
        clientRepayChoisi = client.id;
        el('repay-client-info').textContent = `${trad('client')} : ${client.first_name} ${client.last_name} (${client.phone}) — ${trad('debtRemaining')} ${argent(owed)}`;
        el('repay-amount').value = owed > 0 ? owed : '';
        el('repay-note').value = '';
        el('repay-dialog').showModal();
      });
      actions.append(verser);

      // Rappel WhatsApp si solde > 0 et téléphone valide
      const waUrl = owed > 0 ? buildReminderUrl(client) : '';
      if (waUrl) {
        const waBtn = document.createElement('a');
        waBtn.href = waUrl;
        waBtn.target = '_blank';
        waBtn.rel = 'noopener noreferrer';
        waBtn.className = 'credit-icon-btn is-wa';
        waBtn.title = trad('creditWaReminderBtn');
        waBtn.setAttribute('aria-label', trad('creditWaReminderBtn'));
        waBtn.append(
          makeSvg([{ d: 'M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z' }], 14)
        );
        actions.append(waBtn);
      }

      // Modifier
      const modifier = makeIconBtn(
        '',
        'credit-icon-btn',
        [
          { d: 'M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7' },
          { d: 'M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z' }
        ],
        trad('editClientBtn')
      );
      modifier.addEventListener('click', () => {
        const formulaire = el('edit-credit-client-form');
        formulaire.elements.id.value = client.id;
        formulaire.elements.firstName.value = client.first_name;
        formulaire.elements.lastName.value = client.last_name;
        formulaire.elements.phone.value = client.phone;
        if (formulaire.elements.creditLimit) {
          formulaire.elements.creditLimit.value = limit > 0 ? limit : '';
        }
        el('edit-credit-client-dialog').showModal();
      });
      actions.append(modifier);

      // Activer / Suspendre
      const statut = makeIconBtn(
        client.active ? trad('toggleDeactivate') : trad('toggleActivate'),
        'credit-state-btn',
        client.active
          ? [{ tag: 'rect', x: 6, y: 4, width: 4, height: 16 }, { tag: 'rect', x: 14, y: 4, width: 4, height: 16 }]
          : [{ tag: 'polygon', points: '5 3 19 12 5 21 5 3' }],
        client.active ? trad('toggleDeactivate') : trad('toggleActivate')
      );
      statut.addEventListener('click', async () => {
        await window.boutique.toggleCreditClient(adminSession, client.id, !Boolean(client.active));
        await refreshData();
        appliquerEtatCaisse();
        await chargerAdministration();
      });
      actions.append(statut);

      // Supprimer
      const supprimer = makeIconBtn(
        '',
        'credit-icon-btn is-danger',
        [
          { tag: 'polyline', points: '3 6 5 6 21 6' },
          { d: 'M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6' },
          { d: 'M10 11v6' },
          { d: 'M14 11v6' }
        ],
        trad('deleteClientBtn')
      );
      supprimer.addEventListener('click', async () => {
        if (owed > 0) {
          window.customConfirm && await window.customConfirm(
            trad('cannotDeleteTitle'),
            `${trad('cannotDeleteDebt')}\n(${client.first_name} ${client.last_name} : ${argent(owed)})`
          );
          return;
        }
        const messageSuppr = isAr()
          ? `هل أنت متأكد من حذف العميل ${client.first_name} ${client.last_name} نهائياً ؟`
          : `Voulez-vous vraiment supprimer le client ${client.first_name} ${client.last_name} définitivement ?`;
        const ok = window.customConfirm
          ? await window.customConfirm(trad('deleteClientBtn'), messageSuppr)
          : confirm(messageSuppr);
        if (!ok) return;
        try {
          await window.boutique.deleteCreditClient(adminSession, client.id);
          await refreshData();
          appliquerEtatCaisse();
          await chargerAdministration();
          notice(trad('clientDeletedSuccess'));
        } catch (err) {
          notice(err.message || trad('cannotDeleteTitle'));
        }
      });
      actions.append(supprimer);

      card.append(actions);
      zone.append(card);
    }
  }

  function dessinerDettes(dettes) {
    const zone = el('credit-debt-list');
    if (!zone) return;
    zone.replaceChildren();
    if (!dettes.length) {
      zone.append(txt('p', trad('noCreditPurchases'), 'empty-state'));
      return;
    }
    for (const dette of dettes) {
      const carte = document.createElement('article');
      carte.className = 'credit-debt-record';
      const head = document.createElement('div');
      head.className = 'credit-debt-record-head';
      head.append(
        txt('strong', `${dette.first_name} ${dette.last_name}`),
        txt('span', argent(dette.amount), 'credit-debt-amt')
      );
      carte.append(
        head,
        txt('time', new Date(dette.timestamp).toLocaleString(isAr() ? 'ar-DZ' : 'fr-FR'))
      );
      if (Array.isArray(dette.items) && dette.items.length) {
        const itemsWrap = document.createElement('p');
        itemsWrap.textContent = dette.items.map(a => `${a.name} ×${a.quantity}`).join(' · ');
        carte.append(itemsWrap);
      }
      zone.append(carte);
    }
  }

  function dessinerEvolution(dettes) {
    const zone = el('debt-evolution-chart');
    if (!zone) return;
    zone.replaceChildren();
    if (!dettes.length) {
      zone.append(txt('p', trad('noDebtsToGraph'), 'empty-state'));
      return;
    }
    const jours = new Map();
    for (const dette of [...dettes].reverse()) {
      const jour = String(dette.timestamp).slice(0, 10);
      jours.set(jour, (jours.get(jour) || 0) + Number(dette.amount));
    }
    let cumul = 0;
    const points = [...jours.entries()].map(([jour, montant], index) => {
      cumul += montant;
      const x = jours.size <= 1 ? 380 : 44 + index * (680 / Math.max(1, jours.size - 1));
      return { jour, cumul, x };
    });
    const maximum = Math.max(1, ...points.map(p => p.cumul));

    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 760 240');
    svg.setAttribute('role', 'img');
    svg.setAttribute('aria-label', trad('debtEvolutionLabel'));

    if (points.length > 1) {
      const polyline = document.createElementNS(svg.namespaceURI, 'polyline');
      polyline.setAttribute('points', points.map(p => `${p.x},${200 - (p.cumul / maximum) * 160}`).join(' '));
      polyline.setAttribute('fill', 'none');
      polyline.setAttribute('stroke', '#4f46e5');
      polyline.setAttribute('stroke-width', '3.5');
      polyline.setAttribute('stroke-linecap', 'round');
      polyline.setAttribute('stroke-linejoin', 'round');
      svg.append(polyline);
    }

    points.forEach(point => {
      const y = 200 - (point.cumul / maximum) * 160;
      const cercle = document.createElementNS(svg.namespaceURI, 'circle');
      cercle.setAttribute('cx', String(point.x));
      cercle.setAttribute('cy', String(y));
      cercle.setAttribute('r', '5.5');
      cercle.setAttribute('fill', '#10b981');
      cercle.setAttribute('stroke', '#ffffff');
      cercle.setAttribute('stroke-width', '2');
      const titre = document.createElementNS(svg.namespaceURI, 'title');
      titre.textContent = `${point.jour} · ${trad('debtCumulative')} ${argent(point.cumul)}`;
      cercle.append(titre);
      svg.append(cercle);

      const libelle = document.createElementNS(svg.namespaceURI, 'text');
      libelle.setAttribute('x', String(point.x));
      libelle.setAttribute('y', '226');
      libelle.setAttribute('text-anchor', 'middle');
      libelle.setAttribute('fill', '#64748b');
      libelle.setAttribute('font-size', '10px');
      libelle.setAttribute('font-weight', '600');
      libelle.textContent = point.jour;
      svg.append(libelle);
    });

    zone.append(svg);
  }

  async function ajouterClient(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const rawLimit = form.elements.creditLimit ? String(form.elements.creditLimit.value || '').trim() : '';
    const creditLimit = rawLimit !== '' && Number(rawLimit) > 0 ? Number(rawLimit) : 0;
    const client = {
      firstName: form.elements.firstName.value.trim(),
      lastName: form.elements.lastName.value.trim(),
      phone: form.elements.phone.value.trim(),
      creditLimit
    };
    if (!client.firstName || !client.lastName || !client.phone) {
      notice(trad('fillAllClientFields'));
      return;
    }
    try {
      await window.boutique.addCreditClient(adminSession, client);
      form.reset();
      await refreshData();
      appliquerEtatCaisse();
      await chargerAdministration();
      notice(trad('clientAddedSuccess'));
    } catch (err) {
      notice(err.message || trad('debtRecordFailure'));
    }
  }

  async function modifierClient(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const rawLimit = form.elements.creditLimit ? String(form.elements.creditLimit.value || '').trim() : '';
    const creditLimit = rawLimit !== '' && Number(rawLimit) > 0 ? Number(rawLimit) : 0;
    const client = {
      id: Number(form.elements.id.value),
      firstName: form.elements.firstName.value.trim(),
      lastName: form.elements.lastName.value.trim(),
      phone: form.elements.phone.value.trim(),
      creditLimit
    };
    try {
      await window.boutique.updateCreditClient(adminSession, client);
      el('edit-credit-client-dialog').close();
      await refreshData();
      appliquerEtatCaisse();
      await chargerAdministration();
      notice(trad('clientUpdatedSuccess'));
    } catch (err) {
      notice(err.message || trad('debtRecordFailure'));
    }
  }

  async function basculerDettes(event) {
    const actif = event.currentTarget.checked;
    try {
      await window.boutique.setDebtEnabled(adminSession, actif);
      await refreshData();
      appliquerEtatCaisse();
      notice(actif ? trad('debtSystemEnabled') : trad('debtSystemDisabled'));
    } catch (erreur) {
      event.currentTarget.checked = !actif;
      notice(erreur.message || trad('debtToggleError'));
    }
  }

  window.chargerAdministrationDettes = chargerAdministration;
  window.appliquerEtatCaisseDettes = appliquerEtatCaisse;
  window.ouvrirCarnetDettes = ouvrirCarnet;

  window.addEventListener('boutique-ready', () => {
    initElements();
    appliquerEtatCaisse();
  }, { once: true });

  if (window.boutiqueReady) {
    initElements();
    appliquerEtatCaisse();
  }

  document.addEventListener('admin-access', chargerAdministration);
  window.addEventListener('credit-settings-updated', appliquerEtatCaisse);
})();
