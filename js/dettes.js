(() => {
  const el = id => document.getElementById(id);
  const argent = valeur => `${Number(valeur || 0).toFixed(2)} ${document.documentElement.lang === 'ar' ? 'دج' : 'DA'}`;
  let clientsAutorises = [];
  let clientChoisi = null;
  let fenetreCaisse;
  let panneauAdmin;
  let fenetreAdmin;

  function creerInterface() {
    const actionsCatalogue = document.querySelector('.catalog .panel-heading');
    const boutonDette = document.createElement('button');
    boutonDette.id = 'open-debt';
    boutonDette.className = 'debt-open-button';
    boutonDette.type = 'button';
    boutonDette.hidden = true;
    boutonDette.innerHTML = '<span aria-hidden="true">♙＋</span><span>Carnet de dette</span>';
    boutonDette.addEventListener('click', ouvrirCarnet);
    actionsCatalogue.insertBefore(boutonDette, el('product-count'));

    fenetreCaisse = document.createElement('dialog');
    fenetreCaisse.id = 'credit-cashier-dialog';
    fenetreCaisse.className = 'debt-dialog';
    fenetreCaisse.innerHTML = '<div class="debt-dialog-head"><div><span class="eyebrow">CARNET CLIENT</span><h2>Enregistrer une dette</h2></div><button type="button" id="close-credit-dialog">Fermer</button></div><div class="debt-workflow"><section><h3>Client autorisé</h3><div id="credit-clients" class="credit-clients"></div></section><section><h3>Panier actuel</h3><div id="credit-cart-items" class="credit-cart-items"></div><div class="credit-total"><span>Total à crédit</span><strong id="credit-cart-total">0,00 DA</strong></div><button type="button" id="confirm-credit-sale" class="primary" disabled>Confirmer la dette</button></section></div>';
    document.body.append(fenetreCaisse);
    el('close-credit-dialog').addEventListener('click', () => fenetreCaisse.close());
    el('confirm-credit-sale').addEventListener('click', confirmerDette);

    panneauAdmin = document.createElement('section');
    panneauAdmin.id = 'debt-admin-panel';
    panneauAdmin.className = 'settings-card panel debt-admin-panel';
    panneauAdmin.hidden = true;
    panneauAdmin.innerHTML = '<div class="debt-admin-head"><div><span class="eyebrow">GESTION DES DETTES</span><h2>Comptes clients et évolution</h2><p>Seul l’administrateur peut gérer les clients autorisés.</p></div><label class="debt-toggle"><span>Désactiver</span><input id="debt-enabled-toggle" type="checkbox" aria-label="Activer le carnet de dettes"><span class="debt-switch"></span><span>Activer</span></label></div><div class="debt-admin-grid"><section class="debt-admin-box"><h3>Clients autorisés</h3><form id="credit-client-form" class="credit-client-form"><input name="firstName" placeholder="Prénom" required><input name="lastName" placeholder="Nom" required><input name="phone" type="tel" placeholder="Téléphone" required><button class="primary" type="submit">Ajouter le client</button></form><div id="credit-client-list" class="credit-client-list"></div></section><section class="debt-admin-box"><h3>Évolution des dettes</h3><div id="debt-evolution-chart" class="debt-evolution-chart"></div><h3>Achats à crédit</h3><div id="credit-debt-list" class="credit-debt-list"></div></section></div>';
    const historique = document.querySelector('.history-report-card');
    historique.after(panneauAdmin);
    panneauAdmin.hidden = true;

    fenetreAdmin = document.createElement('dialog');
    fenetreAdmin.id = 'edit-credit-client-dialog';
    fenetreAdmin.className = 'debt-dialog client-edit-dialog';
    fenetreAdmin.innerHTML = '<form id="edit-credit-client-form"><h2>Modifier le client</h2><input name="id" type="hidden"><label>Prénom<input name="firstName" required></label><label>Nom<input name="lastName" required></label><label>Téléphone<input name="phone" type="tel" required></label><div class="debt-dialog-actions"><button type="button" id="cancel-credit-client">Annuler</button><button class="primary" type="submit">Enregistrer</button></div></form>';
    document.body.append(fenetreAdmin);
    el('cancel-credit-client').addEventListener('click', () => fenetreAdmin.close());
    el('credit-client-form').addEventListener('submit', ajouterClient);
    el('edit-credit-client-form').addEventListener('submit', modifierClient);
    el('debt-enabled-toggle').addEventListener('change', basculerDettes);

    document.querySelectorAll('[data-tab]').forEach(bouton => bouton.addEventListener('click', () => {
      if (bouton.dataset.tab === 'settings') return;
      el('debt-admin-panel').hidden = true;
      document.querySelector('.history-report-card').hidden = true;
      adminSession = '';
    }));
    document.addEventListener('admin-access', afficherAdministration);
  }

  function appliquerEtatCaisse() {
    el('open-debt').hidden = !data.debtEnabled;
    clientsAutorises = data.approvedClients || [];
  }

  function afficherPanierDette() {
    const zone = el('credit-cart-items');
    zone.replaceChildren();
    if (!cart.length) zone.append(txt('p', 'Le panier est vide.', 'empty-state'));
    for (const article of cart) zone.append(txt('p', `${article.name} × ${article.quantity} — ${argent(article.price * article.quantity)}`));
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
    clientChoisi = null;
    afficherPanierDette();
    dessinerClientsCaisse();
    fenetreCaisse.showModal();
  }

  function dessinerClientsCaisse() {
    const zone = el('credit-clients');
    zone.replaceChildren();
    if (!clientsAutorises.length) {
      zone.append(txt('p', 'Aucun client autorisé. Contactez l’administrateur.', 'empty-state'));
      return;
    }
    for (const client of clientsAutorises) {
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
    const vente = { id: `V-${Date.now()}`, date: date.toLocaleString(document.documentElement.lang === 'ar' ? 'ar-DZ' : 'fr-FR'), timestamp: date.toISOString(), items: cart.map(article => ({ ...article })), total };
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
      fenetreCaisse.close();
      fillReceipt({ ...vente, received: 0, change: 0 });
      const zoneTicket = el('receipt-print-area');
      const client = clientsAutorises.find(personne => personne.id === clientChoisi);
      if (client) zoneTicket.append(txt('p', `Client : ${client.first_name} ${client.last_name} · ${client.phone}`, 'receipt-title'));
      zoneTicket.append(txt('p', 'Achat inscrit au carnet de dette.', 'receipt-title'));
      await window.boutique.print();
      notice('Dette enregistrée pour le client.');
    } catch (erreur) {
      notice(erreur.message || 'Impossible d’enregistrer la dette.');
      bouton.disabled = false;
    }
  }

  async function afficherAdministration() {
    panneauAdmin.hidden = false;
    await chargerAdministration();
  }

  async function chargerAdministration() {
    if (!adminSession) return;
    const resultat = await window.boutique.loadCreditData(adminSession);
    dessinerClientsAdmin(resultat.clients);
    dessinerDettes(resultat.debts);
    dessinerEvolution(resultat.debts);
    el('debt-enabled-toggle').checked = data.debtEnabled;
    el('debt-admin-panel').classList.toggle('is-enabled', data.debtEnabled);
  }

  function dessinerClientsAdmin(clients) {
    const zone = el('credit-client-list');
    zone.replaceChildren();
    if (!clients.length) zone.append(txt('p', 'Aucun client inscrit.', 'empty-state'));
    for (const client of clients) {
      const ligne = document.createElement('article');
      ligne.className = `credit-admin-client${client.active ? '' : ' inactive'}`;
      const informations = document.createElement('div');
      informations.className = 'credit-admin-client-info';
      informations.append(txt('strong', `${client.first_name} ${client.last_name}`), txt('small', client.phone), txt('small', `Solde dû : ${argent(client.total_owed)}`));
      const modifier = txt('button', 'Modifier');
      modifier.type = 'button';
      modifier.addEventListener('click', () => {
        const formulaire = el('edit-credit-client-form');
        formulaire.elements.id.value = client.id;
        formulaire.elements.firstName.value = client.first_name;
        formulaire.elements.lastName.value = client.last_name;
        formulaire.elements.phone.value = client.phone;
        fenetreAdmin.showModal();
      });
      const statut = txt('button', client.active ? 'Désactiver' : 'Réactiver');
      statut.type = 'button';
      statut.addEventListener('click', async () => {
        await window.boutique.toggleCreditClient(adminSession, client.id, !Boolean(client.active));
        await refreshData();
        appliquerEtatCaisse();
        await chargerAdministration();
      });
      ligne.append(informations, modifier, statut);
      zone.append(ligne);
    }
  }

  function dessinerDettes(dettes) {
    const zone = el('credit-debt-list');
    zone.replaceChildren();
    if (!dettes.length) zone.append(txt('p', 'Aucun achat à crédit.', 'empty-state'));
    for (const dette of dettes) {
      const carte = document.createElement('article');
      carte.className = 'credit-debt-record';
      carte.append(txt('strong', `${dette.first_name} ${dette.last_name} · ${argent(dette.amount)}`), txt('time', new Date(dette.timestamp).toLocaleString(document.documentElement.lang === 'ar' ? 'ar-DZ' : 'fr-FR')));
      for (const article of dette.items) carte.append(txt('p', `${article.name} × ${article.quantity} — ${argent(article.price * article.quantity)}`));
      zone.append(carte);
    }
  }

  function dessinerEvolution(dettes) {
    const zone = el('debt-evolution-chart');
    zone.replaceChildren();
    if (!dettes.length) {
      zone.append(txt('p', 'Aucune dette à représenter.', 'empty-state'));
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
      return { jour, cumul, x: 44 + index * (680 / Math.max(1, jours.size - 1)) };
    });
    const maximum = Math.max(1, ...points.map(point => point.cumul));
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 760 240');
    svg.setAttribute('role', 'img');
    svg.setAttribute('aria-label', 'Évolution cumulée des dettes');
    const polyline = document.createElementNS(svg.namespaceURI, 'polyline');
    polyline.setAttribute('points', points.map(point => `${point.x},${210 - point.cumul / maximum * 175}`).join(' '));
    polyline.setAttribute('fill', 'none');
    polyline.setAttribute('stroke', '#5145e5');
    polyline.setAttribute('stroke-width', '4');
    polyline.setAttribute('stroke-linecap', 'round');
    polyline.setAttribute('stroke-linejoin', 'round');
    svg.append(polyline);
    points.forEach(point => {
      const cercle = document.createElementNS(svg.namespaceURI, 'circle');
      cercle.setAttribute('cx', String(point.x));
      cercle.setAttribute('cy', String(210 - point.cumul / maximum * 175));
      cercle.setAttribute('r', '5');
      cercle.setAttribute('fill', '#10a77b');
      const titre = document.createElementNS(svg.namespaceURI, 'title');
      titre.textContent = `${point.jour} · ${argent(point.cumul)}`;
      cercle.append(titre);
      svg.append(cercle);
      const libelle = document.createElementNS(svg.namespaceURI, 'text');
      libelle.setAttribute('x', String(point.x));
      libelle.setAttribute('y', '232');
      libelle.setAttribute('text-anchor', 'middle');
      libelle.textContent = point.jour;
      svg.append(libelle);
    });
    zone.append(svg);
  }

  async function ajouterClient(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const client = { firstName: form.elements.firstName.value, lastName: form.elements.lastName.value, phone: form.elements.phone.value };
    await window.boutique.addCreditClient(adminSession, client);
    form.reset();
    await refreshData();
    appliquerEtatCaisse();
    await chargerAdministration();
  }

  async function modifierClient(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const client = { id: Number(form.elements.id.value), firstName: form.elements.firstName.value, lastName: form.elements.lastName.value, phone: form.elements.phone.value };
    await window.boutique.updateCreditClient(adminSession, client);
    fenetreAdmin.close();
    await refreshData();
    appliquerEtatCaisse();
    await chargerAdministration();
  }

  async function basculerDettes(event) {
    const actif = event.currentTarget.checked;
    try {
      await window.boutique.setDebtEnabled(adminSession, actif);
      await refreshData();
      appliquerEtatCaisse();
      panneauAdmin.classList.toggle('is-enabled', actif);
    } catch (erreur) {
      event.currentTarget.checked = !actif;
      notice(erreur.message || 'Impossible de modifier le carnet de dettes.');
    }
  }

  window.addEventListener('boutique-ready', () => {
    creerInterface();
    appliquerEtatCaisse();
  }, { once: true });
  if (window.boutiqueReady) {
    creerInterface();
    appliquerEtatCaisse();
  }
  window.addEventListener('credit-settings-updated', appliquerEtatCaisse);
})();
