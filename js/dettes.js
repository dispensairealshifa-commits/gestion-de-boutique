(() => {
  const el = id => document.getElementById(id);
  const trad = key => (window.t ? window.t(key) : key);
  const argent = valeur => `${Math.round(Number(valeur || 0)).toLocaleString('fr-FR')} ${document.documentElement.lang === 'ar' ? 'دج' : 'DA'}`;
  let clientsAutorises = [];
  let clientChoisi = null;
  let clientRepayChoisi = null;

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
    el('credit-cart-total').textContent = argent(cart.reduce((total, article) => total + article.price * article.quantity, 0));
    el('confirm-credit-sale').disabled = !clientChoisi || !cart.length;
  }

  function txt(tag, valeur, classe) {
    const noeud = document.createElement(tag);
    noeud.textContent = String(valeur ?? '');
    if (classe) noeud.className = classe;
    return noeud;
  }

  function ouvrirCarnet() {
    if (!data.debtEnabled) return;
    if (!cart.length) {
      notice(trad('emptyCartDebtNotice'));
      return;
    }
    clientChoisi = null;
    if (el('credit-client-search')) el('credit-client-search').value = '';
    afficherPanierDette();
    dessinerClientsCaisse();
    const fenetreCaisse = el('credit-cashier-dialog');
    if (fenetreCaisse) fenetreCaisse.showModal();
  }

  function dessinerClientsCaisse() {
    const zone = el('credit-clients');
    if (!zone) return;
    zone.replaceChildren();
    const query = el('credit-client-search') ? el('credit-client-search').value.trim().toLowerCase() : '';

    const filtres = clientsAutorises.filter(c =>
      !query ||
      `${c.first_name} ${c.last_name}`.toLowerCase().includes(query) ||
      c.phone.toLowerCase().includes(query)
    );

    if (!filtres.length) {
      zone.append(txt('p', clientsAutorises.length ? trad('noClientMatches') : trad('noApprovedClients'), 'empty-state'));
      return;
    }

    for (const client of filtres) {
      const choix = document.createElement('button');
      choix.type = 'button';
      choix.className = `credit-client-choice${clientChoisi === client.id ? ' selected' : ''}`;
      choix.append(txt('strong', `${client.first_name} ${client.last_name}`), txt('small', client.phone));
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
      date: date.toLocaleString(document.documentElement.lang === 'ar' ? 'ar-DZ' : 'fr-FR'),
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
      renderHistory();
      renderProducts();
      renderTodayTotal();
      renderReport();
      cart = [];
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

  async function chargerAdministration() {
    if (!adminSession) return;
    try {
      const resultat = await window.boutique.loadCreditData(adminSession);
      dessinerClientsAdmin(resultat.clients || []);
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
    if (!clients.length) {
      zone.append(txt('p', trad('noClientsRegistered'), 'empty-state'));
      return;
    }

    for (const client of clients) {
      const ligne = document.createElement('article');
      ligne.className = `credit-admin-client${client.active ? '' : ' inactive'}`;

      const informations = document.createElement('div');
      informations.className = 'credit-admin-client-info';
      const soldeText = txt('small', `${trad('debtRemaining')} ${argent(client.total_owed)}`);
      soldeText.style.fontWeight = '700';
      soldeText.style.color = client.total_owed > 0 ? '#dc2626' : '#059669';

      informations.append(
        txt('strong', `${client.first_name} ${client.last_name}`),
        txt('small', client.phone),
        soldeText
      );

      // Bouton Versement
      const verser = txt('button', trad('recordRepaymentBtn'), 'repay-btn');
      verser.type = 'button';
      verser.addEventListener('click', () => {
        clientRepayChoisi = client.id;
        el('repay-client-info').textContent = `${trad('client')} : ${client.first_name} ${client.last_name} (${client.phone}) — ${trad('debtRemaining')} ${argent(client.total_owed)}`;
        el('repay-amount').value = client.total_owed > 0 ? client.total_owed : '';
        el('repay-note').value = '';
        el('repay-dialog').showModal();
      });

      const modifier = txt('button', trad('editClientBtn'));
      modifier.type = 'button';
      modifier.addEventListener('click', () => {
        const formulaire = el('edit-credit-client-form');
        formulaire.elements.id.value = client.id;
        formulaire.elements.firstName.value = client.first_name;
        formulaire.elements.lastName.value = client.last_name;
        formulaire.elements.phone.value = client.phone;
        el('edit-credit-client-dialog').showModal();
      });

      // Bouton Supprimer
      const supprimer = txt('button', `🗑 ${trad('deleteClientBtn')}`, 'btn-delete-client');
      supprimer.type = 'button';
      supprimer.style.cssText = 'background:#fef2f2;color:#dc2626;border:1px solid #fecaca;font-size:11px;padding:6px 10px;border-radius:8px;';
      supprimer.addEventListener('click', async () => {
        if (Number(client.total_owed) > 0) {
          window.customConfirm && await window.customConfirm(
            trad('cannotDeleteTitle'),
            `${trad('cannotDeleteDebt')}\n(${client.first_name} ${client.last_name} : ${argent(client.total_owed)})`,
            '⚠'
          );
          return;
        }
        const messageSuppr = document.documentElement.lang === 'ar'
          ? `هل أنت متأكد من حذف العميل ${client.first_name} ${client.last_name} نهائياً ؟`
          : `Voulez-vous vraiment supprimer le client ${client.first_name} ${client.last_name} définitivement ?`;
        const ok = window.customConfirm
          ? await window.customConfirm(trad('deleteClientBtn'), messageSuppr, '🗑')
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

      // Bouton statut: Active montre 'معلق' / 'Suspendre' pour désactiver, Inactive montre 'مفعل' / 'Activer'
      const statut = txt('button', client.active ? trad('toggleDeactivate') : trad('toggleActivate'));
      statut.type = 'button';
      statut.addEventListener('click', async () => {
        await window.boutique.toggleCreditClient(adminSession, client.id, !Boolean(client.active));
        await refreshData();
        appliquerEtatCaisse();
        await chargerAdministration();
      });

      ligne.append(informations, verser, modifier, supprimer, statut);
      zone.append(ligne);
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
      carte.append(
        txt('strong', `${dette.first_name} ${dette.last_name} · ${argent(dette.amount)}`),
        txt('time', new Date(dette.timestamp).toLocaleString(document.documentElement.lang === 'ar' ? 'ar-DZ' : 'fr-FR'))
      );
      if (Array.isArray(dette.items)) {
        for (const article of dette.items) {
          carte.append(txt('p', `${article.name} × ${article.quantity} — ${argent(article.price * article.quantity)}`));
        }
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
      polyline.setAttribute('stroke', '#6366f1');
      polyline.setAttribute('stroke-width', '4');
      polyline.setAttribute('stroke-linecap', 'round');
      polyline.setAttribute('stroke-linejoin', 'round');
      svg.append(polyline);
    }

    points.forEach(point => {
      const y = 200 - (point.cumul / maximum) * 160;
      const cercle = document.createElementNS(svg.namespaceURI, 'circle');
      cercle.setAttribute('cx', String(point.x));
      cercle.setAttribute('cy', String(y));
      cercle.setAttribute('r', '6');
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
    const client = {
      firstName: form.elements.firstName.value.trim(),
      lastName: form.elements.lastName.value.trim(),
      phone: form.elements.phone.value.trim()
    };
    if (!client.firstName || !client.lastName || !client.phone) {
      notice(trad('fillAllClientFields'));
      return;
    }
    await window.boutique.addCreditClient(adminSession, client);
    form.reset();
    await refreshData();
    appliquerEtatCaisse();
    await chargerAdministration();
    notice(trad('clientAddedSuccess'));
  }

  async function modifierClient(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const client = {
      id: Number(form.elements.id.value),
      firstName: form.elements.firstName.value.trim(),
      lastName: form.elements.lastName.value.trim(),
      phone: form.elements.phone.value.trim()
    };
    await window.boutique.updateCreditClient(adminSession, client);
    el('edit-credit-client-dialog').close();
    await refreshData();
    appliquerEtatCaisse();
    await chargerAdministration();
    notice(trad('clientUpdatedSuccess'));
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
