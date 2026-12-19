const $ = id => document.getElementById(id);
const translations = {
  fr: {
    appName: 'Caisse Boutique', pointOfSale: 'Point de vente', cashier: 'Caisse', history: 'Historique', settings: 'Paramètres',
    workspace: 'ESPACE DE VENTE', todayTotal: 'Total encaissé aujourd’hui', catalogEyebrow: 'CATALOGUE', products: 'Produits',
    searchPlaceholder: 'Rechercher par nom ou code-barres…', checkoutEyebrow: 'COMMANDE', cart: 'Panier', totalDue: 'Total à payer',
    amountReceived: 'Montant reçu', amountPlaceholder: 'Saisir le montant', changeDue: 'Monnaie à rendre', completePrint: 'Valider et imprimer le ticket',
    emptyCart: 'Le panier est vide. Cliquez sur un article pour l’ajouter.', emptySales: 'Aucune vente enregistrée.',
    unknownBarcode: 'Aucun produit ne correspond à ce code.', incorrectPassword: 'Code PIN incorrect.', enterShopName: 'Saisissez un nom de boutique.',
    saved: 'Enregistré avec succès.', checkProduct: 'Vérifiez le code, le nom, le prix et le stock.', duplicateBarcode: 'Ce code-barres existe déjà.',
    imageTooLarge: 'Image trop volumineuse (maximum 2 Mo).', productSaved: 'Produit enregistré avec succès.', productUpdated: 'Produit modifié avec succès.',
    emptyCartError: 'Le panier est vide.', insufficient: 'Le montant reçu est inférieur au total.',
    checkoutFailure: 'Impossible d’enregistrer la vente. Vérifiez le stock.', recordsEyebrow: 'SUIVI', salesHistory: 'Historique des ventes',
    historyHelp: 'Consultez les ventes et réimprimez un ticket.', historySearchPlaceholder: 'Filtrer par ID, client ou montant...',
    allSales: 'Toutes les ventes', cashOnly: 'Comptant uniquement', debtOnly: 'Dettes uniquement',
    totalSales: 'Total ventes', totalRevenue: 'Chiffre d’affaires', cashTotal: 'Comptant', debtTotal: 'Dettes',
    reprint: 'Réimprimer', delete: 'Supprimer', edit: 'Modifier', cancel: 'Annuler', close: 'Fermer',
    confirmBtn: 'Confirmer', updateBtn: 'Mettre à jour', controlEyebrow: 'ESPACE GÉRANT', shopSettings: 'Paramètres de la boutique',
    settingsHelp: 'Gérez votre boutique, vos produits et vos résultats.', shopDetails: 'IDENTITÉ', shopName: 'Nom de la boutique',
    shopNamePlaceholder: 'Nom de la boutique...', saveName: 'Enregistrer', inventoryEyebrow: 'INVENTAIRE', inventory: 'Stock & produits',
    addProduct: '+ Ajouter un produit', barcode: 'Code-barres', productName: 'Nom du produit', price: 'Prix (DA)',
    stockQuantity: 'Quantité en stock', optionalImage: 'Image (facultative)', saveProduct: 'Enregistrer le produit',
    productLabel: 'Produit', actions: 'Actions', performanceEyebrow: 'PERFORMANCE', salesReport: 'Rapport des ventes & Crédits',
    week: 'Semaine', month: 'Mois', year: 'Année', day: 'Jour', printReport: 'Imprimer le rapport',
    periodRevenue: 'Chiffre d’affaires de la période', managerAccess: 'ACCÈS GÉRANT', secureAccess: 'Accès aux paramètres',
    pinPrompt: 'Entrez le code secret pour continuer.', pinCode: 'Code PIN', pinPlaceholder: '••••••••••', continue: 'Continuer',
    thankYou: 'Merci de votre visite !', receiptTotal: 'TOTAL À PAYER', receiptReceived: 'Montant Reçu :', receiptChange: 'Monnaie Rendue :',
    inStock: 'En stock', outOfStock: 'Rupture', remove: 'Retirer', saveStock: 'Enregistrer', stockSaved: 'Stock mis à jour.',
    noProducts: 'Aucun produit. Ajoutez-en dans les paramètres.', noMatches: 'Aucun produit trouvé.', stockInsufficient: 'Stock insuffisant.',
    printTitle: 'Rapport des ventes', period: 'Période', today: 'Aujourd’hui', date: 'Date', sale: 'Vente', quantity: 'Qté',
    emptyPeriod: 'Aucune vente pour cette période.', receiptId: 'Ticket N°',
    tabShop: 'Boutique', tabProducts: 'Produits & Stock', tabReport: 'Rapports & Analyse', tabHistory: 'Archives sécurisées', tabDebts: 'Carnet de dettes',
    shopIdentity: 'Identité de la boutique', securityPin: 'Code PIN de sécurité', pinChangeHelp: 'Modifiez le code PIN d’accès aux paramètres.',
    changePin: 'Modifier le code PIN', pinChangeInstructions: 'Saisissez l’ancien code puis le nouveau code secret.',
    oldPin: 'Ancien code PIN', newPin: 'Nouveau code PIN', stockOverview: 'Vue d’ensemble du stock',
    registeredProducts: 'Produits enregistrés', unitsInStock: 'Unités en stock', lowStock: 'Stock faible',
    manageProducts: 'Gestion des produits', manageProductsHelp: 'Ajoutez un article en scannant son code-barres, puis renseignez son nom, son prix et son stock.',
    addProductTitle: 'Ajouter un produit', editProductTitle: 'Modifier le produit', productFormHelp: 'Renseignez les informations du produit et son stock de départ.',
    scannerTitle: 'Lecteur de code-barres prêt', scannerHelp: 'Branchez la douchette puis cliquez dans le champ code-barres : le code sera saisi automatiquement.', scannerReady: 'PRÊT',
    barcodeHelp: 'Scannez le code dans ce champ ou saisissez-le.', nameFr: 'Nom du produit — Français', nameAr: 'اسم المنتج — العربية',
    nameRequiredHint: 'Saisissez au moins un nom, en français ou en arabe.', nameOptionalHint: 'Ce champ peut rester vide.',
    priceHelp: 'Prix de vente par unité.', stockHelp: 'Stock actuellement disponible en boutique.',
    productImage: 'Image du produit', imageHelp: 'Facultative — aide le caissier à reconnaître le produit.', chooseImage: 'Choisir une image',
    imageFormats: 'PNG, JPG ou WEBP — 2 Mo maximum', debtCorsi: 'Dette ("Corsi")', debtManagement: 'Gestion du crédit',
    debtManagementHelp: 'Autorisez les clients, inscrivez des remboursements et suivez les dettes.', creditEyebrow: 'SYSTÈME DE CRÉDIT',
    debtSwitchTitle: 'Autorisation des ventes à crédit ("Corsi")', debtSwitchHelp: 'Active ou désactive le bouton carnet de crédit sur l’écran du caissier.',
    statusActive: 'Actif', statusDisabled: 'Suspendu', addClientTitle: 'Ajouter un client autorisé',
    firstName: 'Prénom', lastName: 'Nom de famille', phone: 'Numéro de téléphone',
    firstNamePlaceholder: 'Prénom', lastNamePlaceholder: 'Nom de famille', phonePlaceholder: 'Numéro de téléphone',
    addClientBtn: 'Enregistrer le client', saveClientBtn: 'Enregistrer le client', clientAccountsTitle: 'Comptes clients & Règlements', debtChartTitle: 'Évolution cumulée des dettes',
    debtHistoryTitle: 'Historique des achats à crédit', collectPayment: 'Encaisser un versement client', paymentAmount: 'Montant du versement (DA)',
    paymentNote: 'Note ou observation (facultatif)', paymentNotePlaceholder: 'Ex: Versement partiel en espèces', savePayment: 'Enregistrer le versement',
    debtNotebook: 'CARNET CLIENT ("CORSI")', registerDebtPurchase: 'Enregistrer un achat à crédit', selectClient: '1. Sélectionner le client autorisé',
    filterClientPlaceholder: 'Filtrer par nom ou tél...', saleCart: '2. Panier de la vente', totalOnNotebook: 'Total inscrit au carnet',
    confirmDebt: 'Confirmer et enregistrer la dette', editClientInfo: 'Modifier les coordonnées du client', debtRemaining: 'Solde actuel dû :',
    recordRepaymentBtn: 'Encaisser versement', editClientBtn: 'Modifier', deleteClientBtn: 'Supprimer',
    toggleDeactivate: 'Suspendre', toggleActivate: 'Activer',
    cannotDeleteDebt: 'Ce client a encore de la dette non remboursée. Soldez d’abord sa dette avant de supprimer.',
    cannotDeleteTitle: 'Suppression impossible',
    confirmDeleteClient: 'Voulez-vous vraiment supprimer ce client définitivement ?', clientDeletedSuccess: 'Client supprimé définitivement.',
    paymentRecordedSuccess: 'Versement enregistré avec succès.',
    invalidRepayAmount: 'Montant de versement invalide.', repayError: 'Échec de l’enregistrement du versement.',
    emptyCartDebtNotice: 'Le panier est vide. Scannez ou sélectionnez un article pour ouvrir un carnet de dette.',
    noClientMatches: 'Aucun client ne correspond à la recherche.', noApprovedClients: 'Aucun client autorisé. Ajoutez-en dans les paramètres.',
    debtRecordedSuccess: 'Dette enregistrée avec succès au compte du client.', debtRecordFailure: 'Impossible d’enregistrer la dette.',
    noClientsRegistered: 'Aucun client inscrit.', noCreditPurchases: 'Aucun achat à crédit.', noDebtsToGraph: 'Aucune dette à représenter.',
    debtEvolutionLabel: 'Évolution cumulée des dettes', debtCumulative: 'Cumul :', fillAllClientFields: 'Veuillez renseigner tous les champs du client.',
    clientAddedSuccess: 'Client enregistré avec succès.', clientUpdatedSuccess: 'Coordonnées client mises à jour.',
    debtSystemEnabled: 'Système Corsi (Dettes) activé.', debtSystemDisabled: 'Système Corsi suspendu.',
    debtToggleError: 'Impossible de modifier le carnet de dettes.',
    noMatchingSales: 'Aucune vente ne correspond aux critères.', client: 'Client',
    deleteProduct: 'Supprimer le produit', confirmDeleteProduct: 'Voulez-vous vraiment retirer ce produit du catalogue ?',
    productDeleted: 'Produit supprimé du catalogue.', currentImage: 'Image actuelle',
    reportPeriodTotal: 'Total de la période', reportCashTotal: 'Encaissé (Comptant)', reportDebtTotal: 'À Crédit (Dettes)',
    legendCash: 'Comptant', legendDebt: 'Dette ("Corsi")', marketAnalysisTitle: 'Analyse intelligente de l’activité commerciale',
    secureArchives: 'Archives sécurisées', archivesHelp: 'Consultez l’ensemble des ventes, filtrez par dates et imprimez en toute sécurité.',
    fromDate: 'Du', toDate: 'Au', filterBtn: 'Filtrer', printHistory: 'Imprimer', filteredTotal: 'Total des ventes filtrées',
    printChartReportTitle: 'Imprimer le rapport graphique', choosePeriodToPrint: 'Choisissez la période du rapport à imprimer.',
    chartPeriodLabel: 'Période du graphique', confirmPrint: 'Imprimer',
    quickExact: 'Compte exact',
    closeDayBtn: 'Clôture de journée (Ticket Z)',
    zReportTitle: 'Rapport de Clôture Journalière (Ticket Z)',
    zReportSubtitle: 'Bilan complet de la journée de caisse',
    todayReceipts: 'Reçus émis aujourd’hui',
    todayRevenue: 'Chiffre d’affaires du jour',
    todayCash: 'Espèces en caisse',
    todayDebt: 'Ventes à crédit (Corsi)',
    todayRepayments: 'Remboursements reçus',
    todayDrawer: 'Solde total en caisse',
    topProductLabel: 'Article vedette (Top vente)',
    printZReport: 'Imprimer le Ticket Z',
    sendWhatsAppBtn: 'Envoyer sur WhatsApp',
    waNotConfigured: 'Veuillez renseigner le numéro WhatsApp dans les paramètres.',
    shopPhone: 'Numéro de téléphone de la boutique',
    shopPhonePlaceholder: 'Ex: 0550 12 34 56',
    shopAddress: 'Adresse de la boutique',
    shopAddressPlaceholder: 'Ex: Centre-ville, Alger',
    tabWhatsApp: 'WhatsApp',
    whatsappTitle: 'Intégration WhatsApp & Rapports',
    whatsappHelp: 'Recevez automatiquement le récapitulatif des ventes sur votre téléphone.',
    whatsappPhoneLabel: 'Numéro WhatsApp du destinataire',
    whatsappPhonePlaceholder: 'Ex: 0550123456 ou +213550123456',
    whatsappIntervalLabel: 'Fréquence d’envoi automatique',
    whatsappInterval4h: 'Toutes les 4 heures',
    whatsappInterval8h: 'Toutes les 8 heures',
    whatsappIntervalDaily: 'À la clôture uniquement',
    whatsappAutoEnable: 'Activer les envois automatiques WhatsApp',
    testWhatsAppBtn: 'Tester l’envoi WhatsApp maintenant',
    scanToOpenWA: 'Scanner avec votre téléphone pour ouvrir le bilan sur WhatsApp :',
    saveShopInfoBtn: 'Enregistrer les coordonnées',
    completeNoPrint: 'Valider et enregistrer la vente',
    clearCart: 'Vider le panier',
    confirmClearCart: 'Voulez-vous vider le panier en cours ?',
    posOptionsTitle: 'Options de caisse & Imprimante',
    posOptionsHelp: 'Configurez l’impression des tickets, le lecteur code-barres et la gestion du stock.',
    noPrinterLabel: 'Mode sans imprimante (vendre sans imprimer)',
    noPrinterSub: 'Enregistre la vente sans ouvrir la fenêtre d’impression.',
    allowZeroStockLabel: 'Autoriser la vente même si le stock atteint 0',
    allowZeroStockSub: 'Ne bloque jamais la caisse lors des scans répétés.',
    scanBeepLabel: 'Bip sonore au scan d’un produit',
    scanBeepSub: 'Émet un bip discret à chaque article scanné.',
    backupAndCatalogTitle: 'Sauvegarde & Produits de base',
    backupAndCatalogHelp: 'Exportez vos données sur clé USB pour ne rien perdre, ou ajoutez les articles de base manquants.',
    exportBackupBtn: 'Exporter une sauvegarde',
    importBackupBtn: 'Restaurer une sauvegarde',
    importStartersBtn: 'Ajouter produits de base manquants',
    saleSavedNoPrint: '✅ Vente enregistrée avec succès.',
    cancelSaleBtn: 'Annuler & remettre en stock',
    confirmCancelSale: 'Voulez-vous annuler cette vente et remettre les articles en stock ?',
    saleCancelledSuccess: 'Vente annulée et stock restauré.',
    ticketSingular: 'ticket',
    ticketPlural: 'tickets',
    allDays: 'Tous les jours',
    bonsNav: 'Bons',
    bonsEyebrow: 'APPROVISIONNEMENT & COMMANDES',
    bonsTitle: 'Les Bons',
    bonsHelp: 'Créez vos bons de commande ou de livraison avec détail des articles, suivi de statut et aperçu prêt à imprimer.',
    newBonTitle: 'Nouveau bon',
    bonVoucherNumber: 'N° de bon',
    bonVoucherPlaceholder: 'Auto (ex: B-001)',
    bonOrderNumber: 'N° de commande',
    bonOrderPlaceholder: 'Ex: CMD-45',
    bonAmount: 'Montant total (DA)',
    bonAmountPlaceholder: 'Calculé ou libre',
    bonDate: 'Date',
    bonItemsList: 'Articles du bon',
    bonItemsPlaceholder: 'Ex: 2x Coca-Cola 1L, 1x Sucre 5kg...',
    bonNotes: 'Notes / Conditions (facultatif)',
    bonNotesPlaceholder: 'Délai de livraison, mode de règlement, remarque…',
    saveBonBtn: 'Enregistrer le bon',
    bonsSearchPlaceholder: 'Rechercher n°, fournisseur, article…',
    emptyBons: 'Aucun bon enregistré pour ces critères.',
    bonSaved: 'Bon enregistré avec succès.',
    bonDeleted: 'Bon supprimé.',
    bonsFilterAll: 'Tous',
    bonTypeCommande: 'Commandes',
    bonTypeLivraison: 'Livraisons',
    bonTypeCommandeSingle: 'Bon de commande',
    bonTypeLivraisonSingle: 'Bon de livraison',
    bonsAllStatuses: 'Tous statuts',
    bonStatusLabel: 'Statut',
    bonStatusPending: 'En attente',
    bonStatusReceived: 'Reçu / Livré',
    bonStatusPaid: 'Payé / Réglé',
    bonsPendingLabel: 'En attente',
    bonsSettledLabel: 'Livrés / Payés',
    bonSupplierLabel: 'Fournisseur / Destinataire',
    bonSupplierPlaceholder: 'Ex: Grossiste El Baraka, Distribution Nord…',
    bonAddLineBtn: 'Ajouter une ligne',
    bonLineItemPlaceholder: 'Article / Désignation…',
    bonLineQtyPlaceholder: 'Qté',
    bonLinePricePlaceholder: 'P.U.',
    bonsModeEdit: 'Éditeur',
    bonsModePreview: 'Aperçu',
    bonPreviewLabel: 'Aperçu',
    bonDocTitleCommande: 'BON DE COMMANDE',
    bonDocTitleLivraison: 'BON DE LIVRAISON',
    bonColDesignation: 'Désignation',
    bonColQty: 'Qté',
    bonColUnitPrice: 'P.U.',
    bonColSubtotal: 'Total',
    bonSignSupplier: 'Visa Fournisseur',
    bonSignShop: 'Visa Boutique & Cachet',
    bonStatusUpdated: 'Statut du bon mis à jour.',
    tabAccounts: 'Compte',
    accountsTitle: 'Comptes & Profils',
    accountsHelp: 'Créez des profils caissiers, suivez le temps travaillé et l’historique des connexions/déconnexions.',
    createAccountTitle: 'Créer un nouveau profil',
    accountPassword: 'Code / Mot de passe',
    confirmPassword: 'Confirmer',
    createAccountBtn: 'Créer le compte',
    accountsListTitle: 'Profils enregistrés & Historique',
    accountCreated: 'Profil créé avec succès.',
    accountDeleted: 'Profil supprimé.',
    noAccountsYet: 'Aucun profil enregistré.',
    allCashiers: 'Tous les caissiers',
    ficheTechniqueTitle: 'FICHE TECHNIQUE JOURNALIÈRE',
    ficheTechniqueSubtitle: 'Rapport technique de caisse & équipe',
    cashierNameLabel: 'Nom du caissier',
    workedTimeLabel: 'Temps travaillé',
    debtsGrantedToday: 'Dettes accordées aujourd’hui',
    printFicheBtn: 'Imprimer au format A4',
    todayTicketsLabel: 'Tickets aujourd’hui',
    zAccountingSummaryTitle: 'Synthèse Comptable de Caisse',
    zColDesignation: 'Désignation',
    zColAmount: 'Montant',
    zSignCashier: 'Visa du Caissier',
    zSignManager: 'Visa du Gérant & Cachet',
    zColCashier: 'Caissier',
    zColTickets: 'Tickets',
    zColSales: 'Ventes',
    zColCredits: 'Crédits',
    zColDuration: 'Durée',
    zColTimeIn: 'Ouverture',
    zColTimeOut: 'Fermeture',
    zFooterCertified: 'Document comptable généré par Caisse Boutique — Clôture journalière officielle',
    workTimerLabel: 'Temps de travail',
    profileGateEyebrow: 'SESSION CAISSIER',
    selectProfileTitle: 'Choisissez votre profil',
    selectProfileHelp: 'Sélectionnez votre compte et entrez votre code pour démarrer le compteur de travail.',
    loginBtn: 'Se connecter',
    logoutBtn: 'Se déconnecter',
    activeProfileEyebrow: 'PROFIL ACTIF',
    changeOwnPinTitle: 'Modifier mon code / mot de passe',
    mergeJsonBtn: 'Importer / Fusionner JSON',
    syncEyebrow: 'SYNCHRONISATION JSON',
    mergeJsonTitle: 'Importer / Fusionner une base JSON',
    mergeJsonHelp: 'Chargez un fichier JSON ou collez son contenu : les produits, clients et ventes seront fusionnés sans supprimer vos données existantes.',
    mergeJsonConfirm: 'Fusionner les données',
    updateLabel: 'Mise à jour',
    adminProductSearchPlaceholder: 'Rechercher ou scanner un produit pour le modifier…',
    deleteConfirmShort: 'Suppr. ?',
    yes: 'Oui',
    no: 'Non',
    duplicateBtn: 'Dupliquer',
    onlineStatus: 'En ligne',
    offlineStatus: 'Hors ligne',
    loginHistoryTitle: 'Historique connexions / déconnexions',
    posHeroTotal: 'Montant total', posHeroReceived: 'Montant reçu', posHeroChange: 'Monnaie à rendre',
    posRemainingDue: 'Reste à payer', underpaidHint: 'Montant insuffisant',
    posLayoutToggle: 'Changer l’interface de la caisse',
    posLayoutBtnLabel: 'Changer',
    posLayoutMenuEyebrow: 'CAISSE & PANIER',
    posLayoutCycleBtn: 'Suivant',
    posLayoutSwitch: 'Interface',
    layout2Short: 'Défaut',
    layout1Short: 'Comptoir',
    layout3Short: 'Nocturne',
    layout4Short: 'Express',
    layout2Name: 'Classique (Par défaut)',
    layout2Desc: 'Catalogue à gauche et panier standard à droite.',
    layout1Name: 'Comptoir Panoramique',
    layout1Desc: 'Totaux XXL en haut et panier ergonomique à gauche.',
    layout3Name: 'Terminal Nocturne',
    layout3Desc: 'Espace sombre intégral haute lisibilité.',
    layout4Name: 'Express Liste',
    layout4Desc: 'Catalogue en lignes compactes et encaissement rapide.',
    posLayoutSwitched: 'Interface de caisse :',
    layout1Option: '1 — Comptoir Panoramique', layout2Option: '2 — Classique (Par défaut)', layout3Option: '3 — Terminal Nocturne', layout4Option: '4 — Express Liste',
    refundBtnShort: 'Remboursement',
    posLayoutTitle: 'Interfaces de caisse',
    posLayoutHelp: 'Choisissez la disposition d’écran préférée. Ce réglage est mémorisé et appliqué automatiquement à la connexion.',
    qtyMultiply: 'Saisir la quantité', qtyMultiplyConfirm: 'OK',
    duplicateBarcodeTitle: 'Code-barres déjà utilisé',
    duplicateBarcodeMessage: 'Ce code-barres correspond déjà à un produit existant. Voulez-vous ouvrir et modifier ce produit ?',
    openExistingProduct: 'Ouvrir le produit',
    refundNav: 'Remboursements', refundTitle: 'Remboursements & échanges',
    refundHelp: 'Recherchez une vente, scannez un article retourné ou remboursez une opération.',
    refundSearchPlaceholder: 'Rechercher par ticket, produit, client ou montant…',
    refundBarcodePlaceholder: 'Scanner le code-barres du produit retourné…',
    refundEmpty: 'Aucune vente à afficher.', refundScanHint: 'Scannez un code-barres pour retrouver les ventes correspondantes.',
    refundBtn: 'Rembourser tout le ticket', exchangeBtn: 'Échanger', refundReasonPlaceholder: 'Motif (facultatif)',
    refundConfirmTitle: 'Confirmer le remboursement',
    refundConfirmMessage: 'Confirmez-vous le remboursement des articles restants de ce ticket ? Les stocks et la caisse seront mis à jour.',
    exchangeConfirmMessage: 'Confirmez-vous l’échange de cette vente ?',
    returnItemBtn: 'Rembourser',
    returnItemConfirmMessage: 'Confirmez-vous le remboursement de cet article ? Le stock sera restauré et le montant sera déduit de la caisse.',
    refundSuccess: 'Remboursement enregistré et déduit de la caisse.', exchangeSuccess: 'Échange enregistré avec succès.',
    refundedBadge: 'Remboursé', partialRefundBadge: 'Remb. partiel', exchangeBadge: 'Échangé', refundAlready: 'Cette vente a déjà été intégralement remboursée.',
    returnedLabel: 'Rendu', soldLabel: 'Vendu', returnableLabel: 'Retournable',
    netTotalLabel: 'Net encaissé', refundedAmountLabel: 'Déduit (remboursé)',
    scanSummaryTitle: 'Traçabilité du produit scanné',
    zRefundsDeductedLabel: 'Retours / remboursements déduits',
    historyNav: 'Journal des ventes',
    historyRefundEyebrow: 'CAISSE & RETOURS',
    historyRefundTitle: 'Historique des ventes & Remboursements',
    historyRefundHelp: 'Consultez les ventes du caissier connecté, scannez un article retourné pour le rembourser et suivez votre solde net.',
    scopeMySales: 'Mes ventes',
    scopeAllSales: 'Toute la boutique',
    cashierNetBalanceLabel: 'Solde net en caisse',
    itemsSoldLabel: 'Articles vendus',
    refundsOnly: 'Avec remboursements',
    salesListTab: 'Ventes & retours',
    refundedListTab: 'Produits remboursés',
    noRefundedProducts: 'Aucun produit remboursé pour cette sélection.',
    zColRefunds: 'Remboursé',
    zRefundDetailsTitle: 'Journal des remboursements & retours du jour',
    zColTime: 'Heure',
    zColReturnedItems: 'Produit(s) rendu(s)',
    zColTicketRef: 'Ticket (vendu à)',
    bonsTotalCountLabel: 'Total bons',
    bonsMonthCountLabel: 'Ce mois-ci',
    bonsTotalAmountLabel: 'Montant cumulé',
    bonsFormSub: 'Saisie rapide commande ou livraison',
    editBonTitle: 'Modifier le bon',
    bonDefaultTitle: 'Bon sans numéro',
    bonByLabel: 'Par',
    dragReorderHint: 'Maintenir et glisser pour réorganiser',
    productOrderSaved: 'Ordre des produits enregistré.',
    creditsGrantedLabel: 'Crédits',
    creditsListTab: 'Crédits',
    noCreditSalesHistory: 'Aucune vente à crédit pour cette sélection.',
    creditNotCollectedLabel: 'Non encaissé (crédit)',
    creditProposalTitle: 'Aucun montant saisi — Passer cette vente en crédit ?',
    creditProposalHelp: 'Sélectionnez le client concerné ci-dessous pour inscrire ce panier sur son compte crédit.',
    zCreditDetailsTitle: 'Journal des crédits accordés du jour',
    zColClient: 'Client',
    zColItems: 'Articles',
    costPrice: "Prix d'achat (DA)",
    costPriceHelp: "Prix auquel vous achetez ce produit (pour calculer le bénéfice).",
    stockOptionalTag: '(facultatif)',
    stockOptionalHelp: 'Laissez vide si vous ne souhaitez pas suivre le stock.',
    marginUnitLabel: 'Marge',
    profitsListTab: 'Bénéfices',
    profitKpiRevenue: 'Ventes nettes',
    profitKpiCost: "Coût d'achat",
    profitKpiNet: 'Bénéfice net',
    profitKpiMargin: 'Marge moyenne',
    profitMissingCostHint: "article(s) n'ont pas encore de prix d'achat renseigné. Ajoutez-le dans Produits pour un bénéfice exact.",
    profitNoSales: 'Aucune vente pour calculer le bénéfice sur cette sélection.',
    profitByProductTitle: 'Bénéfice par produit',
    profitBySaleTitle: 'Bénéfice par ticket',
    profitColProduct: 'Produit',
    profitColQty: 'Qté',
    profitColCost: 'Coût',
    profitColSales: 'Ventes',
    profitColProfit: 'Bénéfice',
    profitColTicket: 'Ticket',
    quickAddEyebrow: 'PRODUIT INCONNU',
    quickAddTitle: 'Enregistrement rapide',
    quickAddHelp: "Ce code-barres n'est pas encore enregistré. Ajoutez-le rapidement sans quantité obligatoire.",
    quickAddNamePlaceholder: "Ex: Jus d'orange 1L...",
    quickAddSaveAndCart: 'Enregistrer et ajouter au panier',
    quickAddSaved: 'Produit enregistré et ajouté au panier.',
    dropToCartHint: 'Déposez ici pour ajouter au panier',
    addedByDrag: 'Ajouté au panier.',
    shopInfoCardTitle: 'Coordonnées du commerce',
    shopInfoCardSub: 'Ces informations apparaissent en haut de chaque ticket et bon imprimé.',
    mergeJsonBtn: 'Fusionner un catalogue JSON',
    updateLabel: 'Version',
    pinSecurityNote: 'Conseil : utilisez un code à 4 chiffres ou plus connu uniquement du gérant.',
    waStatusChecking: 'Vérification de la connexion WhatsApp...',
    waStatusCheckingDesc: 'Initialisation du service en cours, veuillez patienter.',
    waStatusConnected: 'WhatsApp connecté et prêt',
    waStatusConnectedDesc: 'Votre téléphone est lié : les rapports s’envoient directement sans nouveau scan.',
    waStatusQrReady: 'En attente du scan du code QR',
    waStatusQrReadyDesc: 'Scannez ce code avec WhatsApp > Appareils connectés > Associer un appareil.',
    waStatusConnecting: 'Connexion à WhatsApp en cours...',
    waStatusConnectingDesc: 'Démarrage de la session sécurisée, le code QR va apparaître.',
    waStatusError: 'Connexion WhatsApp indisponible',
    waReconnectBtn: 'Actualiser / Reconnecter',
    waDisconnectBtn: 'Déconnecter',
    waDisconnectConfirmTitle: 'Déconnecter WhatsApp',
    waDisconnectConfirmMsg: 'Voulez-vous vraiment dissocier cet appareil ? Un nouveau scan QR sera nécessaire.',
    waDisconnectedNotice: 'Appareil déconnecté. Un nouveau code QR va apparaître.',
    waReconnectingNotice: 'Reconnexion en cours...',
    waQrAutoRefresh: 'Actualisation automatique',
    waGuideTitle: 'Associer votre téléphone en 1 seule fois',
    waGuideStep1: 'Ouvrez WhatsApp sur le téléphone du gérant.',
    waGuideStep2: 'Allez dans Paramètres → Appareils connectés.',
    waGuideStep3: 'Appuyez sur Associer un appareil et scannez ce code QR.',
    waGuideStep4: "C'est prêt : les bilans seront envoyés directement sans nouveau scan.",
    waConfigTitle: 'Destinataire & Envoi automatique',
    waConfigSub: "Définissez le numéro qui recevra le rapport et la fréquence d'envoi.",
    waPhoneHint: 'Format local ou international (ex : 0550123456 ou +213550123456).',
    saveWaSettingsBtn: 'Enregistrer la configuration',
    waAutoSub: 'Transmet le bilan automatiquement tant que le serveur est actif.',
    waPreviewTitle: 'Aperçu du rapport du jour',
    waPreviewSub: 'Inclut ventes, caissiers, crédits, remboursements et bénéfices chiffrés.',
    waSendingLabel: 'Envoi en cours...',
    waSentSuccess: 'Bilan envoyé avec succès sur WhatsApp.',
    waFallbackOpened: 'WhatsApp n’est pas encore lié : lien WhatsApp ouvert avec le bilan.',
    waNotConnectedHint: 'Connectez d’abord WhatsApp en scannant le code QR ci-dessus.',
    waPreviewEmpty: 'Aperçu indisponible pour le moment.',
    noCostProductsKpi: "Sans prix d'achat",
    pfilterAll: 'Tous',
    pfilterNoCost: "Sans prix d'achat",
    pfilterLow: 'Stock faible',
    backToPosBtn: 'Retour',
    addExtraBarcodeTitle: 'Ajouter un autre code-barres',
    extraBarcodeRowPlaceholder: 'Scanner ou saisir un code-barres',
    removeExtraBarcodeTitle: 'Supprimer ce code-barres',
    invPriceHeader: 'Vente / Achat / Marge',
    addCostQuickBtn: "+ Prix d'achat",
    costLabelShort: 'Achat',
    costMissingTag: 'Non chiffré',
    profitTrackedHint: "article(s) sans prix d'achat sont exclus du calcul pour ne pas fausser votre bénéfice.",
    fixMissingCostsBtn: "Compléter les prix d'achat",
    profitUncostedSub: 'Exclus du calcul',
    extraBarcodesLabel: 'Codes-barres supplémentaires',
    extraBarcodesHelp: "Scannez ou saisissez d'autres codes-barres pour ce même produit (ex : différents lots ou emballages).",
    extraBarcodePlaceholder: 'Scanner ou saisir un code puis +',
    addAliasBtn: 'Ajouter',
    aliasAlreadyAdded: 'Ce code-barres est déjà dans la liste.',
    aliasUsedByOther: 'Ce code-barres est déjà utilisé par :',
    aliasCountBadge: 'codes',
    salesReportSub: "Suivez votre chiffre d'affaires, vos encaissements, les crédits, les remboursements et le bénéfice réel.",
    reportRefundsTotal: 'Remboursements',
    reportProfitTotal: 'Bénéfice net (chiffré)',
    profitExcludedShort: 'non chiffré(s)',
    auditCashierFilterLabel: 'Caissier',
    allCashiersOption: 'Tous',
    auditTypeFilterLabel: 'Type',
    auditTypeAll: 'Tous',
    auditTypeCash: 'Comptant',
    auditTypeDebt: 'Crédit',
    auditTypeRefund: 'Avec retour',
    exportCsvBtn: 'CSV',
    csvExportedNotice: 'Export CSV téléchargé.',
    creditKpiActive: 'Clients autorisés actifs',
    creditKpiTotal: 'Total des dettes dues',
    creditKpiIndebted: 'Clients avec solde dû',
    creditLimitPlaceholder: 'Plafond max DA (optionnel)',
    creditLimitLabel: 'Plafond de crédit max (DA, optionnel)',
    creditLimitShort: 'Plafond',
    creditLimitExceeded: 'Plafond dépassé pour ce panier',
    creditWaReminderBtn: 'Rappel WhatsApp',
    createAccountSub: "Chaque caissier dispose de son propre code PIN et d'un suivi de caisse séparé.",
    resetPinBtn: 'Code PIN',
    resetPinPrompt: 'Nouveau code PIN (4 chiffres min.) :',
    resetPinSuccess: 'Code PIN réinitialisé avec succès.',
    newProductEyebrow: 'NOUVEAU CATALOGUE'
  },
  ar: {
    appName: 'صندوق المتجر', pointOfSale: 'نقطة البيع', cashier: 'الصندوق', history: 'سجل المبيعات', settings: 'الإعدادات',
    workspace: 'مساحة البيع', todayTotal: 'إجمالي مقبوضات اليوم', catalogEyebrow: 'الكتالوج', products: 'المنتجات',
    searchPlaceholder: 'ابحث باسم المنتج أو الرمز الشريطي…', checkoutEyebrow: 'الطلب الحالي', cart: 'سلة المشتريات', totalDue: 'المجموع المطلوب',
    amountReceived: 'المبلغ المستلم', amountPlaceholder: 'أدخل المبلغ المستلم', changeDue: 'الباقي للزبون', completePrint: 'تأكيد وطباعة الفاتورة',
    emptyCart: 'السلة فارغة. انقر على منتج لإضافته.', emptySales: 'لا توجد مبيعات مسجلة.',
    unknownBarcode: 'لا يوجد منتج مطابق لهذا الرمز.', incorrectPassword: 'الرمز السري غير صحيح.', enterShopName: 'يرجى إدخال اسم المتجر.',
    saved: 'تم الحفظ بنجاح.', checkProduct: 'يرجى التحقق من الرمز، الاسم، السعر والكمية.', duplicateBarcode: 'هذا الرمز الشريطي موجود مسبقاً.',
    imageTooLarge: 'حجم الصورة كبير جداً (الحد الأقصى 2 ميغابايت).', productSaved: 'تم حفظ المنتج بنجاح.', productUpdated: 'تم تعديل بيانات المنتج بنجاح.',
    emptyCartError: 'السلة فارغة.', insufficient: 'المبلغ المستلم أقل من المبلغ الإجمالي.',
    checkoutFailure: 'تعذر تسجيل عملية البيع. تحقق من توفر المخزون.', recordsEyebrow: 'المتابعة', salesHistory: 'سجل المبيعات',
    historyHelp: 'راجع المبيعات السابقة وأعد طباعة الفواتير.', historySearchPlaceholder: 'بحث برقم الفاتورة، العميل أو المبلغ...',
    allSales: 'جميع المبيعات', cashOnly: 'نقداً فقط', debtOnly: 'ديون (كريدي) فقط',
    totalSales: 'عدد العمليات', totalRevenue: 'إجمالي المداخيل', cashTotal: 'المقبوض نقداً', debtTotal: 'إجمالي الكريدي',
    reprint: 'إعادة الطباعة', delete: 'حذف', edit: 'تعديل', cancel: 'إلغاء', close: 'إغلاق',
    confirmBtn: 'تأكيد', updateBtn: 'تحديث', controlEyebrow: 'مساحة المدير', shopSettings: 'إعدادات المتجر',
    settingsHelp: 'إدارة المتجر، المخزون، والنتائج المالية.', shopDetails: 'بيانات المتجر', shopName: 'اسم المتجر',
    shopNamePlaceholder: 'اسم المتجر...', saveName: 'حفظ', inventoryEyebrow: 'المخزون', inventory: 'المخزون والمنتجات',
    addProduct: '+ إضافة منتج', barcode: 'الرمز الشريطي', productName: 'اسم المنتج', price: 'السعر (دج)',
    stockQuantity: 'الكمية في المخزون', optionalImage: 'صورة (اختيارية)', saveProduct: 'حفظ المنتج',
    productLabel: 'المنتج', actions: 'الإجراءات', performanceEyebrow: 'التقارير المالية', salesReport: 'تقرير المبيعات والكريدي',
    week: 'أسبوع', month: 'شهر', year: 'سنة', day: 'يوم', printReport: 'طباعة التقرير',
    periodRevenue: 'مداخيل هذه الفترة', managerAccess: 'دخول المدير', secureAccess: 'الدخول إلى الإعدادات',
    pinPrompt: 'أدخل الرمز السري للمتابعة.', pinCode: 'رمز PIN', pinPlaceholder: '••••••••••', continue: 'متابعة',
    thankYou: 'شكراً لزيارتكم ونسعد بخدمتكم دائماً!', receiptTotal: 'المجموع الإجمالي', receiptReceived: 'المبلغ المستلم :', receiptChange: 'الباقي المسترجع :',
    inStock: 'متوفر', outOfStock: 'نفد المخزون', remove: 'إزالة', saveStock: 'حفظ', stockSaved: 'تم تحديث المخزون بنجاح.',
    noProducts: 'لا توجد منتجات مسجلة. أضف منتجات من الإعدادات.', noMatches: 'لم يتم العثور على أي منتج مطابق.', stockInsufficient: 'الكمية في المخزون غير كافية.',
    printTitle: 'تقرير المبيعات', period: 'الفترة', today: 'اليوم', date: 'التاريخ', sale: 'عملية بيع', quantity: 'الكمية',
    emptyPeriod: 'لا توجد مبيعات مسجلة خلال هذه الفترة.', receiptId: 'فاتورة رقم',
    tabShop: 'المتجر', tabProducts: 'المنتجات والمخزون', tabReport: 'التقارير والتحليل', tabHistory: 'الأرشيف الآمن', tabDebts: 'دفتر الديون (الكريدي)',
    shopIdentity: 'هوية المتجر وبياناته', securityPin: 'الرمز السري للأمان', pinChangeHelp: 'تعديل رمز PIN المخصص لحماية الإعدادات.',
    changePin: 'تغيير الرمز السري', pinChangeInstructions: 'أدخل الرمز القديم ثم الرمز السري الجديد.',
    oldPin: 'الرمز السري القديم', newPin: 'الرمز السري الجديد', stockOverview: 'ملخص حالة المخزون',
    registeredProducts: 'المنتجات المسجلة', unitsInStock: 'إجمالي القطع المتوفرة', lowStock: 'منتجات قاربت على النفاد',
    manageProducts: 'إدارة المنتجات والأسعار', manageProductsHelp: 'أضف المنتجات بمسح الرمز الشريطي، وحدد الاسم وسعر البيع والكمية.',
    addProductTitle: 'إضافة منتج جديد', editProductTitle: 'تعديل بيانات المنتج', productFormHelp: 'أدخل معلومات المنتج وسعر البيع والكمية المتوفرة في المحل.',
    scannerTitle: 'قارئ الباركود جاهز', scannerHelp: 'صِل قارئ الباركود ثم ضع المؤشر في الحقل ليتم المسح تلقائياً.', scannerReady: 'جاهز',
    barcodeHelp: 'امسح الرمز الشريطي أو اكتبه يدوياً.', nameFr: 'اسم المنتج — بالفرنسية', nameAr: 'اسم المنتج — بالعربية',
    nameRequiredHint: 'أدخل اسماً واحداً على الأقل بالعربية أو الفرنسية.', nameOptionalHint: 'هذا الحقل اختياري.',
    priceHelp: 'سعر بيع القطعة الواحدة للزبون.', stockHelp: 'الكمية المتوفرة حالياً في المحل.',
    productImage: 'صورة المنتج', imageHelp: 'اختيارية — تساعد أمين الصندوق على التعرف السريع على السلعة.', chooseImage: 'اختيار صورة',
    imageFormats: 'PNG أو JPG أو WEBP — الحد الأقصى 2 ميغابايت', debtCorsi: 'الكريدي (دفتر الديون)', debtManagement: 'إدارة دفتر الديون (الكريدي)',
    debtManagementHelp: 'إدارة الزبائن المعتمدين، تسجيل دفعات السداد ومتابعة الديون.', creditEyebrow: 'نظام الديون',
    debtSwitchTitle: 'تفعيل البيع بالكريدي في الصندوق', debtSwitchHelp: 'إظهار أو إخفاء زر الكريدي على شاشة الصندوق.',
    statusActive: 'مفعل', statusDisabled: 'معلق', addClientTitle: 'إضافة زبون معتمد للكريدي',
    firstName: 'الاسم', lastName: 'اللقب', phone: 'رقم الهاتف',
    firstNamePlaceholder: 'الاسم...', lastNamePlaceholder: 'اللقب...', phonePlaceholder: 'رقم الهاتف...',
    addClientBtn: 'حفظ العميل', saveClientBtn: 'حفظ العميل', clientAccountsTitle: 'حسابات الزبائن وسداد الديون', debtChartTitle: 'تطور إجمالي الديون عبر الوقت',
    debtHistoryTitle: 'سجل عمليات الشراء بالكريدي', collectPayment: 'تسجيل دفعة سداد دين', paymentAmount: 'مبلغ الدفعة (دج)',
    paymentNote: 'ملاحظة أو بيان (اختياري)', paymentNotePlaceholder: 'مثال: دفعة نقدية جزئية', savePayment: 'تأكيد تسجيل الدفعة',
    debtNotebook: 'دفتر الكريدي للزبائن', registerDebtPurchase: 'تسجيل عملية شراء بالكريدي', selectClient: '1. اختر الزبون المعتمد',
    filterClientPlaceholder: 'ابحث بالاسم أو رقم الهاتف...', saleCart: '2. تفاصيل المشتريات', totalOnNotebook: 'المبلغ المقيد في الدفتر :',
    confirmDebt: 'تأكيد وتقييد الدين في الدفتر', editClientInfo: 'تعديل بيانات العميل', debtRemaining: 'المبلغ المستحق (الكريدي) :',
    recordRepaymentBtn: 'تسجيل دفعة', editClientBtn: 'تعديل', deleteClientBtn: 'حذف',
    toggleDeactivate: 'معلق', toggleActivate: 'مفعل',
    cannotDeleteDebt: 'لا يمكن حذف العميل لأن بذمته ديوناً غير مسددة. يجب تصفية حسابه أولاً.',
    cannotDeleteTitle: 'تعذر الحذف',
    confirmDeleteClient: 'هل أنت متأكد من حذف هذا العميل نهائياً من النظام ؟', clientDeletedSuccess: 'تم حذف العميل نهائياً.',
    paymentRecordedSuccess: 'تم تسجيل دفعة السداد بنجاح.',
    invalidRepayAmount: 'يرجى إدخال مبلغ سداد صحيح.', repayError: 'فشل تسجيل الدفعة.',
    emptyCartDebtNotice: 'السلة فارغة. يرجى مسح أو اختيار منتج لفتح دفتر الكريدي.',
    noClientMatches: 'لا يوجد أي زبون مطابق لعملية البحث.', noApprovedClients: 'لا يوجد زبائن مسجلون. يمكنك إضافة زبائن في الإعدادات.',
    debtRecordedSuccess: 'تم تقييد الكريدي بنجاح في حساب الزبون.', debtRecordFailure: 'تعذر تقييد الدين في الحساب.',
    noClientsRegistered: 'لا يوجد أي زبون مسجل حالياً.', noCreditPurchases: 'لا توجد مشتريات بالكريدي.', noDebtsToGraph: 'لا توجد ديون لعرضها بيانيا.',
    debtEvolutionLabel: 'تطور الديون الإجمالي', debtCumulative: 'المجموع التراكمي :', fillAllClientFields: 'يرجى ملء جميع الحقول (الاسم، اللقب، الهاتف).',
    clientAddedSuccess: 'تم حفظ العميل بنجاح.', clientUpdatedSuccess: 'تم تحديث بيانات العميل بنجاح.',
    debtSystemEnabled: 'تم تفعيل نظام الكريدي (الديون).', debtSystemDisabled: 'تم تعليق نظام الكريدي.',
    debtToggleError: 'تعذر تعديل حالة دفتر الديون.',
    noMatchingSales: 'لا توجد مبيعات مطابقة لمعايير البحث.', client: 'الزبون',
    deleteProduct: 'حذف المنتج', confirmDeleteProduct: 'هل تريد حقاً إزالة هذا المنتج من الكتالوج ؟',
    productDeleted: 'تم حذف المنتج من الكتالوج بنجاح.', currentImage: 'الصورة الحالية',
    reportPeriodTotal: 'إجمالي الفترة', reportCashTotal: 'المقبوض نقداً', reportDebtTotal: 'المقيد بالكريدي',
    legendCash: 'نقداً', legendDebt: 'كريدي (ديون)', marketAnalysisTitle: 'التحليل الذكي للنشاط التجاري والمبيعات',
    secureArchives: 'أرشيف المبيعات الآمن', archivesHelp: 'مراجعة المبيعات، البحث بين تاريخين وطباعة التقارير بأمان.',
    fromDate: 'من تاريخ', toDate: 'إلى تاريخ', filterBtn: 'تصفية', printHistory: 'طباعة الأرشيف', filteredTotal: 'مجموع المبيعات المحددة',
    printChartReportTitle: 'طباعة التقرير البياني', choosePeriodToPrint: 'اختر الفترة الزمنية للتقرير المطلوب طباعته.',
    chartPeriodLabel: 'فترة التقرير', confirmPrint: 'طباعة',
    quickExact: 'المبلغ المضبوط',
    closeDayBtn: 'إغلاق الصندوق (تقرير Z)',
    zReportTitle: 'تقرير إغلاق الصندوق اليومي (Ticket Z)',
    zReportSubtitle: 'الحصيلة الشاملة لمبيعات اليوم',
    todayReceipts: 'عدد الفواتير الصادرة اليوم',
    todayRevenue: 'إجمالي مداخيل اليوم',
    todayCash: 'المقبوض نقداً في الصندوق',
    todayDebt: 'المبيعات بالكريدي (دفتر الديون)',
    todayRepayments: 'دفعات سداد الديون المستلمة',
    todayDrawer: 'إجمالي النقد المتوفر في الصندوق',
    topProductLabel: 'السلعة الأكثر مبيعاً اليوم',
    printZReport: 'طباعة تقرير الإغلاق (Z)',
    sendWhatsAppBtn: 'إرسال الحصيلة عبر واتساب',
    waNotConfigured: 'يرجى إدخال رقم واتساب في الإعدادات أولاً.',
    shopPhone: 'رقم هاتف المتجر',
    shopPhonePlaceholder: 'مثال: 0550 12 34 56',
    shopAddress: 'عنوان المتجر',
    shopAddressPlaceholder: 'مثال: وسط المدينة، الجزائر',
    tabWhatsApp: 'واتساب',
    whatsappTitle: 'ربط واتساب والتقارير التلقائية',
    whatsappHelp: 'استلم تقرير المبيعات وحصيلة الصندوق تلقائياً على هاتفك دون تعقيد.',
    whatsappPhoneLabel: 'رقم واتساب المستلم',
    whatsappPhonePlaceholder: 'مثال: 0550123456 أو +213550123456',
    whatsappIntervalLabel: 'وتيرة الإرسال التلقائي',
    whatsappInterval4h: 'كل 4 ساعات',
    whatsappInterval8h: 'كل 8 ساعات',
    whatsappIntervalDaily: 'عند إغلاق اليوم فقط',
    whatsappAutoEnable: 'تفعيل إرسال التقارير التلقائي عبر واتساب',
    testWhatsAppBtn: 'إرسال تقرير تجريبي الآن عبر واتساب',
    scanToOpenWA: 'امسح الرمز بهاتفك لفتح تقرير اليوم مباشرة على واتساب :',
    saveShopInfoBtn: 'حفظ بيانات المتجر وواتساب',
    completeNoPrint: 'تأكيد وحفظ البيع',
    clearCart: 'إفراغ السلة',
    confirmClearCart: 'هل تريد إفراغ السلة الحالية ؟',
    posOptionsTitle: 'خيارات الصندوق والطابعة',
    posOptionsHelp: 'تحكم في طباعة الفواتير، قارئ الباركود، وحالة المخزون.',
    noPrinterLabel: 'البيع بدون طابعة (حفظ الفواتير بدون طباعة)',
    noPrinterSub: 'يسجل عملية البيع مباشرة دون فتح نافذة الطباعة.',
    allowZeroStockLabel: 'السماح بالبيع حتى لو وصل المخزون إلى 0',
    allowZeroStockSub: 'لا يوقف الصندوق أبداً مهما تكرر مسح المنتج.',
    scanBeepLabel: 'صوت تنبيه عند مسح الباركود',
    scanBeepSub: 'يصدر صوتاً خفيفاً لتأكيد قراءة السلعة.',
    backupAndCatalogTitle: 'النسخ الاحتياطي والمنتجات الأساسية',
    backupAndCatalogHelp: 'احفظ نسخة من بياناتك على فلاش USB أو أضف المنتجات الأساسية الناقصة.',
    exportBackupBtn: 'تصدير نسخة احتياطية',
    importBackupBtn: 'استعادة نسخة احتياطية',
    importStartersBtn: 'إضافة المنتجات الأساسية الناقصة',
    saleSavedNoPrint: '✅ تم تسجيل عملية البيع بنجاح.',
    cancelSaleBtn: 'إلغاء البيع وإرجاع المخزون',
    confirmCancelSale: 'هل تريد إلغاء هذه الفاتورة وإرجاع السلع إلى المخزون ؟',
    saleCancelledSuccess: 'تم إلغاء الفاتورة وإرجاع المخزون.',
    ticketSingular: 'فاتورة',
    ticketPlural: 'فواتير',
    allDays: 'كل الأيام',
    bonsNav: 'الوصولات',
    bonsEyebrow: 'التموين والطلبات',
    bonsTitle: 'سجل الوصولات',
    bonsHelp: 'أنشئ وصولات الطلب أو التسليم بتفاصيل السلع، متابعة الحالة ومعاينة جاهزة للطباعة.',
    newBonTitle: 'وصل جديد',
    bonVoucherNumber: 'رقم الوصل',
    bonVoucherPlaceholder: 'تلقائي (مثال: B-001)',
    bonOrderNumber: 'رقم الطلب',
    bonOrderPlaceholder: 'مثال: CMD-45',
    bonAmount: 'المبلغ الإجمالي (دج)',
    bonAmountPlaceholder: 'محسوب تلقائياً أو حر',
    bonDate: 'التاريخ',
    bonItemsList: 'بنود / سلع الوصل',
    bonItemsPlaceholder: 'مثال: 2x كوكا كولا 1ل، 1x سكر 5كغ...',
    bonNotes: 'ملاحظات / شروط (اختياري)',
    bonNotesPlaceholder: 'أجل التسليم، طريقة الدفع، ملاحظة…',
    saveBonBtn: 'حفظ الوصل',
    bonsSearchPlaceholder: 'ابحث بالرقم، المورد أو السلعة…',
    emptyBons: 'لا توجد وصولات مطابقة حالياً.',
    bonSaved: 'تم حفظ الوصل بنجاح.',
    bonDeleted: 'تم حذف الوصل.',
    bonsFilterAll: 'الكل',
    bonTypeCommande: 'الطلبات',
    bonTypeLivraison: 'التسليم',
    bonTypeCommandeSingle: 'وصل طلب',
    bonTypeLivraisonSingle: 'وصل تسليم',
    bonsAllStatuses: 'كل الحالات',
    bonStatusLabel: 'الحالة',
    bonStatusPending: 'قيد الانتظار',
    bonStatusReceived: 'تم الاستلام',
    bonStatusPaid: 'مدفوع / مسوّى',
    bonsPendingLabel: 'قيد الانتظار',
    bonsSettledLabel: 'مستلم / مدفوع',
    bonSupplierLabel: 'المورد / المستفيد',
    bonSupplierPlaceholder: 'مثال: تاجر الجملة البركة…',
    bonAddLineBtn: 'إضافة سطر',
    bonLineItemPlaceholder: 'اسم السلعة / البيان…',
    bonLineQtyPlaceholder: 'الكمية',
    bonLinePricePlaceholder: 'سعر الوحدة',
    bonsModeEdit: 'المحرر',
    bonsModePreview: 'معاينة',
    bonPreviewLabel: 'معاينة',
    bonDocTitleCommande: 'وصـل طـلـب (BON DE COMMANDE)',
    bonDocTitleLivraison: 'وصـل تـسـلـيـم (BON DE LIVRAISON)',
    bonColDesignation: 'البيان / السلعة',
    bonColQty: 'الكمية',
    bonColUnitPrice: 'س. الوحدة',
    bonColSubtotal: 'المجموع',
    bonSignSupplier: 'توقيع المورد',
    bonSignShop: 'توقيع المتجر والختم',
    bonStatusUpdated: 'تم تحديث حالة الوصل.',
    tabAccounts: 'الحسابات',
    accountsTitle: 'الحسابات والملفات الشخصية',
    accountsHelp: 'أنشئ حسابات لأمناء الصندوق وتابع ساعات العمل وسجل الدخول والخروج.',
    createAccountTitle: 'إنشاء حساب جديد',
    accountPassword: 'الرمز السري / كلمة المرور',
    confirmPassword: 'تأكيد الرمز',
    createAccountBtn: 'إنشاء الحساب',
    accountsListTitle: 'الحسابات المسجلة وسجل الدخول',
    accountCreated: 'تم إنشاء الحساب بنجاح.',
    accountDeleted: 'تم حذف الحساب.',
    noAccountsYet: 'لا توجد حسابات مسجلة حالياً.',
    allCashiers: 'جميع أمناء الصندوق',
    ficheTechniqueTitle: 'البطاقة التقنية اليومية (Fiche Technique)',
    ficheTechniqueSubtitle: 'التقرير التقني للصندوق والفريق',
    cashierNameLabel: 'اسم أمين الصندوق',
    workedTimeLabel: 'ساعات العمل',
    debtsGrantedToday: 'الديون الممنوحة اليوم',
    printFicheBtn: 'طباعة التقرير بصيغة A4',
    todayTicketsLabel: 'فواتير اليوم',
    zAccountingSummaryTitle: 'الملخص المحاسبي للصندوق',
    zColDesignation: 'البيان',
    zColAmount: 'المبلغ',
    zSignCashier: 'توقيع أمين الصندوق',
    zSignManager: 'توقيع المدير والختم',
    zColCashier: 'أمين الصندوق',
    zColTickets: 'الفواتير',
    zColSales: 'المبيعات',
    zColCredits: 'الديون',
    zColDuration: 'المدة',
    zColTimeIn: 'الدخول',
    zColTimeOut: 'الخروج',
    zFooterCertified: 'وثيقة محاسبية صادرة عن نظام صندوق المتجر — تقرير الإغلاق اليومي الرسمي',
    workTimerLabel: 'عداد وقت العمل',
    profileGateEyebrow: 'جلسة أمين الصندوق',
    selectProfileTitle: 'اختر حسابك',
    selectProfileHelp: 'اختر ملفك الشخصي وأدخل الرمز السري لبدء عداد العمل.',
    loginBtn: 'تسجيل الدخول',
    logoutBtn: 'تسجيل الخروج',
    activeProfileEyebrow: 'الحساب النشط',
    changeOwnPinTitle: 'تغيير الرمز السري الخاص بي',
    mergeJsonBtn: 'استيراد / دمج قاعدة JSON',
    syncEyebrow: 'مزامنة JSON',
    mergeJsonTitle: 'استيراد / دمج قاعدة بيانات JSON',
    mergeJsonHelp: 'اختر ملف JSON أو الصق محتواه: سيتم دمج المنتجات والزبائن والمبيعات بأمان دون مسح بياناتك الحالية.',
    mergeJsonConfirm: 'دمج البيانات',
    updateLabel: 'تحديث البرنامج',
    adminProductSearchPlaceholder: 'ابحث أو امسح باركود المنتج لتعديله…',
    deleteConfirmShort: 'حذف؟',
    yes: 'نعم',
    no: 'لا',
    duplicateBtn: 'نسخ',
    onlineStatus: 'متصل',
    offlineStatus: 'غير متصل',
    loginHistoryTitle: 'سجل أوقات الدخول والخروج',
    posHeroTotal: 'المبلغ الإجمالي', posHeroReceived: 'المبلغ المستلم', posHeroChange: 'الباقي للزبون',
    posRemainingDue: 'المبلغ المتبقي', underpaidHint: 'المبلغ غير كافٍ',
    posLayoutToggle: 'تغيير واجهة الصندوق',
    posLayoutBtnLabel: 'تغيير',
    posLayoutMenuEyebrow: 'الصندوق والسلة',
    posLayoutCycleBtn: 'التالي',
    posLayoutSwitch: 'الواجهة',
    layout2Short: 'افتراضي',
    layout1Short: 'بانورامي',
    layout3Short: 'ليلي',
    layout4Short: 'سريع',
    layout2Name: 'الواجهة الكلاسيكية (افتراضي)',
    layout2Desc: 'المنتجات على اليسار والسلة القياسية على اليمين.',
    layout1Name: 'المنضدة البانورامية',
    layout1Desc: 'شريط مبالغ عريض بالأعلى وسلة مريحة باليسار.',
    layout3Name: 'الوضع الليلي الاحترافي',
    layout3Desc: 'واجهة داكنة متكاملة ومريحة للعين.',
    layout4Name: 'البيع السريع (قائمة)',
    layout4Desc: 'قائمة منتجات مضغوطة وتحصيل فوري.',
    posLayoutSwitched: 'واجهة الصندوق :',
    layout1Option: '1 — بانورامي', layout2Option: '2 — قياسي (افتراضي)', layout3Option: '3 — ليلي احترافي', layout4Option: '4 — بيع سريع',
    refundBtnShort: 'استرجاع',
    posLayoutTitle: 'واجهات شاشة الصندوق',
    posLayoutHelp: 'اختر التخطيط المفضل للشاشة. يتم حفظ هذا الإعداد وتطبيقه تلقائياً عند تسجيل الدخول.',
    qtyMultiply: 'أدخل الكمية', qtyMultiplyConfirm: 'موافق',
    duplicateBarcodeTitle: 'الرمز الشريطي مستخدم مسبقاً',
    duplicateBarcodeMessage: 'هذا الرمز الشريطي ينتمي بالفعل إلى منتج موجود. هل تريد فتح وتعديل هذا المنتج ؟',
    openExistingProduct: 'فتح المنتج',
    refundNav: 'الاسترجاع', refundTitle: 'الاسترجاع والتبديل',
    refundHelp: 'ابحث عن عملية بيع، امسح رمز منتج مُرتجع، أو قم باسترداد مبلغ عملية.',
    refundSearchPlaceholder: 'ابحث برقم الفاتورة، المنتج، العميل أو المبلغ…',
    refundBarcodePlaceholder: 'امسح الرمز الشريطي للمنتج المُرتجع…',
    refundEmpty: 'لا توجد عمليات بيع للعرض.', refundScanHint: 'امسح رمز شريطي للعثور على المبيعات المتعلقة به.',
    refundBtn: 'استرداد كامل الفاتورة', exchangeBtn: 'تبديل', refundReasonPlaceholder: 'السبب (اختياري)',
    refundConfirmTitle: 'تأكيد الاسترجاع',
    refundConfirmMessage: 'هل تؤكد استرداد المنتجات المتبقية في هذه الفاتورة ؟ سيتم تحديث المخزون وإجمالي الصندوق.',
    exchangeConfirmMessage: 'هل تؤكد تبديل هذه العملية ؟',
    returnItemBtn: 'استرجاع',
    returnItemConfirmMessage: 'هل تؤكد استرجاع هذا المنتج ؟ سيتم إرجاعه للمخزون وخصم المبلغ من الصندوق.',
    refundSuccess: 'تم تسجيل الاسترجاع وخصمه من الصندوق بنجاح.', exchangeSuccess: 'تم تسجيل التبديل بنجاح.',
    refundedBadge: 'مُسترجع', partialRefundBadge: 'استرجاع جزئي', exchangeBadge: 'مُبدَّل', refundAlready: 'هذه العملية مسترجعة بالكامل مسبقاً.',
    returnedLabel: 'مُرتجع', soldLabel: 'مُباع', returnableLabel: 'قابل للإرجاع',
    netTotalLabel: 'الصافي المحصل', refundedAmountLabel: 'مخصوم (مُسترجع)',
    scanSummaryTitle: 'تتبع المنتج الممسوح',
    zRefundsDeductedLabel: 'المرتجعات والاستردادات المخصومة',
    historyNav: 'سجل المبيعات',
    historyRefundEyebrow: 'الصندوق والاسترجاع',
    historyRefundTitle: 'سجل المبيعات والاسترجاع',
    historyRefundHelp: 'تصفح مبيعاتك، امسح المنتج المُرتجع للاسترجاع وتابع الرصيد الصافي.',
    scopeMySales: 'مبيعاتي',
    scopeAllSales: 'كل المتجر',
    cashierNetBalanceLabel: 'الرصيد الصافي في الصندوق',
    itemsSoldLabel: 'السلع المباعة',
    refundsOnly: 'التي بها استرجاع',
    salesListTab: 'المبيعات والاسترجاع',
    refundedListTab: 'المنتجات المُسترجعة',
    noRefundedProducts: 'لا توجد منتجات مُسترجعة حالياً.',
    zColRefunds: 'المرتجعات',
    zRefundDetailsTitle: 'سجل المرتجعات والاستردادات اليومية',
    zColTime: 'الساعة',
    zColReturnedItems: 'المنتج المُرتجع',
    zColTicketRef: 'الفاتورة',
    bonsTotalCountLabel: 'إجمالي الوصولات',
    bonsMonthCountLabel: 'هذا الشهر',
    bonsTotalAmountLabel: 'المبلغ الإجمالي',
    bonsFormSub: 'تسجيل سريع لوصل طلب أو تسليم',
    editBonTitle: 'تعديل الوصل',
    bonDefaultTitle: 'وصل بدون رقم',
    bonByLabel: 'بواسطة',
    dragReorderHint: 'اضغط مطولاً واسحب لإعادة الترتيب',
    productOrderSaved: 'تم حفظ ترتيب المنتجات بنجاح.',
    creditsGrantedLabel: 'الكريدي',
    creditsListTab: 'الكريدي',
    noCreditSalesHistory: 'لا توجد مبيعات بالكريدي حالياً.',
    creditNotCollectedLabel: 'غير مقبوض (كريدي)',
    creditProposalTitle: 'لم يتم إدخال مبلغ — هل تريد تسجيل البيع بالكريدي ؟',
    creditProposalHelp: 'اختر اسم الزبون أدناه لتقييد هذه السلة مباشرة في دفتر الديون.',
    zCreditDetailsTitle: 'سجل مبيعات الكريدي اليومية',
    zColClient: 'الزبون',
    zColItems: 'المنتجات',
    costPrice: 'سعر الشراء (دج)',
    costPriceHelp: 'سعر شراء المنتج لحساب صافي الفائدة تلقائياً.',
    stockOptionalTag: '(اختياري)',
    stockOptionalHelp: 'اتركه فارغاً إذا لم ترغب في تتبع الكمية.',
    marginUnitLabel: 'الفائدة',
    profitsListTab: 'الأرباح',
    profitKpiRevenue: 'صافي المبيعات',
    profitKpiCost: 'تكلفة الشراء',
    profitKpiNet: 'صافي الربح',
    profitKpiMargin: 'نسبة الربح',
    profitMissingCostHint: 'منتج بدون سعر شراء مسجل بعد. أضف سعر الشراء في قائمة المنتجات لدقة الحساب.',
    profitNoSales: 'لا توجد مبيعات لحساب الأرباح حالياً.',
    profitByProductTitle: 'الأرباح حسب المنتج',
    profitBySaleTitle: 'الأرباح حسب الفاتورة',
    profitColProduct: 'المنتج',
    profitColQty: 'الكمية',
    profitColCost: 'التكلفة',
    profitColSales: 'البيع',
    profitColProfit: 'الربح',
    profitColTicket: 'الفاتورة',
    quickAddEyebrow: 'منتج غير مسجل',
    quickAddTitle: 'تسجيل سريع',
    quickAddHelp: 'هذا الرمز الشريطي غير موجود بعد. سجّله بسرعة دون كمية إجبارية.',
    quickAddNamePlaceholder: 'مثال: عصير برتقال 1 لتر...',
    quickAddSaveAndCart: 'حفظ وإضافة إلى السلة',
    quickAddSaved: 'تم تسجيل المنتج وإضافته إلى السلة.',
    dropToCartHint: 'أفلت هنا للإضافة إلى السلة',
    addedByDrag: 'تمت الإضافة إلى السلة.',
    shopInfoCardTitle: 'بيانات المتجر',
    shopInfoCardSub: 'تظهر هذه المعلومات أعلى كل فاتورة أو وصل مطبوع.',
    mergeJsonBtn: 'دمج كتالوج JSON',
    updateLabel: 'الإصدار',
    pinSecurityNote: 'نصيحة: اختر رمزاً من 4 أرقام أو أكثر خاصاً بصاحب المتجر فقط.',
    waStatusChecking: 'جاري التحقق من حالة واتساب...',
    waStatusCheckingDesc: 'يتم تهيئة الخدمة، يرجى الانتظار لحظة.',
    waStatusConnected: 'واتساب متصل وجاهز للإرسال',
    waStatusConnectedDesc: 'هاتفك مرتبط بنجاح: تُرسل التقارير مباشرة دون الحاجة لإعادة المسح.',
    waStatusQrReady: 'في انتظار مسح رمز QR',
    waStatusQrReadyDesc: 'امسح الرمز عبر واتساب ← الأجهزة المرتبطة ← ربط جهاز.',
    waStatusConnecting: 'جاري الاتصال بواتساب...',
    waStatusConnectingDesc: 'بدء الجلسة الآمنة، سيظهر رمز QR خلال لحظات.',
    waStatusError: 'تعذر الاتصال بواتساب',
    waReconnectBtn: 'تحديث / إعادة الربط',
    waDisconnectBtn: 'إلغاء الربط',
    waDisconnectConfirmTitle: 'إلغاء ربط واتساب',
    waDisconnectConfirmMsg: 'هل تريد حقاً فصل هذا الجهاز؟ ستحتاج إلى مسح رمز QR جديد لاحقاً.',
    waDisconnectedNotice: 'تم فصل الجهاز. سيظهر رمز QR جديد خلال لحظات.',
    waReconnectingNotice: 'جاري إعادة الاتصال...',
    waQrAutoRefresh: 'تحديث تلقائي',
    waGuideTitle: 'اربط هاتفك مرة واحدة فقط',
    waGuideStep1: 'افتح تطبيق واتساب على هاتف صاحب المتجر.',
    waGuideStep2: 'اضغط على الإعدادات ← الأجهزة المرتبطة.',
    waGuideStep3: 'اختر «ربط جهاز» وامسح هذا الرمز بالكاميرا.',
    waGuideStep4: 'انتهى! سيتم إرسال الحصيلة تلقائياً دون مسح متكرر.',
    waConfigTitle: 'الرقم المستلم والإرسال التلقائي',
    waConfigSub: 'حدد رقم الهاتف الذي يصله التقرير ووتيرة الإرسال.',
    waPhoneHint: 'رقم محلي أو دولي (مثال: 0550123456 أو +213550123456).',
    saveWaSettingsBtn: 'حفظ الإعدادات',
    waAutoSub: 'يرسل التقرير تلقائياً طالما أن الخادم قيد التشغيل.',
    waPreviewTitle: 'معاينة تقرير اليوم',
    waPreviewSub: 'يشمل المبيعات، الصناديق، الكريدي، المرتجعات والأرباح المحسوبة بدقة.',
    waSendingLabel: 'جاري الإرسال...',
    waSentSuccess: 'تم إرسال الحصيلة بنجاح عبر واتساب.',
    waFallbackOpened: 'واتساب غير مرتبط بعد: تم فتح رابط واتساب مع التقرير.',
    waNotConnectedHint: 'يرجى ربط واتساب أولاً بمسح رمز QR أعلاه.',
    waPreviewEmpty: 'المعاينة غير متوفرة حالياً.',
    noCostProductsKpi: 'بدون سعر شراء',
    pfilterAll: 'الكل',
    pfilterNoCost: 'بدون سعر شراء',
    pfilterLow: 'مخزون منخفض',
    backToPosBtn: 'رجوع',
    addExtraBarcodeTitle: 'إضافة رمز شريطي آخر',
    extraBarcodeRowPlaceholder: 'امسح أو أدخل الرمز الشريطي',
    removeExtraBarcodeTitle: 'حذف هذا الرمز الشريطي',
    invPriceHeader: 'البيع / الشراء / الفائدة',
    addCostQuickBtn: '+ سعر الشراء',
    costLabelShort: 'الشراء',
    costMissingTag: 'غير محدد',
    profitTrackedHint: 'منتجات بدون سعر شراء مستبعدة من الحساب حتى لا يتشوه صافي الربح.',
    fixMissingCostsBtn: 'إكمال أسعار الشراء',
    profitUncostedSub: 'مستبعد من الحساب',
    extraBarcodesLabel: 'رموز شريطية إضافية',
    extraBarcodesHelp: 'امسح أو أضف رموزاً أخرى لنفس المنتج (مثل اختلاف العلبة أو الدفعة).',
    extraBarcodePlaceholder: 'امسح أو اكتب الرمز ثم +',
    addAliasBtn: 'إضافة',
    aliasAlreadyAdded: 'هذا الرمز مضاف مسبقاً في القائمة.',
    aliasUsedByOther: 'هذا الرمز مستخدم مسبقاً في المنتج:',
    aliasCountBadge: 'رموز',
    salesReportSub: 'تابع رقم الأعمال، المقبوضات النقدية، الكريدي، المرتجعات وصافي الربح الحقيقي.',
    reportRefundsTotal: 'المرتجعات',
    reportProfitTotal: 'صافي الربح (المحدد)',
    profitExcludedShort: 'غير محدد',
    auditCashierFilterLabel: 'البائع',
    allCashiersOption: 'الكل',
    auditTypeFilterLabel: 'النوع',
    auditTypeAll: 'الكل',
    auditTypeCash: 'نقداً',
    auditTypeDebt: 'كريدي',
    auditTypeRefund: 'بها استرجاع',
    exportCsvBtn: 'CSV',
    csvExportedNotice: 'تم تنزيل ملف CSV.',
    creditKpiActive: 'الزبائن المفعلون',
    creditKpiTotal: 'إجمالي الديون المستحقة',
    creditKpiIndebted: 'الزبائن أصحاب الرصيد',
    creditLimitPlaceholder: 'سقف الدين دج (اختياري)',
    creditLimitLabel: 'الحد الأقصى للكريدي (دج، اختياري)',
    creditLimitShort: 'السقف',
    creditLimitExceeded: 'تجاوز سقف الكريدي لهذه السلة',
    creditWaReminderBtn: 'تذكير واتساب',
    createAccountSub: 'لكل بائع رمز PIN خاص به ومتابعة مستقلة لصندوقه.',
    resetPinBtn: 'تغيير الرمز',
    resetPinPrompt: 'الرمز السري الجديد (4 أرقام على الأقل):',
    resetPinSuccess: 'تم تغيير الرمز السري بنجاح.',
    newProductEyebrow: 'كتالوج جديد'
  }
};

let language = localStorage.getItem('caisse-language') || 'ar';
let data = {
  shopName: 'Ma Super Boutique',
  shopPhone: '',
  shopAddress: '',
  whatsappPhone: '',
  whatsappIntervalHours: 4,
  whatsappAutoSend: true,
  noPrinterMode: false,
  allowZeroStock: true,
  scanBeep: true,
  pin: '2002',
  products: [],
  history: [],
  debtEnabled: false,
  approvedClients: [],
  accounts: [],
  bons: [],
  appVersion: '2.0.0',
  updateNotice: null,
  posLayout: 'layout2',
  productDisplayOrder: []
};
let adminSession = '';
let cart = [];
let selectedCartBarcode = '';
let lastAddedBarcode = '';
let audioCtx = null;
let activeAccount = null;
let activeSession = null;
let workTimerInterval = null;
let pendingRemoveBarcode = '';

function formatDurationHMS(ms) {
  const totalSec = Math.max(0, Math.floor((Number(ms) || 0) / 1000));
  const h = String(Math.floor(totalSec / 3600)).padStart(2, '0');
  const m = String(Math.floor((totalSec % 3600) / 60)).padStart(2, '0');
  const s = String(totalSec % 60).padStart(2, '0');
  return `${h}:${m}:${s}`;
}

function updateTopbarStatus() {
  const timerPill = $('topbar-timer-pill');
  const timerEl = $('topbar-work-timer');
  const profileBtn = $('topbar-profile-btn');
  const profileName = $('topbar-profile-name');
  if (activeAccount && activeSession) {
    if (timerPill) timerPill.hidden = false;
    if (profileBtn) profileBtn.hidden = false;
    if (profileName) profileName.textContent = `${activeAccount.firstName} ${activeAccount.lastName}`.trim();
    if (timerEl) {
      const startMs = new Date(activeSession.loginAt).getTime();
      const elapsed = Number.isFinite(startMs) ? Date.now() - startMs : 0;
      timerEl.textContent = formatDurationHMS(elapsed);
    }
  } else {
    if (timerPill) timerPill.hidden = true;
    if (profileBtn) profileBtn.hidden = true;
    if (timerEl) timerEl.textContent = '00:00:00';
  }
}

function startWorkTimer() {
  stopWorkTimer();
  updateTopbarStatus();
  workTimerInterval = setInterval(updateTopbarStatus, 1000);
}

function stopWorkTimer() {
  if (workTimerInterval) {
    clearInterval(workTimerInterval);
    workTimerInterval = null;
  }
  updateTopbarStatus();
}

function playScanBeep(ok = true) {
  if (data.scanBeep === false) return;
  try {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return;
    if (!audioCtx) audioCtx = new Ctx();
    if (audioCtx.state === 'suspended') audioCtx.resume();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    if (ok) {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(1180, audioCtx.currentTime);
      gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.07);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.075);
    } else {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(300, audioCtx.currentTime);
      gain.gain.setValueAtTime(0.1, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.16);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.17);
    }
  } catch {}
}

// Normalise un code scanné (corrige aussi un scanner USB réglé en QWERTY sur Windows AZERTY)
function normalizeBarcodeInput(raw) {
  const cleaned = String(raw || '').replace(/[\r\n\t]+/g, '').trim();
  if (!cleaned) return '';
  const azertyMap = { '&': '1', 'é': '2', '"': '3', "'": '4', '(': '5', '-': '6', 'è': '7', '_': '8', 'ç': '9', 'à': '0' };
  const hasAzertyDigit = [...cleaned].some(ch => ch in azertyMap);
  const hasLetters = /[A-Za-z]/.test(cleaned);
  if (hasAzertyDigit && !hasLetters) {
    return [...cleaned].map(ch => azertyMap[ch] ?? ch).join('');
  }
  return cleaned;
}

// Belles phrases de bénédictions et remerciements avec évocation d'Allah (Rotation cyclique par ticket)
const receiptBlessings = [
  {
    ar: '★ شكراً لزيارتكم • بارك الله لكم في رزقكم وأهلكم ★',
    fr: '★ Merci de votre visite • Que Dieu bénisse vos biens et votre famille ★'
  },
  {
    ar: '★ نسعد بخدمتكم دائماً • نسأل الله لكم دوام الصحة والعافية والبركة ★',
    fr: '★ Heureux de vous servir • Que Dieu vous accorde santé et prospérité ★'
  },
  {
    ar: '★ شكراً لثقتكم الغالية • اللهم بارك واجعلها تجارة مباركة للجميع ★',
    fr: '★ Merci de votre confiance • Que cette journée soit emplie de bénédictions ★'
  },
  {
    ar: '★ أهلاً وسهلاً بكم دائماً • دمتم في حفظ الله ورعايته وتوفيقه ★',
    fr: '★ Bienvenue à tout moment • Que Dieu vous garde et vous protège ★'
  },
  {
    ar: '★ زيارتكم شرف لنا • جزاكم الله خيراً وأخلف عليكم بكل خير وبركة ★',
    fr: '★ Votre visite nous honore • Que Dieu vous récompense en abondance ★'
  }
];

function getNextBlessing() {
  let idx = parseInt(localStorage.getItem('caisse_blessing_idx') || '0', 10);
  if (isNaN(idx)) idx = 0;
  const blessing = receiptBlessings[idx % receiptBlessings.length];
  localStorage.setItem('caisse_blessing_idx', String((idx + 1) % receiptBlessings.length));
  return blessing;
}

const t = key => translations[language]?.[key] || window.productTranslations?.[language]?.[key] || translations.fr[key] || window.productTranslations?.fr?.[key] || key;
window.t = t;

// Formatage de la monnaie sans décimales fixes (,00) en Dinars Algériens (DA / دج)
const money = value => `${Math.round(Number(value || 0)).toLocaleString('fr-FR')} ${language === 'ar' ? 'دج' : 'DA'}`;
const txt = (tag, value, className) => {
  const node = document.createElement(tag);
  node.textContent = String(value ?? '');
  if (className) node.className = className;
  return node;
};

// Modale de confirmation personnalisée (sans popup de navigateur)
function customConfirm(title, message, icon = '⚠') {
  return new Promise(resolve => {
    const modal = $('confirm-modal');
    $('confirm-title').textContent = title;
    $('confirm-message').textContent = message;
    const iconEl = modal.querySelector('.confirm-icon');
    if (iconEl) iconEl.textContent = icon;
    const cancelBtn = $('confirm-cancel');
    const okBtn = $('confirm-ok');

    const onOk = () => { cleanup(); resolve(true); };
    const onCancel = () => { cleanup(); resolve(false); };

    function cleanup() {
      okBtn.removeEventListener('click', onOk);
      cancelBtn.removeEventListener('click', onCancel);
      modal.close();
    }

    okBtn.addEventListener('click', onOk);
    cancelBtn.addEventListener('click', onCancel);
    modal.showModal();
  });
}
window.customConfirm = customConfirm;

async function refreshData() {
  if (!window.boutique || typeof window.boutique.load !== 'function') {
    throw new Error('Connexion au serveur de caisse impossible.');
  }
  data = await window.boutique.load();
  data.products.forEach(product => {
    product.nameFr = product.nameFr || product.name_fr || (product.name_ar ? '' : product.name) || '';
    product.nameAr = product.nameAr || product.name_ar || '';
    product.name = language === 'ar' ? (product.nameAr || product.nameFr) : (product.nameFr || product.nameAr);
    product.barcodes = Array.isArray(product.barcodes) && product.barcodes.length ? product.barcodes : [product.barcode];
  });
  if ($('app-version-text') && data.appVersion) {
    $('app-version-text').textContent = `v${data.appVersion}`;
  }

  const order = Array.isArray(data.productDisplayOrder) ? data.productDisplayOrder : [];
  if (order.length) {
    const rank = new Map(order.map((barcode, index) => [normalizeBarcodeInput(barcode).toLowerCase(), index]));
    data.products.sort((a, b) => {
      const ra = rank.has(a.barcode.toLowerCase()) ? rank.get(a.barcode.toLowerCase()) : 1e6;
      const rb = rank.has(b.barcode.toLowerCase()) ? rank.get(b.barcode.toLowerCase()) : 1e6;
      return ra - rb;
    });
  }
  applyPosLayout(getActiveLayout());
}

function notice(message) {
  const toast = $('toast');
  toast.textContent = message;
  toast.classList.add('show');
  window.setTimeout(() => toast.classList.remove('show'), 2600);
}

// ═══════════ Gestion des 4 interfaces de la caisse (layout2 = défaut préservé) ═══════════
const POS_LAYOUTS = ['layout2', 'layout1', 'layout3', 'layout4'];

function getActiveLayout() {
  const raw = (activeAccount && activeAccount.posLayout) || data.posLayout || 'layout2';
  return POS_LAYOUTS.includes(raw) ? raw : 'layout2';
}

function getLayoutDisplayName(layout) {
  const keyMap = {
    layout2: 'layout2Short',
    layout1: 'layout1Short',
    layout3: 'layout3Short',
    layout4: 'layout4Short'
  };
  return t(keyMap[layout] || 'layout2Short');
}

function applyPosLayout(layout) {
  const chosen = POS_LAYOUTS.includes(layout) ? layout : 'layout2';
  const pos = $('pos');
  if (pos) {
    pos.classList.remove('pos-layout-1', 'pos-layout-2', 'pos-layout-3', 'pos-layout-4');
    pos.classList.add(`pos-layout-${chosen.slice(-1)}`);
  }
  document.body.classList.toggle('pos-theme-dark', chosen === 'layout3');
  const activeNameEl = $('pos-layout-active-name');
  if (activeNameEl) activeNameEl.textContent = getLayoutDisplayName(chosen);

  const btn = $('pos-layout-toggle');
  if (btn) {
    btn.classList.toggle('is-custom-layout', chosen !== 'layout2');
    btn.classList.toggle('is-pro', chosen === 'layout3');
    btn.dataset.activeLayout = chosen;
  }

  document.querySelectorAll('#pos-layout-menu .pos-layout-card').forEach(card => {
    const isMatch = card.dataset.layout === chosen;
    card.classList.toggle('active', isMatch);
    card.setAttribute('aria-checked', isMatch ? 'true' : 'false');
  });
}

function togglePosLayoutMenu(forceState) {
  const menu = $('pos-layout-menu');
  const btn = $('pos-layout-toggle');
  if (!menu || !btn) return;
  const shouldOpen = typeof forceState === 'boolean' ? forceState : menu.hidden;
  menu.hidden = !shouldOpen;
  btn.setAttribute('aria-expanded', shouldOpen ? 'true' : 'false');
  btn.classList.toggle('menu-open', shouldOpen);
}

async function setPosLayout(layout, { navigateToPos = false, showNotice = false } = {}) {
  const chosen = POS_LAYOUTS.includes(layout) ? layout : 'layout2';
  data.posLayout = chosen;
  if (activeAccount) activeAccount.posLayout = chosen;
  applyPosLayout(chosen);
  if (navigateToPos && !$('pos')?.classList.contains('active')) {
    activateTab('pos');
  }
  if (showNotice) {
    const fullKey = `${chosen}Name`;
    notice(`${t('posLayoutSwitched')} ${t(fullKey)}`);
  }
  try {
    await window.boutique.setPosLayout(chosen, activeAccount ? activeAccount.id : '');
  } catch {}
}

// Cycle entre les 4 interfaces : layout2 (défaut) → layout1 → layout3 → layout4 → layout2
function cyclePosLayout() {
  const current = getActiveLayout();
  const idx = POS_LAYOUTS.indexOf(current);
  const next = POS_LAYOUTS[(idx + 1) % POS_LAYOUTS.length];
  setPosLayout(next, { navigateToPos: true, showNotice: true });
}

function updatePayButtonLabel() {
  const payLabel = $('pay')?.querySelector('[data-i18n]');
  if (payLabel) {
    payLabel.textContent = data.noPrinterMode ? t('completeNoPrint') : t('completePrint');
  }
}

function applyLanguage() {
  document.documentElement.lang = language;
  document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
  $('language').value = language;
  data.products.forEach(product => {
    product.name = language === 'ar' ? (product.nameAr || product.nameFr) : (product.nameFr || product.nameAr);
  });
  document.querySelectorAll('[data-i18n]').forEach(node => node.textContent = t(node.dataset.i18n));
  document.querySelectorAll('[data-i18n-placeholder]').forEach(node => node.placeholder = t(node.dataset.i18nPlaceholder));
  document.querySelectorAll('[data-i18n-title]').forEach(node => node.title = t(node.dataset.i18nTitle));
  updatePayButtonLabel();
  applyPosLayout(getActiveLayout());
  document.querySelectorAll('[data-period]').forEach(node => {
    node.textContent = ({
      fr: { day: 'Jour', week: 'Semaine', month: 'Mois', year: 'Année' },
      ar: { day: 'يوم', week: 'أسبوع', month: 'شهر', year: 'سنة' }
    })[language][node.dataset.period];
  });
  $('shop-title').textContent = data.shopName;
  document.title = t('appName');
  renderProducts();
  renderCart();
  renderHistory();
  renderTodayTotal();
  renderReport();
  renderProductList();
  renderBons();
  updateTopbarStatus();
  if ($('wa-preview-lang')) $('wa-preview-lang').value = language;
  if (document.getElementById('tab-whatsapp')?.classList.contains('active')) {
    mettreAJourQRCodeWhatsApp();
  }
  if (document.getElementById('tab-historique')?.classList.contains('active')) {
    window.renderAuditHistory?.();
  }
  if (document.getElementById('tab-dettes')?.classList.contains('active')) {
    window.chargerAdministrationDettes?.();
  }
  if (document.getElementById('tab-compte')?.classList.contains('active')) {
    chargerComptesAdmin();
  }
}

let historyScope = 'mine';
let historySubView = 'sales';

function setHistorySubView(view) {
  historySubView = ['refunded', 'credits', 'profits'].includes(view) ? view : 'sales';
  document.querySelectorAll('#history-subtabs .history-subtab').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.hview === historySubView);
  });
  const salesEl = $('sales');
  const refundedEl = $('refunded-products-list');
  const creditsEl = $('credit-sales-list');
  const profitsEl = $('profits-panel');
  if (salesEl) salesEl.hidden = historySubView !== 'sales';
  if (refundedEl) refundedEl.hidden = historySubView !== 'refunded';
  if (creditsEl) creditsEl.hidden = historySubView !== 'credits';
  if (profitsEl) profitsEl.hidden = historySubView !== 'profits';
}

function activateTab(id) {
  if (id === 'refund') id = 'history';
  document.querySelectorAll('.view').forEach(view => view.classList.toggle('active', view.id === id));
  document.querySelectorAll('.nav-tab').forEach(button => button.classList.toggle('active', button.dataset.tab === id));
  document.body.classList.toggle('pos-active', id === 'pos');
  document.body.classList.toggle('view-fullscreen', id !== 'pos');
  if (id === 'pos') {
    $('barcode')?.focus();
  } else {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }
  if (id === 'bons') renderBons();
  if (id === 'history') {
    renderHistory();
    requestAnimationFrame(() => {
      const scanInput = $('history-barcode');
      if (scanInput) {
        scanInput.focus();
        scanInput.select();
      }
    });
  }
  if (id !== 'settings') adminSession = '';
}

function productMatchesCode(product, codeLower) {
  if (!codeLower) return false;
  if (String(product.barcode || '').toLocaleLowerCase() === codeLower) return true;
  if (Array.isArray(product.barcodes)) {
    return product.barcodes.some(b => String(b || '').toLocaleLowerCase() === codeLower);
  }
  return false;
}

function filteredProducts() {
  const query = $('barcode').value.trim().toLocaleLowerCase();
  return data.products.filter(p =>
    !query ||
    p.name.toLocaleLowerCase().includes(query) ||
    p.nameFr.toLocaleLowerCase().includes(query) ||
    p.nameAr.toLocaleLowerCase().includes(query) ||
    p.barcode.toLocaleLowerCase().includes(query) ||
    (Array.isArray(p.barcodes) && p.barcodes.some(b => b.toLocaleLowerCase().includes(query)))
  );
}

function renderProducts() {
  const grid = $('products');
  grid.replaceChildren();
  const matches = filteredProducts();
  $('product-count').textContent = String(data.products.length);

  if (!data.products.length) {
    grid.append(txt('div', t('noProducts'), 'empty-state'));
    renderSuggestions([]);
    return;
  }
  if (!matches.length) {
    grid.append(txt('div', t('noMatches'), 'empty-state'));
  }

  for (const p of matches) {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'product-card';
    card.disabled = data.allowZeroStock === false && p.stock <= 0;

    const image = p.image ? document.createElement('img') : txt('span', '◇', 'product-placeholder');
    if (p.image) {
      image.src = p.image;
      image.alt = p.name;
      image.loading = 'lazy';
      image.addEventListener('error', () => image.replaceWith(txt('span', '◇', 'product-placeholder')), { once: true });
    }
    card.append(image);

    const info = document.createElement('span');
    info.className = 'product-info';
    info.append(txt('strong', p.name), txt('small', p.barcode));
    card.append(
      info,
      txt('strong', money(p.price), 'price'),
      txt('span', p.stock > 0 ? `${t('inStock')} · ${p.stock}` : t('outOfStock'), p.stock > 0 ? 'stock-status' : 'stock-status out')
    );
    card.dataset.barcode = p.barcode;
    card.addEventListener('click', e => {
      if (card.dataset.suppressClick === '1') {
        delete card.dataset.suppressClick;
        e.preventDefault();
        e.stopPropagation();
        return;
      }
      addToCart(p.barcode);
    });

    // ═══ Glisser-déposer fiable (réorganiser toutes les lignes + déposer dans le panier) ═══
    card.addEventListener('pointerdown', ev => {
      if (ev.pointerType === 'mouse' && ev.button !== 0) return;
      const startX = ev.clientX;
      const startY = ev.clientY;
      const pointerId = ev.pointerId;
      let isDragging = false;
      let holdTimer = null;
      let ghost = null;
      let currentTargetCard = null;
      let isOverCart = false;
      let offsetX = 0;
      let offsetY = 0;
      let autoScrollRaf = null;
      let lastClientX = startX;
      let lastClientY = startY;
      const cartPanel = document.querySelector('#pos .cart-panel');
      let cartOverlay = null;

      const ensureCartOverlay = () => {
        if (!cartPanel) return null;
        let ov = cartPanel.querySelector('.cart-drop-overlay');
        if (!ov) {
          ov = document.createElement('div');
          ov.className = 'cart-drop-overlay';
          ov.hidden = true;
          cartPanel.append(ov);
        }
        ov.textContent = t('dropToCartHint');
        return ov;
      };

      const clearHighlights = () => {
        grid.querySelectorAll('.product-card.is-drag-over').forEach(el => el.classList.remove('is-drag-over'));
      };

      const setCartHighlight = active => {
        isOverCart = active;
        if (cartPanel) cartPanel.classList.toggle('is-drop-target', active);
        if (cartOverlay) cartOverlay.hidden = !active;
      };

      const pointInCart = (x, y) => {
        if (!cartPanel) return false;
        const r = cartPanel.getBoundingClientRect();
        const pad = 12;
        return x >= r.left - pad && x <= r.right + pad && y >= r.top - pad && y <= r.bottom + pad;
      };

      const findNearestCardInGrid = (x, y) => {
        const gr = grid.getBoundingClientRect();
        if (x < gr.left - 18 || x > gr.right + 18 || y < gr.top - 18 || y > gr.bottom + 18) {
          return null;
        }
        // D'abord hit exact (hors ghost qui a pointer-events: none)
        const exactEl = document.elementFromPoint(x, y)?.closest('#products .product-card');
        if (exactEl && exactEl !== card) return exactEl;
        // Sinon (dans les espaces entre lignes / colonnes, surtout sur la 2e ligne), prendre la carte la plus proche
        const cards = [...grid.querySelectorAll('.product-card')];
        let best = null;
        let bestDist = Infinity;
        for (const c of cards) {
          const r = c.getBoundingClientRect();
          if (r.width === 0 || r.height === 0) continue;
          const cx = r.left + r.width / 2;
          const cy = r.top + r.height / 2;
          const d = Math.hypot(x - cx, y - cy);
          if (d < bestDist) {
            bestDist = d;
            best = c;
          }
        }
        return best && best !== card ? best : null;
      };

      const updateDropState = (x, y) => {
        if (pointInCart(x, y)) {
          clearHighlights();
          currentTargetCard = null;
          setCartHighlight(true);
          return;
        }
        setCartHighlight(false);
        const hit = findNearestCardInGrid(x, y);
        if (hit !== currentTargetCard) {
          clearHighlights();
          currentTargetCard = hit;
          if (currentTargetCard) currentTargetCard.classList.add('is-drag-over');
        }
      };

      const stepAutoScroll = () => {
        if (!isDragging) return;
        const rect = grid.getBoundingClientRect();
        const edge = 56;
        let scrolled = false;
        if (lastClientY < rect.top + edge && lastClientX >= rect.left - 12 && lastClientX <= rect.right + 12) {
          const prev = grid.scrollTop;
          grid.scrollTop -= Math.ceil(((rect.top + edge - lastClientY) / edge) * 14);
          scrolled = grid.scrollTop !== prev;
        } else if (lastClientY > rect.bottom - edge && lastClientX >= rect.left - 12 && lastClientX <= rect.right + 12) {
          const prev = grid.scrollTop;
          grid.scrollTop += Math.ceil(((lastClientY - (rect.bottom - edge)) / edge) * 14);
          scrolled = grid.scrollTop !== prev;
        }
        if (scrolled) updateDropState(lastClientX, lastClientY);
        autoScrollRaf = window.requestAnimationFrame(stepAutoScroll);
      };

      const beginDrag = (clientX, clientY) => {
        if (isDragging) return;
        isDragging = true;
        card.dataset.suppressClick = '1';
        cartOverlay = ensureCartOverlay();
        const rect = card.getBoundingClientRect();
        offsetX = clientX - rect.left;
        offsetY = clientY - rect.top;

        ghost = card.cloneNode(true);
        ghost.classList.add('product-drag-ghost');
        ghost.style.width = `${rect.width}px`;
        ghost.style.height = `${rect.height}px`;
        ghost.style.left = '0px';
        ghost.style.top = '0px';
        ghost.style.transform = `translate3d(${clientX - offsetX}px, ${clientY - offsetY}px, 0) scale(1.04)`;
        document.body.append(ghost);

        card.classList.add('is-drag-source');
        grid.classList.add('is-reordering');
        document.body.classList.add('is-dragging-product');
        if (navigator.vibrate) {
          try { navigator.vibrate(15); } catch {}
        }
        autoScrollRaf = window.requestAnimationFrame(stepAutoScroll);
      };

      const onMove = moveEv => {
        if (moveEv.pointerId !== pointerId) return;
        lastClientX = moveEv.clientX;
        lastClientY = moveEv.clientY;
        const dx = moveEv.clientX - startX;
        const dy = moveEv.clientY - startY;
        if (!isDragging && Math.hypot(dx, dy) >= 8) {
          if (holdTimer) { window.clearTimeout(holdTimer); holdTimer = null; }
          if (moveEv.pointerType === 'mouse') {
            beginDrag(moveEv.clientX, moveEv.clientY);
          } else {
            cleanup();
            return;
          }
        }
        if (!isDragging || !ghost) return;
        moveEv.preventDefault();
        ghost.style.transform = `translate3d(${moveEv.clientX - offsetX}px, ${moveEv.clientY - offsetY}px, 0) scale(1.04)`;
        updateDropState(moveEv.clientX, moveEv.clientY);
      };

      const cleanup = () => {
        if (holdTimer) { window.clearTimeout(holdTimer); holdTimer = null; }
        if (autoScrollRaf) { window.cancelAnimationFrame(autoScrollRaf); autoScrollRaf = null; }
        window.removeEventListener('pointermove', onMove, { passive: false });
        window.removeEventListener('pointerup', onUp);
        window.removeEventListener('pointercancel', onCancel);
        window.removeEventListener('blur', onCancel);
        if (ghost) { ghost.remove(); ghost = null; }
        clearHighlights();
        setCartHighlight(false);
        card.classList.remove('is-drag-source');
        grid.classList.remove('is-reordering');
        document.body.classList.remove('is-dragging-product');
      };

      const onUp = upEv => {
        if (upEv.pointerId !== pointerId) return;
        const didDrag = isDragging;
        const droppedInCart = isOverCart || (didDrag && pointInCart(upEv.clientX, upEv.clientY));
        const dropTarget = didDrag && !droppedInCart
          ? (currentTargetCard || findNearestCardInGrid(upEv.clientX, upEv.clientY))
          : null;
        cleanup();
        if (didDrag) {
          window.setTimeout(() => { delete card.dataset.suppressClick; }, 140);
          if (droppedInCart) {
            if (addToCart(p.barcode)) {
              notice(`${p.name} — ${t('addedByDrag')}`);
            }
          } else if (dropTarget && dropTarget.dataset.barcode && dropTarget.dataset.barcode !== p.barcode) {
            const fromIdx = data.products.findIndex(pr => pr.barcode === p.barcode);
            const toIdx = data.products.findIndex(pr => pr.barcode === dropTarget.dataset.barcode);
            if (fromIdx !== -1 && toIdx !== -1 && fromIdx !== toIdx) {
              const [moved] = data.products.splice(fromIdx, 1);
              data.products.splice(toIdx, 0, moved);
              const newOrder = data.products.map(pr => pr.barcode);
              data.productDisplayOrder = newOrder;
              window.boutique.setProductOrder(newOrder).catch(() => {});
              renderProducts();
              notice(t('productOrderSaved'));
            }
          }
        }
      };

      const onCancel = cancelEv => {
        if (cancelEv && cancelEv.pointerId !== undefined && cancelEv.pointerId !== pointerId) return;
        cleanup();
        delete card.dataset.suppressClick;
      };

      holdTimer = window.setTimeout(() => {
        holdTimer = null;
        beginDrag(startX, startY);
      }, 190);

      window.addEventListener('pointermove', onMove, { passive: false });
      window.addEventListener('pointerup', onUp);
      window.addEventListener('pointercancel', onCancel);
      window.addEventListener('blur', onCancel);
    });

    grid.append(card);
  }
  $('product-count').textContent = String(matches.length);
  renderSuggestions(matches);
}

function renderSuggestions(matches) {
  const list = $('suggestions');
  list.replaceChildren();
  const query = $('barcode').value.trim();
  if (!query) {
    list.hidden = true;
    return;
  }
  for (const p of matches.slice(0, 6)) {
    const option = document.createElement('button');
    option.type = 'button';
    option.className = 'suggestion';
    option.append(txt('span', p.name), txt('small', `${p.barcode} · ${money(p.price)} · ${p.stock}`));
    option.disabled = data.allowZeroStock === false && p.stock <= 0;
    option.addEventListener('click', () => {
      addToCart(p.barcode);
      $('barcode').value = '';
      renderProducts();
      list.hidden = true;
    });
    list.append(option);
  }
  list.hidden = matches.length === 0;
}

function addToCart(barcode) {
  const normalized = normalizeBarcodeInput(barcode);
  const query = normalized.toLocaleLowerCase();
  const product = data.products.find(p => productMatchesCode(p, query));
  if (!product) {
    playScanBeep(false);
    notice(t('unknownBarcode'));
    return false;
  }
  const item = cart.find(p => p.barcode === product.barcode);
  if (data.allowZeroStock === false && product.stock <= (item?.quantity || 0)) {
    playScanBeep(false);
    notice(t('stockInsufficient'));
    return false;
  }
  selectedCartBarcode = product.barcode;
  lastAddedBarcode = product.barcode;
  if (item) {
    item.quantity++;
  } else {
    cart.push({ ...product, quantity: 1 });
  }
  playScanBeep(true);
  renderCart();
  $('barcode')?.focus();
  return true;
}

function renderCart() {
  const target = $('cart');
  target.replaceChildren();
  if (!cart.length) {
    target.append(txt('p', t('emptyCart'), 'empty-cart'));
    selectedCartBarcode = '';
  }

  // S'assurer qu'un article sélectionné existe toujours
  if (cart.length && (!selectedCartBarcode || !cart.some(c => c.barcode === selectedCartBarcode))) {
    selectedCartBarcode = cart[cart.length - 1].barcode;
  }

  let rowToScroll = null;
  for (const item of cart) {
    const row = document.createElement('div');
    const isJustAdded = item.barcode === lastAddedBarcode;
    row.className = `cart-row${item.barcode === selectedCartBarcode ? ' selected' : ''}${isJustAdded ? ' just-added' : ''}`;
    row.dataset.barcode = item.barcode;
    row.tabIndex = 0;
    if (isJustAdded) rowToScroll = row;

    row.addEventListener('focus', () => {
      selectedCartBarcode = item.barcode;
      document.querySelectorAll('.cart-row').forEach(r => r.classList.toggle('selected', r.dataset.barcode === item.barcode));
    });
    row.addEventListener('click', () => {
      selectedCartBarcode = item.barcode;
      document.querySelectorAll('.cart-row').forEach(r => r.classList.toggle('selected', r.dataset.barcode === item.barcode));
    });

    const detail = document.createElement('div');
    detail.className = 'cart-item-detail';
    detail.append(txt('strong', item.name), txt('small', `${money(item.price)} × ${item.quantity}`));

    const qty = document.createElement('div');
    qty.className = 'quantity-control';

    const minus = txt('button', '−', 'qty-button');
    minus.type = 'button';
    minus.setAttribute('aria-label', '−');
    minus.addEventListener('click', () => {
      item.quantity--;
      if (item.quantity <= 0) {
        cart = cart.filter(p => p.barcode !== item.barcode);
        selectedCartBarcode = cart[0]?.barcode || '';
      }
      renderCart();
    });

    const count = txt('span', item.quantity);

    const plus = txt('button', '+', 'qty-button');
    plus.type = 'button';
    plus.addEventListener('click', () => addToCart(item.barcode));

    // Bouton Multiplication (saisie rapide de la quantité)
    const multiply = txt('button', '×', 'qty-button qty-multiply');
    multiply.type = 'button';
    multiply.setAttribute('aria-label', t('qtyMultiply'));
    multiply.title = t('qtyMultiply');
    multiply.addEventListener('click', event => {
      event.stopPropagation();
      const pop = document.createElement('div');
      pop.className = 'cart-multiply-popover';
      const input = document.createElement('input');
      input.type = 'number';
      input.min = '1';
      input.inputMode = 'numeric';
      input.value = String(item.quantity);
      input.setAttribute('aria-label', t('qtyMultiply'));
      const okBtn = txt('button', t('qtyMultiplyConfirm'), 'multiply-ok');
      okBtn.type = 'button';
      const applyQty = () => {
        const q = parseInt(input.value, 10);
        if (Number.isInteger(q) && q > 0) {
          const maxAllowed = data.allowZeroStock === false ? (item.stock || 0) : Infinity;
          item.quantity = Math.min(q, maxAllowed > 0 ? maxAllowed : q);
        }
        pop.remove();
        renderCart();
      };
      input.addEventListener('keydown', e => {
        if (e.key === 'Enter') { e.preventDefault(); applyQty(); }
        if (e.key === 'Escape') { e.preventDefault(); pop.remove(); }
      });
      okBtn.addEventListener('click', applyQty);
      pop.append(input, okBtn);
      row.append(pop);
      input.focus();
      input.select();
    });

    const remove = txt('button', '×', 'remove-button');
    remove.type = 'button';
    remove.setAttribute('aria-label', t('remove'));
    remove.addEventListener('click', event => {
      event.stopPropagation();
      pendingRemoveBarcode = pendingRemoveBarcode === item.barcode ? '' : item.barcode;
      renderCart();
    });

    qty.append(minus, count, plus, multiply, remove);
    row.append(detail, qty);

    if (pendingRemoveBarcode === item.barcode) {
      const pop = document.createElement('div');
      pop.className = 'cart-remove-popover';
      pop.append(txt('span', t('deleteConfirmShort')));
      const yesBtn = txt('button', t('yes'), 'pop-yes');
      yesBtn.type = 'button';
      yesBtn.addEventListener('click', ev => {
        ev.stopPropagation();
        pendingRemoveBarcode = '';
        cart = cart.filter(p => p.barcode !== item.barcode);
        selectedCartBarcode = cart[0]?.barcode || '';
        renderCart();
        $('barcode')?.focus();
      });
      const noBtn = txt('button', t('no'), 'pop-no');
      noBtn.type = 'button';
      noBtn.addEventListener('click', ev => {
        ev.stopPropagation();
        pendingRemoveBarcode = '';
        renderCart();
      });
      pop.append(yesBtn, noBtn);
      row.append(pop);
    }

    target.append(row);
  }

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  $('total').textContent = money(total);
  $('cart-count').textContent = String(cart.reduce((sum, item) => sum + item.quantity, 0));
  updateChange();
  lastAddedBarcode = '';
  if (rowToScroll) {
    rowToScroll.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }
}

function updateChange() {
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const received = Number($('received').value) || 0;
  const diff = received - total;
  const changeEl = $('change');
  const diffLabelEl = $('hero-difference-label');
  const heroDiffEl = $('hero-difference');

  if ($('hero-total')) $('hero-total').textContent = money(total);
  if ($('hero-received')) $('hero-received').textContent = money(received);

  if (diff < 0) {
    // Sous-paiement : affichage en rouge avec signe négatif
    const remain = total - received;
    changeEl.textContent = `-${money(remain).replace(/\s?DA\s?$/, '')}`.trim() + ` ${language === 'ar' ? 'دج' : 'DA'}`;
    changeEl.classList.add('underpaid');
    if (diffLabelEl) {
      diffLabelEl.textContent = t('posRemainingDue');
      diffLabelEl.classList.add('underpaid');
    }
    if (heroDiffEl) {
      heroDiffEl.textContent = changeEl.textContent;
      heroDiffEl.classList.add('underpaid');
    }
  } else {
    changeEl.textContent = money(diff);
    changeEl.classList.remove('underpaid');
    if (diffLabelEl) {
      diffLabelEl.textContent = t('posHeroChange');
      diffLabelEl.classList.remove('underpaid');
    }
    if (heroDiffEl) {
      heroDiffEl.textContent = money(diff);
      heroDiffEl.classList.remove('underpaid');
    }
  }
}

function dateVente(sale) {
  if (sale.timestamp) {
    const horodatage = new Date(sale.timestamp);
    if (!Number.isNaN(horodatage.getTime())) return horodatage;
  }
  const source = String(sale.date || '');
  const locale = source.match(/^(\d{1,2})[/.](\d{1,2})[/.](\d{4})(?:\s+(\d{1,2}):(\d{2})(?::(\d{2}))?)?/);
  if (locale) {
    return new Date(
      Number(locale[3]),
      Number(locale[2]) - 1,
      Number(locale[1]),
      Number(locale[4] || 0),
      Number(locale[5] || 0),
      Number(locale[6] || 0)
    );
  }
  return new Date(source);
}

function saleDate(sale) {
  const date = dateVente(sale);
  return Number.isNaN(date.getTime()) ? sale.date : date.toLocaleString(language === 'ar' ? 'ar-DZ' : 'fr-FR');
}

function isoDateKey(date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}

function getSaleRefundedTotal(sale) {
  if (!sale) return 0;
  const total = Number(sale.total) || 0;
  if (sale.status === 'refunded') return total;
  return Math.min(total, Math.max(0, Number(sale.refundedTotal) || 0));
}

function getEffectiveSaleTotal(sale) {
  if (!sale) return 0;
  const total = Number(sale.total) || 0;
  if (sale.status === 'refunded') return 0;
  return Math.max(0, total - getSaleRefundedTotal(sale));
}

function getItemReturnedQty(sale, item) {
  const qty = Number(item?.quantity) || 0;
  if (sale?.status === 'refunded') return qty;
  return Math.min(qty, Math.max(0, Number(item?.refundedQty) || 0));
}

function getPriorDayCashRefundsForToday(accountId = '') {
  const todayKey = localDayKey(new Date());
  let deducted = 0;
  for (const sale of (data.history || [])) {
    if (accountId && sale.cashierId !== accountId) continue;
    const saleDt = dateVente(sale);
    const sameDay = !Number.isNaN(saleDt.getTime()) && localDayKey(saleDt) === todayKey;
    if (sameDay || sale.paymentMethod === 'debt') continue;
    const events = Array.isArray(sale.refunds) && sale.refunds.length
      ? sale.refunds
      : (sale.status === 'refunded' && sale.refund ? [{ ...sale.refund, amount: Number(sale.total) || 0 }] : []);
    for (const ev of events) {
      if (!ev?.timestamp) continue;
      const evDt = new Date(ev.timestamp);
      if (!Number.isNaN(evDt.getTime()) && localDayKey(evDt) === todayKey) {
        deducted += Number(ev.amount) || 0;
      }
    }
  }
  return deducted;
}

function formatDateTimeShort(isoOrStr) {
  if (!isoOrStr) return '';
  const d = new Date(isoOrStr);
  if (Number.isNaN(d.getTime())) return String(isoOrStr);
  const loc = language === 'ar' ? 'ar-DZ' : 'fr-FR';
  return d.toLocaleString(loc, { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' });
}

function itemMatchesScannedCode(item, barcodeLower, catalogProduct = null) {
  if (!barcodeLower) return false;
  if (productMatchesCode(item, barcodeLower)) return true;
  if (String(item?.barcode || '').toLocaleLowerCase() === barcodeLower) return true;
  if (catalogProduct && productMatchesCode(catalogProduct, String(item?.barcode || '').toLocaleLowerCase())) return true;
  return false;
}

function localDayKey(date) {
  return `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`;
}

function makeRefundArrowSvg() {
  const span = document.createElement('span');
  span.innerHTML = '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>';
  return span.firstElementChild;
}

function makeExchangeSvg() {
  const span = document.createElement('span');
  span.innerHTML = '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="17 1 21 5 17 9"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><polyline points="7 23 3 19 7 15"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/></svg>';
  return span.firstElementChild;
}

async function executeRefundAndSync(payload, successMsg) {
  await window.boutique.refundSale(payload);
  await refreshData();
  renderHistory();
  renderTodayTotal();
  renderProducts();
  renderProductList();
  renderReport();
  window.renderAuditHistory?.();
  notice(successMsg);
}

function extractRefundedEntries(sales, barcodeLower = '', catalogProduct = null) {
  const entries = [];
  for (const sale of sales) {
    const events = Array.isArray(sale.refunds) && sale.refunds.length ? sale.refunds : null;
    if (events) {
      for (const ev of events) {
        const evItems = Array.isArray(ev.items) ? ev.items : [];
        for (const evItem of evItems) {
          if (barcodeLower && !itemMatchesScannedCode(evItem, barcodeLower, catalogProduct)) continue;
          const qty = Number(evItem.quantity) || 0;
          if (qty <= 0) continue;
          const amount = Number(evItem.amount) || (Number(evItem.price) || 0) * qty;
          entries.push({
            saleId: sale.id,
            soldAt: sale.createdAt || sale.date,
            soldAtLabel: saleDate(sale),
            returnedAt: ev.timestamp || '',
            mode: ev.mode || 'refund',
            reason: ev.reason || '',
            soldCashier: sale.cashierName || '',
            refundCashier: ev.cashierName || sale.cashierName || '',
            name: evItem.name || evItem.barcode || '—',
            barcode: evItem.barcode || '',
            quantity: qty,
            amount
          });
        }
      }
    } else if (sale.status === 'refunded' || sale.status === 'partial_refund') {
      for (const item of (sale.items || [])) {
        const retQty = getItemReturnedQty(sale, item);
        if (retQty <= 0) continue;
        if (barcodeLower && !itemMatchesScannedCode(item, barcodeLower, catalogProduct)) continue;
        entries.push({
          saleId: sale.id,
          soldAt: sale.createdAt || sale.date,
          soldAtLabel: saleDate(sale),
          returnedAt: item.lastRefundAt || sale.refund?.timestamp || '',
          mode: sale.refund?.mode || 'refund',
          reason: sale.refund?.reason || '',
          soldCashier: sale.cashierName || '',
          refundCashier: sale.refund?.cashierName || sale.cashierName || '',
          name: item.name || item.barcode || '—',
          barcode: item.barcode || '',
          quantity: retQty,
          amount: (Number(item.price) || 0) * retQty
        });
      }
    }
  }
  entries.sort((a, b) => new Date(b.returnedAt || 0).getTime() - new Date(a.returnedAt || 0).getTime());
  return entries;
}

function renderHistory() {
  const target = $('sales');
  const refundedTarget = $('refunded-products-list');
  const creditsTarget = $('credit-sales-list');
  const profitsTarget = $('profits-panel');
  if (!target) return;
  target.replaceChildren();
  if (refundedTarget) refundedTarget.replaceChildren();
  if (creditsTarget) creditsTarget.replaceChildren();
  if (profitsTarget) profitsTarget.replaceChildren();

  // Portée caissier connecté vs toute la boutique
  const scopeSwitch = $('history-scope-switch');
  const effectiveScope = activeAccount ? historyScope : 'all';
  if (scopeSwitch) {
    scopeSwitch.hidden = !activeAccount;
    const mineBtn = $('scope-mine-btn');
    const allBtn = $('scope-all-btn');
    if (mineBtn) mineBtn.classList.toggle('active', effectiveScope === 'mine');
    if (allBtn) allBtn.classList.toggle('active', effectiveScope === 'all');
  }
  if ($('scope-mine-label')) {
    $('scope-mine-label').textContent = activeAccount ? activeAccount.firstName : t('scopeMySales');
  }
  if ($('history-cashier-badge')) {
    $('history-cashier-badge').textContent = (activeAccount && effectiveScope === 'mine')
      ? `${activeAccount.firstName} ${activeAccount.lastName}`.trim()
      : t('allCashiers');
  }

  const rawBarcode = ($('history-barcode')?.value || '').trim();
  const clearBtn = $('history-barcode-clear');
  if (clearBtn) clearBtn.hidden = !rawBarcode;
  const barcode = normalizeBarcodeInput(rawBarcode).toLowerCase();
  const catalogProduct = barcode ? data.products.find(p => productMatchesCode(p, barcode)) : null;

  const search = $('history-search')?.value.trim().toLowerCase() || '';
  const typeFilter = $('history-type-filter')?.value || 'all';
  const dateFilter = $('history-date')?.value || '';

  const scopedSales = (data.history || [])
    .filter(s => !(activeAccount && effectiveScope === 'mine' && s.cashierId !== activeAccount.id))
    .slice()
    .sort((a, b) => dateVente(b).getTime() - dateVente(a).getTime());

  // Résumé par jour (cliquable pour filtrer un jour précis)
  const dailyBar = $('history-daily-summary');
  if (dailyBar) {
    dailyBar.replaceChildren();
    const byDay = new Map();
    for (const s of scopedSales) {
      const d = dateVente(s);
      if (Number.isNaN(d.getTime())) continue;
      const key = isoDateKey(d);
      const entry = byDay.get(key) || {
        key,
        label: d.toLocaleDateString(language === 'ar' ? 'ar-DZ' : 'fr-FR', { day: '2-digit', month: '2-digit', year: 'numeric' }),
        count: 0,
        total: 0
      };
      if (s.status !== 'refunded') entry.count++;
      entry.total += getEffectiveSaleTotal(s);
      byDay.set(key, entry);
    }
    if (byDay.size > 0) {
      const activeTotalTickets = scopedSales.filter(s => s.status !== 'refunded').length;
      const allBtn = document.createElement('button');
      allBtn.type = 'button';
      allBtn.className = `daily-pill${!dateFilter ? ' active' : ''}`;
      allBtn.append(txt('small', t('allDays')), txt('strong', `${activeTotalTickets} ${activeTotalTickets > 1 ? t('ticketPlural') : t('ticketSingular')}`));
      allBtn.addEventListener('click', () => {
        if ($('history-date')) $('history-date').value = '';
        renderHistory();
      });
      dailyBar.append(allBtn);

      for (const day of [...byDay.values()].slice(0, 14)) {
        const pill = document.createElement('button');
        pill.type = 'button';
        pill.className = `daily-pill${dateFilter === day.key ? ' active' : ''}`;
        pill.append(
          txt('small', `${day.label} · ${day.count} ${day.count > 1 ? t('ticketPlural') : t('ticketSingular')}`),
          txt('strong', money(day.total))
        );
        pill.addEventListener('click', () => {
          if ($('history-date')) $('history-date').value = dateFilter === day.key ? '' : day.key;
          renderHistory();
        });
        dailyBar.append(pill);
      }
    }
  }

  const filtered = scopedSales.filter(sale => {
    if (typeFilter === 'cash' && sale.paymentMethod === 'debt') return false;
    if (typeFilter === 'debt' && sale.paymentMethod !== 'debt') return false;
    if (typeFilter === 'refunded' && getSaleRefundedTotal(sale) <= 0) return false;

    if (dateFilter) {
      const d = dateVente(sale);
      if (Number.isNaN(d.getTime()) || isoDateKey(d) !== dateFilter) return false;
    }

    if (barcode) {
      const hasProduct = Array.isArray(sale.items) && sale.items.some(i => itemMatchesScannedCode(i, barcode, catalogProduct));
      if (!hasProduct) return false;
    }

    if (search) {
      const matchId = String(sale.id || '').toLowerCase().includes(search);
      const matchClient = String(sale.clientName || '').toLowerCase().includes(search);
      const matchCashier = String(sale.cashierName || '').toLowerCase().includes(search);
      const matchAmount = String(sale.total || '').includes(search);
      const matchItems = Array.isArray(sale.items) && sale.items.some(i => String(i.name || '').toLowerCase().includes(search));
      if (!matchId && !matchClient && !matchCashier && !matchAmount && !matchItems) return false;
    }
    return true;
  });

  const isFiltered = Boolean(dateFilter || search || barcode || typeFilter !== 'all');
  const statSource = isFiltered ? filtered : scopedSales;
  const totalSalesCount = statSource.filter(s => s.status !== 'refunded').length;
  const totalItemsSold = statSource.reduce((sum, s) => {
    return sum + (Array.isArray(s.items)
      ? s.items.reduce((q, it) => q + Math.max(0, (Number(it.quantity) || 0) - getItemReturnedQty(s, it)), 0)
      : 0);
  }, 0);
  const totalRevenue = statSource.reduce((sum, s) => sum + getEffectiveSaleTotal(s), 0);
  let totalCash = statSource.filter(s => s.paymentMethod !== 'debt').reduce((sum, s) => sum + getEffectiveSaleTotal(s), 0);
  if (!isFiltered) {
    totalCash -= getPriorDayCashRefundsForToday(effectiveScope === 'mine' && activeAccount ? activeAccount.id : '');
  }
  const totalDebt = statSource.filter(s => s.paymentMethod === 'debt').reduce((sum, s) => sum + getEffectiveSaleTotal(s), 0);
  const totalRefundedAmt = statSource.reduce((sum, s) => sum + getSaleRefundedTotal(s), 0);

  if ($('history-solde-net')) $('history-solde-net').textContent = money(totalCash);
  if ($('history-stat-cash')) $('history-stat-cash').textContent = money(totalCash);
  if ($('history-stat-refunded-amt')) $('history-stat-refunded-amt').textContent = totalRefundedAmt > 0 ? `-${money(totalRefundedAmt)}` : money(0);
  if ($('history-stat-credit-neg')) $('history-stat-credit-neg').textContent = totalDebt > 0 ? `-${money(totalDebt)}` : money(0);
  if ($('history-stat-count')) $('history-stat-count').textContent = String(totalSalesCount);
  if ($('history-stat-items')) $('history-stat-items').textContent = String(totalItemsSold);
  if ($('history-stat-revenue')) $('history-stat-revenue').textContent = money(totalRevenue);
  if ($('history-stat-debt')) $('history-stat-debt').textContent = totalDebt > 0 ? `-${money(totalDebt)}` : money(0);

  // Sous-onglet 2 : Liste des produits remboursés
  const refundedEntries = extractRefundedEntries(filtered, barcode, catalogProduct);
  // Sous-onglet 3 : Liste des ventes à crédit (Corsi)
  const creditSales = filtered.filter(s => s.paymentMethod === 'debt');
  // Sous-onglet 4 : Calcul du bénéfice net UNIQUEMENT sur les articles ayant un prix d'achat (> 0)
  // Les anciens produits sans prix d'achat sont exclus des totaux pour ne jamais fausser les bénéfices.
  const productCostMap = new Map(
    (data.products || []).map(p => [String(p.barcode || '').toLowerCase(), Number(p.costPrice) || 0])
  );
  let trackedRev = 0;
  let trackedCost = 0;
  let missingCostProductsSet = new Set();
  let uncostedQtyTotal = 0;
  const byProductMap = new Map();
  const bySaleRows = [];

  for (const sale of filtered) {
    if (sale.status === 'refunded') continue;
    const itemsArr = Array.isArray(sale.items) ? sale.items : [];
    let saleTrackedRev = 0;
    let saleTrackedCost = 0;
    let saleAllQty = 0;
    let saleTrackedQty = 0;
    let saleUncostedQty = 0;
    for (const it of itemsArr) {
      const netQty = Math.max(0, (Number(it.quantity) || 0) - getItemReturnedQty(sale, it));
      if (netQty <= 0) continue;
      const unitPrice = Number(it.price) || 0;
      const codeKey = String(it.barcode || '').toLowerCase();
      const recordedCost = Number(it.costPrice);
      const unitCost = Number.isFinite(recordedCost) && recordedCost > 0
        ? recordedCost
        : (productCostMap.get(codeKey) || 0);
      const isTracked = unitCost > 0;
      const rev = unitPrice * netQty;
      const cost = isTracked ? unitCost * netQty : 0;

      saleAllQty += netQty;
      if (isTracked) {
        saleTrackedRev += rev;
        saleTrackedCost += cost;
        saleTrackedQty += netQty;
        trackedRev += rev;
        trackedCost += cost;
      } else {
        missingCostProductsSet.add(it.name || it.barcode || '—');
        uncostedQtyTotal += netQty;
        saleUncostedQty += netQty;
      }

      const pKey = codeKey || (it.name || '—');
      const agg = byProductMap.get(pKey) || { name: it.name || it.barcode || '—', qty: 0, rev: 0, cost: 0, tracked: isTracked };
      agg.qty += netQty;
      agg.rev += rev;
      if (isTracked) {
        agg.cost += cost;
        agg.tracked = true;
      }
      byProductMap.set(pKey, agg);
    }
    if (saleAllQty > 0) {
      bySaleRows.push({
        sale,
        qty: saleAllQty,
        trackedQty: saleTrackedQty,
        uncostedQty: saleUncostedQty,
        rev: saleTrackedRev,
        cost: saleTrackedCost,
        profit: saleTrackedRev - saleTrackedCost
      });
    }
  }
  const profitNet = trackedRev - trackedCost;
  const profitMarginPct = trackedRev > 0 ? Math.round((profitNet / trackedRev) * 100) : 0;

  if ($('history-count-sales')) $('history-count-sales').textContent = String(filtered.length);
  if ($('history-count-refunded')) $('history-count-refunded').textContent = String(refundedEntries.length);
  if ($('history-count-credits')) $('history-count-credits').textContent = String(creditSales.length);
  if ($('history-count-profits')) {
    $('history-count-profits').textContent = trackedRev > 0
      ? `${profitNet >= 0 ? '' : '-'}${money(Math.abs(profitNet))}`
      : t('costMissingTag');
  }

  if (profitsTarget) {
    if (!bySaleRows.length) {
      profitsTarget.append(txt('p', t('profitNoSales'), 'empty-state'));
    } else {
      const kpiGrid = document.createElement('div');
      kpiGrid.className = 'profits-kpi-grid';
      const mkKpi = (label, value, cls = '') => {
        const card = document.createElement('div');
        card.className = `profit-kpi-card${cls ? ` ${cls}` : ''}`;
        card.append(txt('small', label), txt('strong', value));
        return card;
      };
      kpiGrid.append(
        mkKpi(t('profitKpiRevenue'), money(trackedRev)),
        mkKpi(t('profitKpiCost'), money(trackedCost)),
        mkKpi(t('profitKpiNet'), trackedRev > 0 ? `${profitNet >= 0 ? '+' : '-'}${money(Math.abs(profitNet))}` : '—', trackedRev > 0 ? (profitNet >= 0 ? 'is-net' : 'is-loss') : ''),
        mkKpi(t('profitKpiMargin'), trackedRev > 0 ? `${profitMarginPct}%` : '—')
      );
      profitsTarget.append(kpiGrid);

      if (missingCostProductsSet.size > 0) {
        const banner = document.createElement('div');
        banner.className = 'profit-missing-banner';
        banner.append(
          txt('span', `${missingCostProductsSet.size} ${t('profitTrackedHint')} (${uncostedQtyTotal})`)
        );
        const fixBtn = txt('button', t('fixMissingCostsBtn'), 'profit-fix-btn');
        fixBtn.type = 'button';
        fixBtn.addEventListener('click', () => {
          productFilterMode = 'nocost';
          document.querySelectorAll('#product-filter-bar .pfilter-btn').forEach(b => {
            b.classList.toggle('active', b.dataset.pfilter === 'nocost');
          });
          if (adminSession) {
            activateTab('settings');
            activateSettingsTab('tab-produits');
          } else {
            pendingTab = 'settings';
            pendingSettingsTab = 'tab-produits';
            $('pin-dialog')?.showModal();
            $('pin-input')?.focus();
          }
        });
        banner.append(fixBtn);
        profitsTarget.append(banner);
      }

      // Tableau par produit
      profitsTarget.append(txt('h3', t('profitByProductTitle'), 'profits-section-title'));
      const prodWrap = document.createElement('div');
      prodWrap.className = 'profits-table-wrap';
      const prodTable = document.createElement('table');
      prodTable.className = 'profits-table';
      const prodThead = document.createElement('thead');
      const prodTrH = document.createElement('tr');
      prodTrH.append(
        txt('th', t('profitColProduct')),
        txt('th', t('profitColQty'), 'num'),
        txt('th', t('profitColCost'), 'num'),
        txt('th', t('profitColSales'), 'num'),
        txt('th', t('profitColProfit'), 'num')
      );
      prodThead.append(prodTrH);
      prodTable.append(prodThead);
      const prodTbody = document.createElement('tbody');
      const sortedProds = [...byProductMap.values()].sort((a, b) => {
        if (a.tracked !== b.tracked) return a.tracked ? -1 : 1;
        return (b.rev - b.cost) - (a.rev - a.cost);
      });
      for (const pr of sortedProds) {
        const ben = pr.rev - pr.cost;
        const tr = document.createElement('tr');
        if (!pr.tracked) tr.className = 'is-uncosted';
        tr.append(
          txt('td', pr.name),
          txt('td', String(pr.qty), 'num'),
          txt('td', pr.tracked ? money(pr.cost) : '—', 'num profit-muted'),
          txt('td', money(pr.rev), 'num'),
          pr.tracked
            ? txt('td', `${ben >= 0 ? '+' : '-'}${money(Math.abs(ben))}`, `num ${ben >= 0 ? 'profit-pos' : 'profit-neg'}`)
            : txt('td', t('costMissingTag'), 'num profit-muted')
        );
        prodTbody.append(tr);
      }
      prodTable.append(prodTbody);
      prodWrap.append(prodTable);
      profitsTarget.append(prodWrap);

      // Tableau par ticket
      profitsTarget.append(txt('h3', t('profitBySaleTitle'), 'profits-section-title'));
      const saleWrap = document.createElement('div');
      saleWrap.className = 'profits-table-wrap';
      const saleTable = document.createElement('table');
      saleTable.className = 'profits-table';
      const saleThead = document.createElement('thead');
      const saleTrH = document.createElement('tr');
      saleTrH.append(
        txt('th', t('profitColTicket')),
        txt('th', t('profitColQty'), 'num'),
        txt('th', t('profitColCost'), 'num'),
        txt('th', t('profitColSales'), 'num'),
        txt('th', t('profitColProfit'), 'num')
      );
      saleThead.append(saleTrH);
      saleTable.append(saleThead);
      const saleTbody = document.createElement('tbody');
      for (const sr of bySaleRows) {
        const tr = document.createElement('tr');
        if (sr.trackedQty === 0) tr.className = 'is-uncosted';
        const tdMeta = document.createElement('td');
        const modeTag = sr.sale.paymentMethod === 'debt' ? ` · ${t('debtCorsi')}` : '';
        const uncostedNote = sr.uncostedQty > 0 ? ` · ${sr.uncostedQty} ${t('profitExcludedShort')}` : '';
        tdMeta.append(
          txt('strong', `${sr.sale.id}`),
          txt('div', `${saleDate(sr.sale)}${sr.sale.cashierName ? ` · ${sr.sale.cashierName}` : ''}${modeTag}${uncostedNote}`, 'profit-muted')
        );
        tr.append(
          tdMeta,
          txt('td', String(sr.qty), 'num'),
          txt('td', sr.trackedQty > 0 ? money(sr.cost) : '—', 'num profit-muted'),
          txt('td', sr.trackedQty > 0 ? money(sr.rev) : '—', 'num'),
          sr.trackedQty > 0
            ? txt('td', `${sr.profit >= 0 ? '+' : '-'}${money(Math.abs(sr.profit))}`, `num ${sr.profit >= 0 ? 'profit-pos' : 'profit-neg'}`)
            : txt('td', t('costMissingTag'), 'num profit-muted')
        );
        saleTbody.append(tr);
      }
      saleTable.append(saleTbody);
      saleWrap.append(saleTable);
      profitsTarget.append(saleWrap);
    }
  }

  if (creditsTarget) {
    if (!creditSales.length) {
      creditsTarget.append(txt('p', t('noCreditSalesHistory'), 'empty-state'));
    } else {
      const creditSum = creditSales.reduce((s, sale) => s + getEffectiveSaleTotal(sale), 0);
      const summaryBar = document.createElement('div');
      summaryBar.className = 'credit-ledger-summary';
      summaryBar.append(
        txt('span', `${t('creditsListTab')} : ${creditSales.length} ${creditSales.length > 1 ? t('ticketPlural') : t('ticketSingular')}`),
        txt('strong', creditSum > 0 ? `-${money(creditSum)}` : money(0), 'credit-neg-total')
      );
      creditsTarget.append(summaryBar);

      for (const sale of creditSales) {
        const netAmt = getEffectiveSaleTotal(sale);
        const refAmt = getSaleRefundedTotal(sale);
        const clientObj = (data.approvedClients || []).find(c => c.id === sale.clientId);
        const card = document.createElement('article');
        card.className = `credit-ledger-card${sale.status === 'refunded' ? ' is-refunded' : ''}`;

        const left = document.createElement('div');
        left.className = 'credit-ledger-main';
        const titleRow = document.createElement('div');
        titleRow.className = 'credit-ledger-title';
        titleRow.append(
          txt('strong', sale.clientName || (clientObj ? `${clientObj.first_name} ${clientObj.last_name}`.trim() : t('client'))),
          txt('span', t('debtCorsi'), 'badge-debt')
        );
        if (clientObj?.phone) {
          titleRow.append(txt('span', clientObj.phone, 'credit-ledger-phone'));
        }
        if (sale.status === 'refunded') {
          titleRow.append(txt('span', t('refundedBadge'), 'refund-badge'));
        } else if (sale.status === 'partial_refund') {
          titleRow.append(txt('span', t('partialRefundBadge'), 'refund-badge refund-partial-badge'));
        }
        left.append(titleRow);

        const metaRow = document.createElement('div');
        metaRow.className = 'credit-ledger-meta';
        metaRow.append(txt('span', `${t('receiptId')} ${sale.id} · ${saleDate(sale)}`));
        if (sale.cashierName) {
          metaRow.append(txt('span', `${t('cashierNameLabel')}: ${sale.cashierName}`, 'refund-cashier-tag'));
        }
        left.append(metaRow);

        const itemsArr = Array.isArray(sale.items) ? sale.items : [];
        if (itemsArr.length) {
          const chips = document.createElement('div');
          chips.className = 'credit-ledger-items';
          for (const it of itemsArr) {
            chips.append(txt('span', `${it.name} × ${it.quantity}`, 'credit-item-chip'));
          }
          left.append(chips);
        }

        const right = document.createElement('div');
        right.className = 'credit-ledger-amount';
        right.append(
          txt('strong', netAmt > 0 ? `-${money(netAmt)}` : money(0)),
          txt('small', t('creditNotCollectedLabel'))
        );
        if (refAmt > 0) {
          right.append(txt('small', `${t('refundedAmountLabel')}: -${money(refAmt)}`));
        }
        const reprintBtn = txt('button', t('reprint'), 'sale-reprint-btn');
        reprintBtn.type = 'button';
        reprintBtn.addEventListener('click', () => printReceipt(sale));
        right.append(reprintBtn);

        card.append(left, right);
        creditsTarget.append(card);
      }
    }
  }

  if (refundedTarget) {
    if (!refundedEntries.length) {
      refundedTarget.append(txt('p', t('noRefundedProducts'), 'empty-state'));
    } else {
      for (const entry of refundedEntries) {
        const card = document.createElement('article');
        card.className = 'refunded-ledger-card';

        const left = document.createElement('div');
        left.className = 'refunded-ledger-main';
        const titleRow = document.createElement('div');
        titleRow.className = 'refunded-ledger-title';
        titleRow.append(
          txt('strong', `${entry.name} × ${entry.quantity}`),
          txt('span', entry.mode === 'exchange' ? t('exchangeBadge') : t('refundedBadge'), 'refund-badge')
        );
        if (entry.barcode) {
          titleRow.append(txt('span', entry.barcode, 'refunded-ledger-barcode'));
        }
        left.append(titleRow);

        const metaRow = document.createElement('div');
        metaRow.className = 'refunded-ledger-meta';
        metaRow.append(txt('span', `${t('receiptId')} ${entry.saleId} · ${t('soldLabel')}: ${entry.soldAtLabel}`));
        if (entry.returnedAt) {
          metaRow.append(txt('span', `${t('returnedLabel')}: ${formatDateTimeShort(entry.returnedAt)}`, 'refunded-ledger-time'));
        }
        if (entry.refundCashier) {
          metaRow.append(txt('span', `${t('cashierNameLabel')}: ${entry.refundCashier}`, 'refund-cashier-tag'));
        }
        if (entry.reason) {
          metaRow.append(txt('span', entry.reason, 'refunded-ledger-reason'));
        }
        left.append(metaRow);

        const right = document.createElement('div');
        right.className = 'refunded-ledger-amount';
        right.append(txt('strong', `-${money(entry.amount)}`));

        card.append(left, right);
        refundedTarget.append(card);
      }
    }
  }

  // Sous-onglet 1 : Ventes & Remboursements interactifs
  if (!filtered.length) {
    const emptyMsg = barcode
      ? `${t('refundScanHint')} (${catalogProduct ? catalogProduct.name : rawBarcode})`
      : (scopedSales.length ? t('noMatchingSales') : t('emptySales'));
    target.append(txt('p', emptyMsg, 'empty-state'));
    return;
  }

  // Bannière récapitulative dès qu'un code-barres est scanné (heure de vente + statut déjà rendu)
  if (barcode) {
    let totalSold = 0;
    let totalReturned = 0;
    let detectedName = catalogProduct?.name || '';
    const timelineEntries = [];

    for (const sale of filtered) {
      for (const item of (sale.items || [])) {
        if (!itemMatchesScannedCode(item, barcode, catalogProduct)) continue;
        if (!detectedName) detectedName = item.name || item.barcode;
        const qty = Number(item.quantity) || 0;
        const retQty = getItemReturnedQty(sale, item);
        totalSold += qty;
        totalReturned += retQty;
        const lastRetTime = item.lastRefundAt || sale.refund?.timestamp || '';
        timelineEntries.push({
          saleId: sale.id,
          soldAt: saleDate(sale),
          cashier: sale.cashierName || '',
          qty,
          retQty,
          remQty: Math.max(0, qty - retQty),
          lastRetTime: lastRetTime ? formatDateTimeShort(lastRetTime) : ''
        });
      }
    }

    const totalReturnable = Math.max(0, totalSold - totalReturned);
    const summary = document.createElement('div');
    summary.className = 'refund-scan-summary';

    const head = document.createElement('div');
    head.className = 'refund-scan-head';

    const titleWrap = document.createElement('div');
    titleWrap.className = 'refund-scan-title';
    const iconBox = document.createElement('span');
    iconBox.className = 'refund-scan-badge-icon';
    iconBox.innerHTML = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 5v14"/><path d="M8 5v14"/><path d="M12 5v14"/><path d="M17 5v14"/><path d="M21 5v14"/></svg>';
    const titleMeta = document.createElement('div');
    titleMeta.append(
      txt('strong', detectedName || rawBarcode),
      txt('small', `${t('scanSummaryTitle')} · ${catalogProduct?.barcode || rawBarcode}`)
    );
    titleWrap.append(iconBox, titleMeta);

    const kpis = document.createElement('div');
    kpis.className = 'refund-scan-kpis';
    kpis.append(
      txt('span', `${t('soldLabel')}: ${totalSold}`, 'refund-kpi-pill'),
      txt('span', `${t('returnedLabel')}: ${totalReturned}`, 'refund-kpi-pill kpi-returned'),
      txt('span', `${t('returnableLabel')}: ${totalReturnable}`, 'refund-kpi-pill kpi-returnable')
    );

    head.append(titleWrap, kpis);
    summary.append(head);

    if (timelineEntries.length) {
      const timeline = document.createElement('div');
      timeline.className = 'refund-scan-timeline';
      for (const entry of timelineEntries.slice(0, 6)) {
        const line = document.createElement('div');
        line.className = 'refund-timeline-row';
        const cashierPart = entry.cashier ? ` · ${entry.cashier}` : '';
        const leftText = `${t('receiptId')} ${entry.saleId} · ${t('soldLabel')} ${entry.qty}× (${entry.soldAt})${cashierPart}`;
        const stateText = entry.remQty === 0
          ? `${t('returnedLabel')}${entry.lastRetTime ? ` · ${entry.lastRetTime}` : ''}`
          : entry.retQty > 0
            ? `${t('returnedLabel')} ${entry.retQty}/${entry.qty}${entry.lastRetTime ? ` (${entry.lastRetTime})` : ''} · ${entry.remQty} ${t('returnableLabel')}`
            : `${t('returnableLabel')} (${entry.remQty}×)`;
        line.append(
          txt('span', leftText),
          txt('span', stateText, `refund-timeline-state ${entry.remQty === 0 ? 'is-returned' : 'is-available'}`)
        );
        timeline.append(line);
      }
      summary.append(timeline);
    }

    target.append(summary);
  }

  for (const sale of filtered) {
    const row = document.createElement('article');
    const isFullRefund = sale.status === 'refunded';
    const isPartialRefund = sale.status === 'partial_refund';
    const refundMode = sale.refund?.mode || '';
    const refundedAmt = getSaleRefundedTotal(sale);
    const netAmt = getEffectiveSaleTotal(sale);

    row.className = `sale-record refund-record${isFullRefund ? ' refunded' : ''}${barcode ? ' highlight-scan' : ''}`;

    const head = document.createElement('div');
    head.className = 'sale-record-heading';
    head.append(txt('strong', `${t('receiptId')} ${sale.id}`), txt('time', `${t('soldLabel')} : ${saleDate(sale)}`));
    if (sale.cashierName) {
      head.append(txt('span', sale.cashierName, 'refund-cashier-tag'));
    }
    if (sale.paymentMethod === 'debt') {
      head.append(txt('span', `${t('debtCorsi')} · ${sale.clientName || t('client')}`, 'badge-debt'));
    }
    if (isFullRefund) {
      head.append(txt('span', refundMode === 'exchange' ? t('exchangeBadge') : t('refundedBadge'), 'refund-badge'));
    } else if (isPartialRefund) {
      head.append(txt('span', t('partialRefundBadge'), 'refund-badge refund-partial-badge'));
    }
    row.append(head);

    const reasonInput = document.createElement('input');
    reasonInput.type = 'text';
    reasonInput.className = 'refund-reason-input';
    reasonInput.placeholder = t('refundReasonPlaceholder');

    const lines = document.createElement('div');
    lines.className = 'sale-items';
    const saleItems = Array.isArray(sale.items) ? sale.items : [];
    let hasRemainingItems = false;

    saleItems.forEach((item, itemIndex) => {
      const totalQty = Number(item.quantity) || 0;
      const retQty = getItemReturnedQty(sale, item);
      const remQty = Math.max(0, totalQty - retQty);
      if (remQty > 0) hasRemainingItems = true;

      const isMatch = barcode && itemMatchesScannedCode(item, barcode, catalogProduct);
      const itemRow = document.createElement('div');
      itemRow.className = `refund-item-row${isMatch ? ' scan-match' : ''}${remQty === 0 ? ' is-fully-returned' : ''}`;

      const info = document.createElement('div');
      info.className = 'refund-item-info';
      info.append(txt('span', `${item.name} × ${totalQty} — ${money((Number(item.price) || 0) * totalQty)}`, 'refund-item-title'));

      const meta = document.createElement('div');
      meta.className = 'refund-item-meta';
      meta.append(txt('span', `${money(item.price)} / u`));
      if (retQty > 0) {
        const retTime = item.lastRefundAt || sale.refund?.timestamp;
        const retTimeFmt = retTime ? formatDateTimeShort(retTime) : '';
        const statusStr = remQty === 0
          ? `${t('returnedLabel')}${retTimeFmt ? ` · ${retTimeFmt}` : ''}`
          : `${t('returnedLabel')} ${retQty}/${totalQty}${retTimeFmt ? ` · ${retTimeFmt}` : ''}`;
        meta.append(txt('span', statusStr, 'refund-item-status-returned'));
      }
      info.append(meta);
      itemRow.append(info);

      if (!isFullRefund && remQty > 0) {
        const controls = document.createElement('div');
        controls.className = 'refund-item-controls';

        let qtyInput = null;
        if (remQty > 1) {
          const stepper = document.createElement('div');
          stepper.className = 'refund-qty-stepper';

          const minusBtn = document.createElement('button');
          minusBtn.type = 'button';
          minusBtn.className = 'refund-stepper-btn';
          minusBtn.textContent = '−';

          qtyInput = document.createElement('input');
          qtyInput.type = 'number';
          qtyInput.min = '1';
          qtyInput.max = String(remQty);
          qtyInput.value = '1';
          qtyInput.className = 'refund-qty-input';
          qtyInput.setAttribute('aria-label', t('returnItemBtn'));

          const plusBtn = document.createElement('button');
          plusBtn.type = 'button';
          plusBtn.className = 'refund-stepper-btn';
          plusBtn.textContent = '+';

          const clampQty = val => Math.min(remQty, Math.max(1, Math.floor(Number(val) || 1)));
          minusBtn.addEventListener('click', () => {
            qtyInput.value = String(clampQty((Number(qtyInput.value) || 1) - 1));
          });
          plusBtn.addEventListener('click', () => {
            qtyInput.value = String(clampQty((Number(qtyInput.value) || 1) + 1));
          });
          qtyInput.addEventListener('change', () => {
            qtyInput.value = String(clampQty(qtyInput.value));
          });

          stepper.append(minusBtn, qtyInput, plusBtn);
          controls.append(stepper);
        }

        const itemBtn = document.createElement('button');
        itemBtn.type = 'button';
        itemBtn.className = 'refund-item-return-btn';
        itemBtn.append(makeRefundArrowSvg(), txt('span', t('returnItemBtn')));
        itemBtn.addEventListener('click', async () => {
          const requestedQty = qtyInput ? Math.min(remQty, Math.max(1, Math.floor(Number(qtyInput.value) || 1))) : 1;
          const itemAmt = (Number(item.price) || 0) * requestedQty;
          const ok = await customConfirm(
            t('refundConfirmTitle'),
            `${t('returnItemConfirmMessage')}\n\n${item.name} × ${requestedQty} (${money(itemAmt)})`,
            '↺'
          );
          if (!ok) return;
          try {
            await executeRefundAndSync({
              saleId: sale.id,
              mode: 'refund',
              reason: reasonInput.value.trim(),
              cashierId: activeAccount ? activeAccount.id : null,
              cashierName: activeAccount ? `${activeAccount.firstName} ${activeAccount.lastName}`.trim() : '',
              items: [{ itemIndex, barcode: item.barcode, quantity: requestedQty }]
            }, t('refundSuccess'));
          } catch (err) {
            notice(err.message || t('refundAlready'));
          }
        });

        controls.append(itemBtn);
        itemRow.append(controls);
      }

      lines.append(itemRow);
    });
    row.append(lines);

    const totals = document.createElement('div');
    totals.className = 'sale-totals';
    if (sale.paymentMethod === 'debt') {
      totals.append(
        txt('span', `${t('totalDue')}: -${money(netAmt)}`, 'sale-credit-negative'),
        txt('span', t('creditNotCollectedLabel'), 'sale-credit-note')
      );
    } else {
      totals.append(txt('span', `${t('totalDue')}: ${money(sale.total)}`));
    }
    if (refundedAmt > 0) {
      totals.append(txt('span', `${t('refundedAmountLabel')}: -${money(refundedAmt)}`, 'refund-deducted-total'));
      totals.append(txt('span', `${t('netTotalLabel')}: ${money(netAmt)}`, 'refund-net-total'));
    }
    if (sale.paymentMethod !== 'debt') {
      totals.append(txt('span', `${t('amountReceived')}: ${money(sale.received)}`), txt('span', `${t('changeDue')}: ${money(sale.change)}`));
    }
    row.append(totals);

    // Journal détaillé des retours effectués sur ce ticket
    const refundLogs = Array.isArray(sale.refunds) && sale.refunds.length
      ? sale.refunds
      : (sale.refund ? [{ ...sale.refund, amount: refundedAmt }] : []);
    if (refundLogs.length) {
      const logBox = document.createElement('div');
      logBox.className = 'refund-log-list';
      for (const ev of refundLogs) {
        const modeTxt = ev.mode === 'exchange' ? t('exchangeBadge') : t('refundedBadge');
        const dtTxt = ev.timestamp ? formatDateTimeShort(ev.timestamp) : '';
        const byTxt = ev.cashierName ? ` · ${ev.cashierName}` : '';
        const reasonTxt = ev.reason ? ` — ${ev.reason}` : '';
        const amtTxt = Number(ev.amount) > 0 ? ` (-${money(ev.amount)})` : '';
        logBox.append(txt('div', `${modeTxt}${amtTxt} · ${dtTxt}${byTxt}${reasonTxt}`, 'refund-log-line'));
      }
      row.append(logBox);
    }

    const actionsBar = document.createElement('div');
    actionsBar.className = 'sale-record-actions-bar';

    if (!isFullRefund && hasRemainingItems) {
      actionsBar.append(reasonInput);
    }

    const printBtn = txt('button', t('reprint'), 'sale-reprint-btn');
    printBtn.type = 'button';
    printBtn.addEventListener('click', () => printReceipt(sale));
    actionsBar.append(printBtn);

    row.append(actionsBar);
    target.append(row);
  }
}

const renderRefund = renderHistory;

function renderTodayTotal() {
  const key = localDayKey(new Date());
  let totalCash = 0;
  let ticketCount = 0;
  for (const sale of data.history) {
    const date = dateVente(sale);
    if (!Number.isNaN(date.getTime()) && localDayKey(date) === key) {
      if (sale.status !== 'refunded') ticketCount++;
      if (sale.paymentMethod !== 'debt') {
        totalCash += getEffectiveSaleTotal(sale);
      }
    }
  }
  totalCash -= getPriorDayCashRefundsForToday();
  if ($('today-total')) $('today-total').textContent = money(totalCash);
  if ($('today-tickets-count')) {
    $('today-tickets-count').textContent = `${ticketCount} ${ticketCount > 1 ? t('ticketPlural') : t('ticketSingular')}`;
  }
  if ($('topbar-tickets-count')) {
    $('topbar-tickets-count').textContent = String(ticketCount);
  }
}

// Calcul des tranches pour le graphique combiné (Ventes Comptant & Dettes)
function reportBuckets() {
  const mode = $('report-range').value;
  const now = new Date();
  const buckets = [];

  if (mode === 'year') {
    for (let i = 11; i >= 0; i--) {
      const date = new Date(now.getFullYear(), now.getMonth() - i, 1);
      buckets.push({
        key: `${date.getFullYear()}-${date.getMonth()}`,
        label: date.toLocaleDateString(language === 'ar' ? 'ar-DZ' : 'fr-FR', { month: 'short' }),
        cash: 0,
        debt: 0,
        total: 0
      });
    }
  } else if (mode === 'day') {
    for (let i = 23; i >= 0; i--) {
      const date = new Date(now.getFullYear(), now.getMonth(), now.getDate(), now.getHours() - i);
      buckets.push({
        key: `${localDayKey(date)}-${date.getHours()}`,
        label: `${String(date.getHours()).padStart(2, '0')}h`,
        cash: 0,
        debt: 0,
        total: 0
      });
    }
  } else {
    const days = mode === 'week' ? 7 : 30;
    for (let i = days - 1; i >= 0; i--) {
      const date = new Date(now.getFullYear(), now.getMonth(), now.getDate() - i);
      buckets.push({
        key: localDayKey(date),
        label: date.toLocaleDateString(language === 'ar' ? 'ar-DZ' : 'fr-FR', {
          day: 'numeric',
          month: mode === 'week' ? 'short' : undefined
        }),
        cash: 0,
        debt: 0,
        total: 0
      });
    }
  }

  const productCostLookup = new Map(
    (data.products || []).map(p => [String(p.barcode || '').toLowerCase(), Number(p.costPrice) || 0])
  );
  for (const sale of data.history) {
    const date = dateVente(sale);
    if (Number.isNaN(date.getTime())) continue;
    const key = mode === 'year'
      ? `${date.getFullYear()}-${date.getMonth()}`
      : mode === 'day'
      ? `${localDayKey(date)}-${date.getHours()}`
      : localDayKey(date);
    const bucket = buckets.find(item => item.key === key);
    if (bucket) {
      const saleAmount = getEffectiveSaleTotal(sale);
      const saleRefund = getSaleRefundedTotal(sale);
      bucket.total += saleAmount;
      bucket.refunds = (bucket.refunds || 0) + saleRefund;
      if (sale.paymentMethod === 'debt') {
        bucket.debt += saleAmount;
      } else {
        bucket.cash += saleAmount;
      }
      if (sale.status !== 'refunded' && Array.isArray(sale.items)) {
        for (const it of sale.items) {
          const netQty = Math.max(0, (Number(it.quantity) || 0) - getItemReturnedQty(sale, it));
          if (netQty <= 0) continue;
          const unitCost = Number(it.costPrice) > 0
            ? Number(it.costPrice)
            : (productCostLookup.get(String(it.barcode || '').toLowerCase()) || 0);
          if (unitCost > 0) {
            bucket.profit = (bucket.profit || 0) + ((Number(it.price) || 0) - unitCost) * netQty;
          } else {
            bucket.uncostedQty = (bucket.uncostedQty || 0) + netQty;
          }
        }
      }
    }
  }
  return buckets;
}

// Générateur d'analyse intelligente de l'activité commerciale (Arabe et Français)
function genererAnalyseMarche(buckets, range, lang) {
  if (!buckets || !buckets.length) return '';
  const total = buckets.reduce((s, b) => s + b.total, 0);
  const cash = buckets.reduce((s, b) => s + b.cash, 0);
  const debt = buckets.reduce((s, b) => s + b.debt, 0);
  const cashPct = total > 0 ? Math.round((cash / total) * 100) : 100;
  const debtPct = total > 0 ? (100 - cashPct) : 0;

  const activeBuckets = [...buckets].filter(b => b.total > 0);
  const sorted = activeBuckets.slice().sort((a, b) => b.total - a.total);
  const peak = sorted[0];

  if (lang === 'ar') {
    if (total === 0) {
      return 'لا توجد عمليات بيع مسجلة خلال هذه الفترة الزمنية المحددة حتى الآن.';
    }
    let intervalText = '';
    if (range === 'month' && buckets.length >= 20) {
      const p1 = buckets.slice(0, 10).reduce((s, b) => s + b.total, 0);
      const p2 = buckets.slice(10, 20).reduce((s, b) => s + b.total, 0);
      const p3 = buckets.slice(20).reduce((s, b) => s + b.total, 0);
      if (p1 >= p2 && p1 >= p3) {
        intervalText = 'شهدت الأيام الأولى من الشهر (بين 1 و 10) ذروة النشاط التجاري وحركة مبيعات قوية، تلتها وتيرة أكثر اعتدالاً واستقراراً في النصف الثاني من الشهر.';
      } else if (p2 >= p1 && p2 >= p3) {
        intervalText = 'سجلت الفترة من 10 إلى 20 من الشهر أفضل وتيرة مبيعات مع إقبال تجاري مرتفع، في حين اتسمت بقية الأيام بالاستقرار والهدوء النسبي.';
      } else {
        intervalText = 'سجلت نهاية الشهر (بين 20 و 30) نشاطاً تجارياً ملموساً وإقبالاً متزايداً على الشراء مقارنة بالأيام السابقة.';
      }
    } else if (range === 'week') {
      intervalText = peak ? `سجلت ذروة النشاط التجاري لهذا الأسبوع في (${peak.label}) بمجموع مبيعات بلغ ${money(peak.total)}.` : '';
    } else if (range === 'day') {
      intervalText = peak ? `سجلت ذروة الإقبال التجاري اليوم في التوقيت (${peak.label}) بمجموع مبيعات بلغ ${money(peak.total)}.` : '';
    } else {
      intervalText = peak ? `أعلى شهر من حيث المداخيل التجارية كان (${peak.label}) بمجموع ${money(peak.total)}.` : '';
    }

    const debtComment = debtPct > 25
      ? `تنبيه مالي: نسبة مبيعات الكريدي (${debtPct}%) مرتفعة نسبياً، يُنصح بتكثيف تحصيل الديون ومتابعة سداد الزبائن بانتظام.`
      : `الوضع المالي سليم ومتوازن: تم تحصيل ${cashPct}% نقداً مباشرة، مما يوفر سيولة نقدية ممتازة ومستقرة للمتجر.`;

    return `بلغ إجمالي النشاط التجاري خلال هذه الفترة ${money(total)} (منها ${money(cash)} نقداً بنسبة ${cashPct}%، و ${money(debt)} مقيدة في دفتر الديون بنسبة ${debtPct}%).\n${intervalText}\n${debtComment}`;
  } else {
    if (total === 0) {
      return 'Aucune vente enregistrée sur cette période pour le moment.';
    }
    let intervalText = '';
    if (range === 'month' && buckets.length >= 20) {
      const p1 = buckets.slice(0, 10).reduce((s, b) => s + b.total, 0);
      const p2 = buckets.slice(10, 20).reduce((s, b) => s + b.total, 0);
      const p3 = buckets.slice(20).reduce((s, b) => s + b.total, 0);
      if (p1 >= p2 && p1 >= p3) {
        intervalText = 'La période du 1er au 10 du mois a enregistré une excellente dynamique commerciale, suivie d’une stabilisation normale du marché en seconde quinzaine.';
      } else if (p2 >= p1 && p2 >= p3) {
        intervalText = 'La période du 10 au 20 du mois a constitué le pic d’activité commerciale avec le plus fort volume d’achats, tandis que les autres jours ont été plus calmes.';
      } else {
        intervalText = 'La fin du mois (du 20 au 30) a affiché une nette accélération des achats par rapport au début de période.';
      }
    } else if (range === 'week') {
      intervalText = peak ? `Le pic d’activité de la semaine s’est situé le (${peak.label}) avec un total de ${money(peak.total)}.` : '';
    } else if (range === 'day') {
      intervalText = peak ? `L’affluence a été maximale aujourd’hui autour de (${peak.label}) avec ${money(peak.total)} d’achats.` : '';
    } else {
      intervalText = peak ? `Le meilleur mois de l’année a été (${peak.label}) avec un chiffre d’affaires de ${money(peak.total)}.` : '';
    }

    const debtComment = debtPct > 25
      ? `Vigilance trésorerie : la part du crédit client (${debtPct}%) est significative. Il est conseillé de planifier les relances de recouvrement.`
      : `Équilibre financier sain : ${cashPct}% du chiffre d’affaires a été perçu immédiatement au comptant, assurant une trésorerie fluide.`;

    return `Le chiffre d’affaires total de la période s’élève à ${money(total)} (${money(cash)} au comptant, soit ${cashPct}%, et ${money(debt)} en crédit client, soit ${debtPct}%).\n${intervalText}\n${debtComment}`;
  }
}

// Rendu du graphique combiné moderne
function renderReport() {
  const buckets = reportBuckets();
  const totalGlobal = buckets.reduce((sum, b) => sum + b.total, 0);
  const totalCash = buckets.reduce((sum, b) => sum + b.cash, 0);
  const totalDebt = buckets.reduce((sum, b) => sum + b.debt, 0);
  const totalRefunds = buckets.reduce((sum, b) => sum + (b.refunds || 0), 0);
  const totalProfit = buckets.reduce((sum, b) => sum + (b.profit || 0), 0);
  const totalUncosted = buckets.reduce((sum, b) => sum + (b.uncostedQty || 0), 0);

  $('report-total').textContent = money(totalGlobal);
  if ($('report-cash')) $('report-cash').textContent = money(totalCash);
  if ($('report-debt')) $('report-debt').textContent = totalDebt > 0 ? `-${money(totalDebt)}` : money(0);
  if ($('report-refunds')) $('report-refunds').textContent = totalRefunds > 0 ? `-${money(totalRefunds)}` : money(0);
  if ($('report-profit')) {
    $('report-profit').textContent = totalProfit !== 0
      ? `${totalProfit > 0 ? '+' : '-'}${money(Math.abs(totalProfit))}`
      : (totalUncosted > 0 && totalGlobal > 0 ? '—' : money(0));
  }
  const profitNoteEl = $('report-profit-note');
  if (profitNoteEl) {
    if (totalUncosted > 0) {
      profitNoteEl.textContent = `${totalUncosted} ${t('profitExcludedShort')}`;
      profitNoteEl.hidden = false;
    } else {
      profitNoteEl.textContent = '';
      profitNoteEl.hidden = true;
    }
  }

  const container = $('report-chart');
  container.replaceChildren();

  const width = 760;
  const height = 250;
  const pad = { top: 20, right: 18, bottom: 36, left: 48 };
  const max = Math.max(1, ...buckets.map(b => Math.max(b.cash, b.debt, b.total)));
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;

  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', `0 0 ${width} ${height}`);
  svg.setAttribute('role', 'img');
  svg.setAttribute('aria-label', t('salesReport'));

  // Lignes de repère
  for (let step = 0; step <= 3; step++) {
    const yVal = pad.top + (plotH / 3) * step;
    const gridLine = document.createElementNS(svg.namespaceURI, 'line');
    gridLine.setAttribute('x1', pad.left);
    gridLine.setAttribute('x2', width - pad.right);
    gridLine.setAttribute('y1', yVal);
    gridLine.setAttribute('y2', yVal);
    gridLine.setAttribute('stroke', '#f1f5f9');
    gridLine.setAttribute('stroke-width', '1');
    svg.append(gridLine);
  }

  // Axe horizontal
  const axis = document.createElementNS(svg.namespaceURI, 'line');
  axis.setAttribute('x1', pad.left);
  axis.setAttribute('x2', width - pad.right);
  axis.setAttribute('y1', height - pad.bottom);
  axis.setAttribute('y2', height - pad.bottom);
  axis.setAttribute('stroke', '#cbd5e1');
  axis.setAttribute('stroke-width', '1.5');
  svg.append(axis);

  const slotW = plotW / buckets.length;
  const subBarW = Math.max(2, (slotW - 6) / 2);

  buckets.forEach((bucket, i) => {
    const xBase = pad.left + i * slotW;
    const cashH = (bucket.cash / max) * (plotH - 8);
    const debtH = (bucket.debt / max) * (plotH - 8);

    // Barre Comptant (Verte)
    if (cashH > 0 || bucket.total === 0) {
      const rectCash = document.createElementNS(svg.namespaceURI, 'rect');
      rectCash.setAttribute('x', String(xBase + 1));
      rectCash.setAttribute('y', String(height - pad.bottom - Math.max(2, cashH)));
      rectCash.setAttribute('width', String(subBarW));
      rectCash.setAttribute('height', String(Math.max(2, cashH)));
      rectCash.setAttribute('rx', '3');
      rectCash.setAttribute('class', 'chart-bar-cash');
      const titleCash = document.createElementNS(svg.namespaceURI, 'title');
      titleCash.textContent = `${bucket.label} · Comptant: ${money(bucket.cash)}`;
      rectCash.append(titleCash);
      svg.append(rectCash);
    }

    // Barre Dette (Indigo)
    if (debtH > 0) {
      const rectDebt = document.createElementNS(svg.namespaceURI, 'rect');
      rectDebt.setAttribute('x', String(xBase + subBarW + 2));
      rectDebt.setAttribute('y', String(height - pad.bottom - Math.max(2, debtH)));
      rectDebt.setAttribute('width', String(subBarW));
      rectDebt.setAttribute('height', String(Math.max(2, debtH)));
      rectDebt.setAttribute('rx', '3');
      rectDebt.setAttribute('class', 'chart-bar-debt');
      const titleDebt = document.createElementNS(svg.namespaceURI, 'title');
      titleDebt.textContent = `${bucket.label} · Crédit (Dette): ${money(bucket.debt)}`;
      rectDebt.append(titleDebt);
      svg.append(rectDebt);
    }

    // Libellé de l'axe
    if (i % Math.ceil(buckets.length / 7) === 0 || i === buckets.length - 1) {
      const label = document.createElementNS(svg.namespaceURI, 'text');
      label.setAttribute('x', String(xBase + slotW / 2));
      label.setAttribute('y', String(height - 12));
      label.setAttribute('text-anchor', 'middle');
      label.setAttribute('fill', '#64748b');
      label.setAttribute('font-size', '10px');
      label.setAttribute('font-weight', '600');
      label.textContent = bucket.label;
      svg.append(label);
    }
  });

  container.append(svg);

  // Mettre à jour le texte d'analyse intelligente
  const mode = $('report-range').value;
  const analyseEl = $('market-analysis-text');
  if (analyseEl) {
    analyseEl.textContent = genererAnalyseMarche(buckets, mode, language);
  }
}

function fillReceipt(sale) {
  let area = $('receipt-print-area');
  if (!area) {
    area = document.createElement('div');
    area.id = 'receipt-print-area';
    document.body.append(area);
  }
  area.replaceChildren();

  // En-tête élégant du ticket
  const header = document.createElement('div');
  header.className = 'receipt-header';

  const shopNameEl = document.createElement('div');
  shopNameEl.className = 'receipt-shop-name';
  shopNameEl.textContent = (data && data.shopName && data.shopName.trim()) ? data.shopName.trim() : 'MA BOUTIQUE';
  header.append(shopNameEl);

  // Coordonnées de la boutique (Téléphone & Adresse personnalisables)
  if (data && data.shopPhone && data.shopPhone.trim()) {
    const phoneEl = document.createElement('div');
    phoneEl.className = 'receipt-contact';
    phoneEl.textContent = `${language === 'ar' ? 'الهاتف : ' : 'Tél : '}${data.shopPhone.trim()}`;
    header.append(phoneEl);
  }
  if (data && data.shopAddress && data.shopAddress.trim()) {
    const addrEl = document.createElement('div');
    addrEl.className = 'receipt-contact receipt-address';
    addrEl.textContent = data.shopAddress.trim();
    header.append(addrEl);
  }

  area.dir = language === 'ar' ? 'rtl' : 'ltr';

  const dateEl = document.createElement('div');
  dateEl.className = 'receipt-date';
  let dateStr = '';
  try {
    const rawTime = sale.timestamp || sale.date;
    const d = rawTime ? new Date(rawTime) : new Date();
    if (isNaN(d.getTime())) {
      dateStr = sale.date || new Date().toLocaleString(language === 'ar' ? 'ar-DZ' : 'fr-FR');
    } else {
      const datePart = d.toLocaleDateString(language === 'ar' ? 'ar-DZ' : 'fr-FR', { day: '2-digit', month: '2-digit', year: 'numeric' });
      const timePart = d.toLocaleTimeString(language === 'ar' ? 'ar-DZ' : 'fr-FR', { hour: '2-digit', minute: '2-digit' });
      dateStr = language === 'ar' ? `التاريخ : ${datePart}  الوقت : ${timePart}` : `Date : ${datePart}  Heure : ${timePart}`;
    }
  } catch (e) {
    dateStr = sale.date || new Date().toLocaleString(language === 'ar' ? 'ar-DZ' : 'fr-FR');
  }
  dateEl.textContent = dateStr;
  header.append(dateEl);

  const saleIdEl = document.createElement('div');
  saleIdEl.className = 'receipt-sale-id';
  saleIdEl.textContent = `${t('receiptId')} : ${sale.id || '---'}`;
  header.append(saleIdEl);

  if (sale.clientName) {
    const clientEl = document.createElement('div');
    clientEl.className = 'receipt-client-info';
    clientEl.textContent = `${t('client')} : ${sale.clientName}${sale.clientPhone ? ` (${sale.clientPhone})` : ''}`;
    header.append(clientEl);
  }

  const divider1 = document.createElement('div');
  divider1.className = 'receipt-divider';
  area.append(header, divider1);

  // En-tête des colonnes articles
  const itemsHeader = document.createElement('div');
  itemsHeader.className = 'receipt-items-header';
  itemsHeader.innerHTML = language === 'ar'
    ? '<span>السلعة</span><span style="text-align:center;">الكمية</span><span style="text-align:left;">المجموع</span>'
    : '<span>ARTICLE</span><span style="text-align:center;">QTÉ</span><span style="text-align:right;">TOTAL</span>';
  area.append(itemsHeader);

  // Lignes articles
  for (const item of (sale.items || [])) {
    const row = document.createElement('div');
    row.className = 'receipt-line';
    const nameEl = txt('span', item.name || item.barcode || 'Article');
    nameEl.className = 'receipt-item-name';
    const qtyEl = txt('span', `×${item.quantity}`);
    qtyEl.className = 'receipt-item-qty';
    const totalEl = txt('span', money(Number(item.price) * Number(item.quantity)));
    totalEl.className = 'receipt-item-total';
    row.append(nameEl, qtyEl, totalEl);
    area.append(row);
  }

  const divider2 = document.createElement('div');
  divider2.className = 'receipt-divider';
  area.append(divider2);

  // Totaux
  const totalsBox = document.createElement('div');
  totalsBox.className = 'receipt-totals';

  const totalRow = document.createElement('div');
  totalRow.className = 'receipt-total-line';
  totalRow.append(txt('span', t('receiptTotal')), txt('strong', money(sale.total)));
  totalsBox.append(totalRow);

  if (sale.paymentMethod === 'debt' || (sale.received === 0 && sale.change === 0)) {
    const debtRow = document.createElement('div');
    debtRow.className = 'receipt-debt-note';
    debtRow.textContent = language === 'ar' ? '★ شراء بالكريدي (مقيد في الدفتر) ★' : '★ ACHAT À CRÉDIT (INSCRIT AU CARNET) ★';
    totalsBox.append(debtRow);
  } else {
    const recRow = document.createElement('div');
    recRow.className = 'receipt-sub-line';
    recRow.append(txt('span', t('receiptReceived')), txt('span', money(sale.received)));
    const chgRow = document.createElement('div');
    chgRow.className = 'receipt-sub-line';
    chgRow.append(txt('span', t('receiptChange')), txt('span', money(sale.change)));
    totalsBox.append(recRow, chgRow);
  }
  area.append(totalsBox);

  const divider3 = document.createElement('div');
  divider3.className = 'receipt-divider';
  area.append(divider3);

  // Bénédiction spirituelle en rotation cyclique (1 à 5 en boucle)
  const blessing = getNextBlessing();
  const blessingEl = document.createElement('div');
  blessingEl.className = 'receipt-blessing-box';
  blessingEl.textContent = language === 'ar' ? blessing.ar : blessing.fr;
  area.append(blessingEl);

  const footer = document.createElement('div');
  footer.className = 'receipt-footer';
  footer.textContent = language === 'ar' ? 'شكراً لزيارتكم ونسعد بخدمتكم دائماً' : 'Merci de votre visite et à très bientôt !';
  area.append(footer);
}

// Préparation et impression A4 de la Clôture Journalière (Fiche Technique)
function buildZBreakdownTable(fiche) {
  if (Array.isArray(fiche.cashierBreakdown) && fiche.cashierBreakdown.length && !fiche.accountId) {
    const wrap = document.createElement('div');
    wrap.className = 'z-a4-section';
    wrap.append(txt('div', t('accountsListTitle'), 'z-a4-section-title'));

    const table = document.createElement('table');
    table.className = 'z-a4-table';
    const thead = document.createElement('thead');
    const hr = document.createElement('tr');
    hr.append(
      txt('th', t('zColCashier')),
      txt('th', t('zColTickets'), 'z-col-num'),
      txt('th', t('zColSales'), 'z-col-amount'),
      txt('th', t('zColRefunds'), 'z-col-amount'),
      txt('th', t('zColCredits'), 'z-col-amount'),
      txt('th', t('zColDuration'), 'z-col-amount')
    );
    thead.append(hr);
    table.append(thead);

    const tbody = document.createElement('tbody');
    for (const c of fiche.cashierBreakdown) {
      const refVal = Number(c.refundedTotal) || 0;
      const tr = document.createElement('tr');
      tr.append(
        txt('td', c.name || '-'),
        txt('td', String(c.ticketsCount), 'z-col-num z-tabular'),
        txt('td', money(c.salesTotal), 'z-col-amount z-tabular'),
        txt('td', refVal > 0 ? `-${money(refVal)}` : money(0), `z-col-amount z-tabular${refVal > 0 ? ' z-val-negative' : ''}`),
        txt('td', money(c.debtTotal), 'z-col-amount z-tabular'),
        txt('td', formatDurationHMS(c.workedMs), 'z-col-amount z-tabular')
      );
      tbody.append(tr);
    }
    table.append(tbody);
    wrap.append(table);
    return wrap;
  }

  if (Array.isArray(fiche.sessions) && fiche.sessions.length) {
    const wrap = document.createElement('div');
    wrap.className = 'z-a4-section';
    wrap.append(txt('div', t('loginHistoryTitle'), 'z-a4-section-title'));

    const table = document.createElement('table');
    table.className = 'z-a4-table';
    const thead = document.createElement('thead');
    const hr = document.createElement('tr');
    hr.append(
      txt('th', t('zColCashier')),
      txt('th', t('zColTimeIn'), 'z-col-num'),
      txt('th', t('zColTimeOut'), 'z-col-num'),
      txt('th', t('zColDuration'), 'z-col-amount')
    );
    thead.append(hr);
    table.append(thead);

    const tbody = document.createElement('tbody');
    const loc = language === 'ar' ? 'ar-DZ' : 'fr-FR';
    for (const s of fiche.sessions) {
      const inT = new Date(s.loginAt).toLocaleTimeString(loc, { hour: '2-digit', minute: '2-digit' });
      const outT = s.logoutAt ? new Date(s.logoutAt).toLocaleTimeString(loc, { hour: '2-digit', minute: '2-digit' }) : '—';
      const tr = document.createElement('tr');
      tr.append(
        txt('td', s.accountName || '-'),
        txt('td', inT, 'z-col-num z-tabular'),
        txt('td', outT, 'z-col-num z-tabular'),
        txt('td', formatDurationHMS(s.durationMs), 'z-col-amount z-tabular')
      );
      tbody.append(tr);
    }
    table.append(tbody);
    wrap.append(table);
    return wrap;
  }
  return null;
}

function buildZRefundEventsSection(fiche) {
  const events = Array.isArray(fiche?.refundEvents) ? fiche.refundEvents : [];
  if (!events.length) return null;

  const wrap = document.createElement('div');
  wrap.className = 'z-a4-section';
  wrap.append(txt('div', t('zRefundDetailsTitle'), 'z-a4-section-title'));

  const table = document.createElement('table');
  table.className = 'z-a4-table';
  const thead = document.createElement('thead');
  const hr = document.createElement('tr');
  hr.append(
    txt('th', t('zColTime'), 'z-col-num'),
    txt('th', t('zColCashier')),
    txt('th', t('zColReturnedItems')),
    txt('th', t('zColTicketRef'), 'z-col-num'),
    txt('th', t('zColAmount'), 'z-col-amount')
  );
  thead.append(hr);
  table.append(thead);

  const tbody = document.createElement('tbody');
  const loc = language === 'ar' ? 'ar-DZ' : 'fr-FR';
  for (const ev of events) {
    const timeStr = ev.timestamp ? new Date(ev.timestamp).toLocaleTimeString(loc, { hour: '2-digit', minute: '2-digit' }) : '—';
    const itemsLabel = Array.isArray(ev.items) && ev.items.length
      ? ev.items.map(it => `${it.name} ×${it.quantity}`).join(', ')
      : (ev.mode === 'exchange' ? t('exchangeBadge') : t('refundedBadge'));
    const soldTime = ev.soldAt ? new Date(ev.soldAt).toLocaleTimeString(loc, { hour: '2-digit', minute: '2-digit' }) : '';
    const ticketLabel = soldTime ? `#${ev.saleId} (${soldTime})` : `#${ev.saleId}`;
    const tr = document.createElement('tr');
    tr.append(
      txt('td', timeStr, 'z-col-num z-tabular'),
      txt('td', ev.cashierName || ev.soldCashierName || '—'),
      txt('td', ev.reason ? `${itemsLabel} — ${ev.reason}` : itemsLabel),
      txt('td', ticketLabel, 'z-col-num z-tabular'),
      txt('td', `-${money(ev.amount || 0)}`, 'z-col-amount z-tabular z-val-negative')
    );
    tbody.append(tr);
  }
  table.append(tbody);
  wrap.append(table);
  return wrap;
}

function buildZCreditEventsSection(fiche) {
  const events = Array.isArray(fiche?.creditEvents) ? fiche.creditEvents : [];
  if (!events.length) return null;

  const wrap = document.createElement('div');
  wrap.className = 'z-a4-section';
  wrap.append(txt('div', t('zCreditDetailsTitle'), 'z-a4-section-title'));

  const table = document.createElement('table');
  table.className = 'z-a4-table';
  const thead = document.createElement('thead');
  const hr = document.createElement('tr');
  hr.append(
    txt('th', t('zColTime'), 'z-col-num'),
    txt('th', t('zColClient')),
    txt('th', t('zColCashier')),
    txt('th', t('zColItems')),
    txt('th', t('zColAmount'), 'z-col-amount')
  );
  thead.append(hr);
  table.append(thead);

  const tbody = document.createElement('tbody');
  const loc = language === 'ar' ? 'ar-DZ' : 'fr-FR';
  for (const ev of events) {
    const timeStr = ev.timestamp ? new Date(ev.timestamp).toLocaleTimeString(loc, { hour: '2-digit', minute: '2-digit' }) : '—';
    const itemsLabel = Array.isArray(ev.items) && ev.items.length
      ? ev.items.map(it => `${it.name} ×${it.quantity}`).join(', ')
      : '—';
    const tr = document.createElement('tr');
    tr.append(
      txt('td', timeStr, 'z-col-num z-tabular'),
      txt('td', ev.clientName || '—'),
      txt('td', ev.cashierName || '—'),
      txt('td', itemsLabel),
      txt('td', `-${money(ev.amount || 0)}`, 'z-col-amount z-tabular z-val-negative')
    );
    tbody.append(tr);
  }
  table.append(tbody);
  wrap.append(table);
  return wrap;
}

function getZRefCode(fiche) {
  const key = String(fiche?.dateKey || '').replace(/[^0-9]/g, '');
  return `REF: Z-${key || new Date().toISOString().slice(0, 10).replace(/-/g, '')}`;
}

function fillZReceipt(fiche) {
  let area = $('z-print-area');
  if (!area) {
    area = document.createElement('div');
    area.id = 'z-print-area';
    document.body.append(area);
  }
  area.replaceChildren();
  area.dir = language === 'ar' ? 'rtl' : 'ltr';

  const sheet = document.createElement('article');
  sheet.className = 'z-a4-sheet z-a4-print-sheet';

  // En-tête officiel A4
  const letterhead = document.createElement('header');
  letterhead.className = 'z-a4-letterhead';

  const company = document.createElement('div');
  company.className = 'z-a4-company';
  company.append(txt('strong', (data.shopName || 'MA BOUTIQUE').toUpperCase()));
  const contactParts = [data.shopAddress, data.shopPhone ? `Tél : ${data.shopPhone}` : ''].filter(Boolean);
  if (contactParts.length) {
    company.append(txt('span', contactParts.join(' · ')));
  }

  const docInfo = document.createElement('div');
  docInfo.className = 'z-a4-doc-info';
  docInfo.append(
    txt('span', t('zReportTitle'), 'z-a4-doc-type'),
    txt('h2', t('ficheTechniqueSubtitle'))
  );
  const refLine = document.createElement('div');
  refLine.className = 'z-a4-ref-line';
  refLine.append(txt('span', getZRefCode(fiche)), txt('span', '·'), txt('time', `${fiche.dateLisible} · ${fiche.heureLisible}`));
  docInfo.append(refLine);

  letterhead.append(company, docInfo);
  sheet.append(letterhead);

  // Bandeau opérateur / session
  const metaGrid = document.createElement('section');
  metaGrid.className = 'z-a4-meta-grid';
  const makeMetaCell = (label, value, tabular = false) => {
    const cell = document.createElement('div');
    cell.className = 'z-a4-meta-cell';
    cell.append(txt('small', label), txt('strong', value, tabular ? 'z-tabular' : ''));
    return cell;
  };
  metaGrid.append(
    makeMetaCell(t('cashierNameLabel'), fiche.cashierName || t('allCashiers')),
    makeMetaCell(t('workedTimeLabel'), formatDurationHMS(fiche.workedMs), true),
    makeMetaCell(t('todayReceipts'), `${fiche.totalTickets} ${fiche.totalTickets > 1 ? t('ticketPlural') : t('ticketSingular')}`, true)
  );
  sheet.append(metaGrid);

  // Tableau comptable
  const ledgerSection = document.createElement('section');
  ledgerSection.className = 'z-a4-section';
  ledgerSection.append(txt('div', t('zAccountingSummaryTitle'), 'z-a4-section-title'));

  const table = document.createElement('table');
  table.className = 'z-a4-ledger';
  const thead = document.createElement('thead');
  const headRow = document.createElement('tr');
  headRow.append(txt('th', t('zColDesignation')), txt('th', t('zColAmount'), 'z-col-amount'));
  thead.append(headRow);
  table.append(thead);

  const tbody = document.createElement('tbody');
  const addLedgerRow = (label, value, extraClass = '') => {
    const tr = document.createElement('tr');
    const tdVal = document.createElement('td');
    tdVal.className = `z-col-amount z-tabular ${extraClass}`.trim();
    tdVal.append(txt('strong', value));
    tr.append(txt('td', label), tdVal);
    tbody.append(tr);
  };
  addLedgerRow(t('todayRevenue'), money(fiche.caTotal));
  addLedgerRow(t('todayCash'), money(fiche.totalEspeces), 'z-val-positive');
  const creditLbl = (fiche.creditCount || 0) > 0
    ? `${t('debtsGrantedToday')} (${fiche.creditCount})`
    : t('debtsGrantedToday');
  addLedgerRow(creditLbl, fiche.totalDettes > 0 ? `-${money(fiche.totalDettes)}` : money(0), fiche.totalDettes > 0 ? 'z-val-negative' : 'z-val-muted');
  addLedgerRow(t('todayRepayments'), money(fiche.totalVersements));
  if ((fiche.refundsCount || 0) > 0) {
    addLedgerRow(`${t('zRefundsDeductedLabel')} (${fiche.refundsCount})`, `-${money(fiche.totalRefunded)}`, 'z-val-negative');
  }
  table.append(tbody);

  const tfoot = document.createElement('tfoot');
  const netRow = document.createElement('tr');
  netRow.className = 'z-a4-net-row';
  const netVal = document.createElement('td');
  netVal.className = 'z-col-amount z-tabular';
  netVal.append(txt('strong', money(fiche.soldeCaisseEspeces)));
  netRow.append(txt('td', t('todayDrawer')), netVal);
  tfoot.append(netRow);
  table.append(tfoot);

  ledgerSection.append(table);
  sheet.append(ledgerSection);

  // Produit vedette
  if (fiche.topProduit && fiche.topProduit !== '-') {
    const hi = document.createElement('section');
    hi.className = 'z-a4-highlight';
    const hiBody = document.createElement('div');
    hiBody.className = 'z-a4-highlight-body';
    hiBody.append(txt('small', t('topProductLabel')), txt('strong', fiche.topProduit));
    hi.append(hiBody);
    sheet.append(hi);
  }

  // Répartition caissiers / sessions
  const breakdown = buildZBreakdownTable(fiche);
  if (breakdown) {
    sheet.append(breakdown);
  }
  const creditDetails = buildZCreditEventsSection(fiche);
  if (creditDetails) {
    sheet.append(creditDetails);
  }
  const refundDetails = buildZRefundEventsSection(fiche);
  if (refundDetails) {
    sheet.append(refundDetails);
  }

  // Signatures officielles
  const signs = document.createElement('footer');
  signs.className = 'z-a4-signatures';
  const mkSign = label => {
    const box = document.createElement('div');
    box.className = 'z-a4-sign-box';
    const line = document.createElement('div');
    line.className = 'z-a4-sign-line';
    box.append(txt('span', label), line);
    return box;
  };
  signs.append(mkSign(t('zSignCashier')), mkSign(t('zSignManager')));
  sheet.append(signs);

  const docFoot = document.createElement('div');
  docFoot.className = 'z-a4-doc-footer';
  docFoot.textContent = t('zFooterCertified');
  sheet.append(docFoot);

  area.append(sheet);
}

let dernierBilanZ = null;

async function chargerFicheTechniqueDansDialog(accountId = '') {
  const fiche = await window.boutique.getFicheTechnique(accountId);
  dernierBilanZ = fiche;

  const filterSelect = $('fiche-cashier-filter');
  if (filterSelect) {
    const prev = accountId || '';
    filterSelect.replaceChildren();
    const allOpt = document.createElement('option');
    allOpt.value = '';
    allOpt.textContent = t('allCashiers');
    filterSelect.append(allOpt);
    for (const acc of (data.accounts || [])) {
      const opt = document.createElement('option');
      opt.value = acc.id;
      opt.textContent = `${acc.firstName} ${acc.lastName}`.trim();
      filterSelect.append(opt);
    }
    filterSelect.value = prev;
  }

  if ($('z-dialog-shop-name')) $('z-dialog-shop-name').textContent = (data.shopName || 'MA BOUTIQUE').toUpperCase();
  if ($('z-dialog-shop-contact')) {
    const parts = [data.shopAddress, data.shopPhone ? `Tél : ${data.shopPhone}` : ''].filter(Boolean);
    $('z-dialog-shop-contact').textContent = parts.join(' · ');
  }
  if ($('z-dialog-ref')) $('z-dialog-ref').textContent = getZRefCode(fiche);
  $('z-dialog-date').textContent = `${fiche.dateLisible} · ${fiche.heureLisible}`;
  if ($('z-stat-cashier')) $('z-stat-cashier').textContent = fiche.cashierName || t('allCashiers');
  if ($('z-stat-worked')) $('z-stat-worked').textContent = formatDurationHMS(fiche.workedMs);
  $('z-stat-count').textContent = `${fiche.totalTickets} ${fiche.totalTickets > 1 ? t('ticketPlural') : t('ticketSingular')}`;
  $('z-stat-revenue').textContent = money(fiche.caTotal);
  $('z-stat-cash').textContent = money(fiche.totalEspeces);
  if ($('z-stat-debt-label')) {
    $('z-stat-debt-label').textContent = (fiche.creditCount || 0) > 0
      ? `${t('debtsGrantedToday')} (${fiche.creditCount})`
      : t('debtsGrantedToday');
  }
  $('z-stat-debt').textContent = fiche.totalDettes > 0 ? `-${money(fiche.totalDettes)}` : money(0);
  $('z-stat-repayments').textContent = money(fiche.totalVersements);
  const zRefRow = $('z-stat-refunds-row');
  if (zRefRow) {
    const hasRef = (fiche.refundsCount || 0) > 0;
    zRefRow.hidden = !hasRef;
    if (hasRef) {
      if ($('z-stat-refunds-label')) $('z-stat-refunds-label').textContent = `${t('zRefundsDeductedLabel')} (${fiche.refundsCount})`;
      if ($('z-stat-refunds')) $('z-stat-refunds').textContent = `-${money(fiche.totalRefunded)}`;
    }
  }
  $('z-stat-drawer').textContent = money(fiche.soldeCaisseEspeces);
  $('z-stat-top-product').textContent = fiche.topProduit || '-';

  const sessionsBox = $('fiche-sessions-box');
  if (sessionsBox) {
    sessionsBox.replaceChildren();
    const breakdown = buildZBreakdownTable(fiche);
    if (breakdown) {
      sessionsBox.append(breakdown);
    }
    const creditDetails = buildZCreditEventsSection(fiche);
    if (creditDetails) {
      sessionsBox.append(creditDetails);
    }
    const refundDetails = buildZRefundEventsSection(fiche);
    if (refundDetails) {
      sessionsBox.append(refundDetails);
    }
  }
}

async function ouvrirClotureJournee(accountId = '') {
  try {
    const targetId = typeof accountId === 'string' ? accountId : '';
    await chargerFicheTechniqueDansDialog(targetId);
    $('z-report-dialog').showModal();
  } catch (err) {
    notice(err.message || 'Impossible de générer la fiche technique.');
  }
}

$('fiche-cashier-filter')?.addEventListener('change', event => {
  chargerFicheTechniqueDansDialog(event.target.value).catch(err => notice(err.message));
});

async function imprimerTicketZ() {
  if (!dernierBilanZ) return;
  fillZReceipt(dernierBilanZ);
  document.body.classList.add('printing-z-report');
  window.boutique.print().finally(() => {
    document.body.classList.remove('printing-z-report');
  });
}

async function envoyerBilanWhatsApp() {
  if (!dernierBilanZ) return;
  const rawPhone = data.whatsappPhone || '';
  const phoneClean = rawPhone.replace(/[^0-9+]/g, '');
  if (!phoneClean) {
    notice(t('waNotConfigured'));
    return;
  }

  const btn = $('z-whatsapp-btn');
  try {
    // Vérifier si Baileys est connecté
    const status = await window.boutique.getWhatsAppStatus();

    const waLabelEl = btn?.querySelector('[data-i18n="sendWhatsAppBtn"]');
    if (status && status.isConnected) {
      // ✅ Envoi direct via Baileys (sans ouvrir le navigateur)
      if (btn) { btn.disabled = true; if (waLabelEl) waLabelEl.textContent = language === 'ar' ? 'جاري الإرسال...' : 'Envoi en cours...'; }
      try {
        await window.boutique.sendWhatsAppReport(rawPhone);
        notice(language === 'ar' ? 'تم إرسال الحصيلة بنجاح عبر واتساب' : 'Rapport envoyé avec succès sur WhatsApp.');
        $('z-report-dialog').close();
      } finally {
        if (btn) { btn.disabled = false; if (waLabelEl) waLabelEl.textContent = t('sendWhatsAppBtn'); }
      }
    } else {
      // ⚠ Pas encore connecté : fallback wa.me
      const formattedPhone = phoneClean.startsWith('+') ? phoneClean.slice(1) : (phoneClean.startsWith('0') ? '213' + phoneClean.slice(1) : phoneClean);
      const waUrl = `https://wa.me/${formattedPhone}?text=${encodeURIComponent(dernierBilanZ.message || '')}`;
      window.open(waUrl, '_blank');
      notice('واتساب غير مرتبط — افتح الإعدادات > تبويب WhatsApp وامسح الرمز مرة واحدة فقط.');
    }
  } catch (err) {
    notice(err.message || 'خطأ أثناء إرسال الحصيلة عبر واتساب.');
    const waLabelEl = btn?.querySelector('[data-i18n="sendWhatsAppBtn"]');
    if (btn) { btn.disabled = false; if (waLabelEl) waLabelEl.textContent = t('sendWhatsAppBtn'); }
  }
}

async function printReceipt(sale) {
  fillReceipt(sale);
  await window.boutique.print();
}

let productFilterMode = 'all';
let pendingTab = null;
let pendingSettingsTab = null;

function createMiniSvg(paths, size = 14) {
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

function updateProductKpis() {
  const all = data.products || [];
  const totalProducts = all.length;
  const totalUnits = all.reduce((sum, p) => sum + Math.max(0, Number(p.stock) || 0), 0);
  const lowCount = all.filter(p => (Number(p.stock) || 0) <= 5).length;
  const noCostCount = all.filter(p => !(Number(p.costPrice) > 0)).length;
  if ($('metric-products')) $('metric-products').textContent = String(totalProducts);
  if ($('metric-units')) $('metric-units').textContent = String(totalUnits);
  if ($('metric-low')) $('metric-low').textContent = String(lowCount);
  if ($('metric-nocost')) $('metric-nocost').textContent = String(noCostCount);
}
window.updateProductKpis = updateProductKpis;

function setAliasAlert(msg = '') {
  const alertEl = $('product-barcode-match');
  if (!alertEl) return;
  if (!msg) {
    alertEl.textContent = '';
    alertEl.hidden = true;
    return;
  }
  alertEl.textContent = msg;
  alertEl.hidden = false;
}

function collectExtraBarcodes() {
  const stack = $('product-extra-barcodes');
  if (!stack) return [];
  const mainLower = normalizeBarcodeInput($('product-barcode')?.value || '').toLowerCase();
  const seen = new Set(mainLower ? [mainLower] : []);
  const result = [];
  stack.querySelectorAll('.extra-barcode-input').forEach(input => {
    const val = normalizeBarcodeInput(input.value || '');
    if (!val) return;
    const key = val.toLowerCase();
    if (seen.has(key)) return;
    seen.add(key);
    result.push(val);
  });
  return result;
}

function syncExtraBarcodesHidden() {
  if ($('product-barcode-aliases')) {
    $('product-barcode-aliases').value = collectExtraBarcodes().join(', ');
  }
}

function validateExtraBarcodeInput(inputEl) {
  const val = normalizeBarcodeInput(inputEl?.value || '');
  if (!val) {
    setAliasAlert('');
    return;
  }
  const mainCode = normalizeBarcodeInput($('product-barcode')?.value || '');
  if (mainCode && val.toLowerCase() === mainCode.toLowerCase()) {
    setAliasAlert(t('aliasAlreadyAdded'));
    return;
  }
  const otherInputs = [...document.querySelectorAll('#product-extra-barcodes .extra-barcode-input')]
    .filter(el => el !== inputEl);
  if (otherInputs.some(el => normalizeBarcodeInput(el.value || '').toLowerCase() === val.toLowerCase())) {
    setAliasAlert(t('aliasAlreadyAdded'));
    return;
  }
  const existing = (data.products || []).find(p =>
    p.barcode !== editingBarcode && productMatchesCode(p, val.toLowerCase())
  );
  if (existing) {
    setAliasAlert(`${t('aliasUsedByOther')} ${existing.name}`);
    return;
  }
  setAliasAlert('');
}

function addExtraBarcodeRow(value = '', autoFocus = false) {
  const stack = $('product-extra-barcodes');
  if (!stack) return null;
  const row = document.createElement('div');
  row.className = 'extra-barcode-row';

  const input = document.createElement('input');
  input.type = 'text';
  input.className = 'extra-barcode-input';
  input.autocomplete = 'off';
  input.dir = 'ltr';
  input.value = value || '';
  input.placeholder = t('extraBarcodeRowPlaceholder');

  input.addEventListener('input', () => {
    syncExtraBarcodesHidden();
    validateExtraBarcodeInput(input);
  });
  input.addEventListener('keydown', event => {
    if (event.key === 'Enter') {
      event.preventDefault();
      event.stopPropagation();
      validateExtraBarcodeInput(input);
      if (input.value.trim()) {
        const rows = [...stack.querySelectorAll('.extra-barcode-input')];
        if (rows[rows.length - 1] === input) {
          input.blur();
        } else {
          rows[rows.indexOf(input) + 1]?.focus();
        }
      }
    }
  });

  const removeBtn = document.createElement('button');
  removeBtn.type = 'button';
  removeBtn.className = 'extra-barcode-remove';
  removeBtn.title = t('removeExtraBarcodeTitle');
  removeBtn.setAttribute('aria-label', t('removeExtraBarcodeTitle'));
  removeBtn.append(createMiniSvg([{ d: 'M18 6L6 18' }, { d: 'M6 6l12 12' }], 14));
  removeBtn.addEventListener('click', () => {
    row.remove();
    syncExtraBarcodesHidden();
    setAliasAlert('');
  });

  row.append(input, removeBtn);
  stack.append(row);
  syncExtraBarcodesHidden();
  if (autoFocus) {
    requestAnimationFrame(() => input.focus());
  }
  return input;
}

function resetProductExtraBarcodes() {
  const stack = $('product-extra-barcodes');
  if (stack) stack.replaceChildren();
  if ($('product-barcode-aliases')) $('product-barcode-aliases').value = '';
  setAliasAlert('');
}
window.resetProductExtraBarcodes = resetProductExtraBarcodes;

$('product-barcode-add-extra-btn')?.addEventListener('click', () => {
  addExtraBarcodeRow('', true);
});

document.querySelectorAll('#product-filter-bar .pfilter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    productFilterMode = btn.dataset.pfilter || 'all';
    document.querySelectorAll('#product-filter-bar .pfilter-btn').forEach(b => {
      b.classList.toggle('active', b === btn);
    });
    renderProductList();
  });
});

$('metric-nocost-card')?.addEventListener('click', () => {
  productFilterMode = 'nocost';
  document.querySelectorAll('#product-filter-bar .pfilter-btn').forEach(b => {
    b.classList.toggle('active', b.dataset.pfilter === 'nocost');
  });
  renderProductList();
});

function renderProductList() {
  const target = $('product-list');
  if (!target) return;
  target.replaceChildren();
  updateProductKpis();

  const query = ($('admin-product-search')?.value || '').trim().toLocaleLowerCase();
  const list = data.products.filter(p => {
    if (productFilterMode === 'nocost' && Number(p.costPrice) > 0) return false;
    if (productFilterMode === 'low' && (Number(p.stock) || 0) > 5) return false;
    if (!query) return true;
    return (
      p.name.toLocaleLowerCase().includes(query) ||
      p.nameFr.toLocaleLowerCase().includes(query) ||
      p.nameAr.toLocaleLowerCase().includes(query) ||
      p.barcode.toLocaleLowerCase().includes(query) ||
      (Array.isArray(p.barcodes) && p.barcodes.some(b => b.toLocaleLowerCase().includes(query)))
    );
  });

  if (!list.length) {
    const empty = document.createElement('div');
    empty.className = 'inv-empty-state';
    empty.textContent = data.products.length ? t('noMatches') : t('noProducts');
    target.append(empty);
    return;
  }

  for (const p of list) {
    const row = document.createElement('div');
    row.className = 'inventory-row-v2';

    // Colonne produit
    const info = document.createElement('div');
    info.className = 'inv-product-info';
    if (p.image) {
      const img = document.createElement('img');
      img.src = p.image;
      img.alt = p.name;
      img.addEventListener('error', () => img.replaceWith(txt('span', '◇', 'product-placeholder')), { once: true });
      info.append(img);
    } else {
      info.append(txt('span', '◇', 'product-placeholder'));
    }
    const texts = document.createElement('div');
    texts.className = 'inv-product-texts';
    const metaLine = document.createElement('div');
    metaLine.className = 'inv-barcode-meta';
    const codeSpan = txt('small', p.barcode);
    codeSpan.dir = 'ltr';
    metaLine.append(codeSpan);
    if (Array.isArray(p.barcodes) && p.barcodes.length > 1) {
      metaLine.append(txt('span', `${p.barcodes.length} ${t('aliasCountBadge')}`, 'inv-multi-tag'));
    }
    texts.append(txt('strong', p.name), metaLine);
    info.append(texts);

    // Colonne prix (vente + prix d'achat et marge unitaire ou ajout rapide)
    const priceWrap = document.createElement('div');
    priceWrap.className = 'inv-price-wrap';
    priceWrap.append(txt('span', money(p.price), 'inv-price'));
    if (Number(p.costPrice) > 0) {
      const margin = (Number(p.price) || 0) - Number(p.costPrice);
      priceWrap.append(
        txt('small', `${t('costLabelShort')}: ${money(p.costPrice)} · ${margin >= 0 ? '+' : '-'}${money(Math.abs(margin))}`, `inv-cost-sub ${margin >= 0 ? 'is-profit' : 'is-loss'}`)
      );
    } else {
      const addCostBtn = txt('button', t('addCostQuickBtn'), 'inv-add-cost-btn');
      addCostBtn.type = 'button';
      addCostBtn.addEventListener('click', () => openProductDialogForEdit(p, true));
      priceWrap.append(addCostBtn);
    }

    // Colonne stock avec ajustement rapide (-1 / +1)
    const stockControl = document.createElement('div');
    stockControl.className = 'inv-stock-control';

    const decBtn = txt('button', '−', 'inv-stock-btn');
    decBtn.type = 'button';
    decBtn.addEventListener('click', async () => {
      const next = Math.max(0, (Number(p.stock) || 0) - 1);
      try {
        await window.boutique.updateStock(p.barcode, next, adminSession);
        await refreshData();
        renderProductList();
        renderProducts();
      } catch (err) {
        notice(err.message || 'Erreur mise à jour stock.');
      }
    });

    const stockEl = txt('span', p.stock, p.stock <= 5 ? 'inv-stock low' : 'inv-stock');

    const incBtn = txt('button', '+', 'inv-stock-btn');
    incBtn.type = 'button';
    incBtn.addEventListener('click', async () => {
      const next = (Number(p.stock) || 0) + 1;
      try {
        await window.boutique.updateStock(p.barcode, next, adminSession);
        await refreshData();
        renderProductList();
        renderProducts();
      } catch (err) {
        notice(err.message || 'Erreur mise à jour stock.');
      }
    });

    stockControl.append(decBtn, stockEl, incBtn);

    // Colonne actions (icônes SVG propres)
    const actions = document.createElement('div');
    actions.className = 'inv-actions';

    const editBtn = document.createElement('button');
    editBtn.type = 'button';
    editBtn.className = 'btn-edit';
    editBtn.append(
      createMiniSvg([
        { d: 'M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7' },
        { d: 'M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z' }
      ], 13),
      txt('span', t('edit'))
    );
    editBtn.addEventListener('click', () => openProductDialogForEdit(p));

    const dupBtn = document.createElement('button');
    dupBtn.type = 'button';
    dupBtn.className = 'btn-edit btn-icon-only';
    dupBtn.title = t('duplicateBtn');
    dupBtn.setAttribute('aria-label', t('duplicateBtn'));
    dupBtn.append(
      createMiniSvg([
        { tag: 'rect', x: 9, y: 9, width: 13, height: 13, rx: 2, ry: 2 },
        { d: 'M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1' }
      ], 13)
    );
    dupBtn.addEventListener('click', () => {
      editingBarcode = null;
      const dialog = $('product-dialog');
      $('product-form').reset();
      if ($('image-preview')) {
        $('image-preview').replaceChildren();
        $('image-preview').hidden = true;
      }
      resetProductExtraBarcodes();
      $('product-dialog-title').textContent = t('addProductTitle');
      $('product-submit-text').textContent = t('saveProduct');
      $('product-barcode').readOnly = false;
      $('product-barcode').style.opacity = '';
      $('product-barcode').value = '';
      $('product-name-fr').value = p.nameFr || '';
      $('product-name-ar').value = p.nameAr || '';
      $('product-price').value = p.price;
      if ($('product-cost-price')) $('product-cost-price').value = Number(p.costPrice) > 0 ? p.costPrice : '';
      $('product-stock').value = p.stock || '';
      updateMarginPreview('product-price', 'product-cost-price', 'product-margin-preview');
      if (!dialog.open) dialog.showModal();
      $('product-barcode').focus();
    });

    const delBtn = document.createElement('button');
    delBtn.type = 'button';
    delBtn.className = 'btn-delete btn-icon-only';
    delBtn.title = t('deleteProduct');
    delBtn.setAttribute('aria-label', t('deleteProduct'));
    delBtn.append(
      createMiniSvg([
        { tag: 'polyline', points: '3 6 5 6 21 6' },
        { d: 'M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6' },
        { d: 'M10 11v6' },
        { d: 'M14 11v6' }
      ], 13)
    );
    delBtn.addEventListener('click', async () => {
      const ok = await customConfirm(t('deleteProduct'), `${t('confirmDeleteProduct')}\n"${p.name}" (${p.barcode})`);
      if (!ok) return;
      try {
        await window.boutique.deleteProduct(p.barcode, adminSession);
        await refreshData();
        renderProductList();
        renderProducts();
        notice(t('productDeleted'));
      } catch (err) {
        notice(err.message || 'Erreur suppression produit.');
      }
    });

    actions.append(editBtn, dupBtn, delBtn);
    row.append(info, priceWrap, stockControl, actions);
    target.append(row);
  }
}

function updateMarginPreview(priceInputId, costInputId, previewId) {
  const preview = $(previewId);
  if (!preview) return;
  const price = Number($(priceInputId)?.value);
  const rawCost = ($(costInputId)?.value || '').trim();
  const cost = rawCost === '' ? 0 : Number(rawCost);
  if (!Number.isFinite(price) || price <= 0 || rawCost === '' || !Number.isFinite(cost) || cost < 0) {
    preview.hidden = true;
    preview.textContent = '';
    return;
  }
  const diff = price - cost;
  const pct = Math.round((diff / price) * 100);
  preview.classList.toggle('is-loss', diff < 0);
  preview.textContent = `${t('marginUnitLabel')} : ${diff >= 0 ? '+' : '-'}${money(Math.abs(diff))} (${pct}%)`;
  preview.hidden = false;
}

function openQuickAddProductDialog(barcode) {
  const dialog = $('quick-add-product-dialog');
  const form = $('quick-add-product-form');
  if (!dialog || !form) return;
  form.reset();
  if ($('quick-prod-barcode')) $('quick-prod-barcode').value = barcode;
  if ($('quick-prod-name')) $('quick-prod-name').value = '';
  if ($('quick-prod-cost')) $('quick-prod-cost').value = '';
  if ($('quick-prod-price')) $('quick-prod-price').value = '';
  if ($('quick-margin-preview')) {
    $('quick-margin-preview').hidden = true;
    $('quick-margin-preview').textContent = '';
  }
  if (!dialog.open) dialog.showModal();
  requestAnimationFrame(() => $('quick-prod-name')?.focus());
}

// Mode édition produit : pré-remplir le dialog avec les données existantes
let editingBarcode = null;
function openProductDialogForEdit(p, focusCost = false) {
  editingBarcode = p.barcode;
  const dialog = $('product-dialog');
  const form = $('product-form');
  form.reset();
  if ($('image-preview')) {
    $('image-preview').replaceChildren();
    $('image-preview').hidden = true;
  }

  $('product-dialog-title').textContent = t('editProductTitle');
  $('product-submit-text').textContent = t('updateBtn');
  $('product-barcode').value = p.barcode;
  $('product-barcode').readOnly = true;
  $('product-barcode').style.opacity = '0.6';
  $('product-name-fr').value = p.nameFr || p.name || '';
  $('product-name-ar').value = p.nameAr || '';
  $('product-price').value = p.price;
  if ($('product-cost-price')) $('product-cost-price').value = Number(p.costPrice) > 0 ? p.costPrice : '';
  $('product-stock').value = p.stock ?? '';
  updateMarginPreview('product-price', 'product-cost-price', 'product-margin-preview');

  // Afficher chaque code-barres supplémentaire dans son champ dédié sous le code principal
  resetProductExtraBarcodes();
  const extraCodes = Array.isArray(p.barcodes)
    ? p.barcodes.filter(b => b && b.toLowerCase() !== String(p.barcode).toLowerCase())
    : [];
  extraCodes.forEach(code => addExtraBarcodeRow(code, false));

  // Afficher l'image actuelle si elle existe
  if (p.image && $('image-preview')) {
    const preview = $('image-preview');
    const img = document.createElement('img');
    img.src = p.image;
    img.alt = t('currentImage');
    preview.append(img, txt('span', t('currentImage')));
    preview.hidden = false;
  }

  if (!dialog.open) dialog.showModal();
  if (focusCost) {
    requestAnimationFrame(() => $('product-cost-price')?.focus());
  }
}

// Traitement centralisé d'un code-barres scanné ou validé par Entrée
function processBarcodeScan(rawValue, fromSearchInput = false) {
  const normalized = normalizeBarcodeInput(rawValue);
  if (!normalized) return;
  const query = normalized.toLocaleLowerCase();
  const exact = data.products.find(p => productMatchesCode(p, query));
  if (exact) {
    addToCart(exact.barcode);
    $('barcode').value = '';
    renderProducts();
    $('suggestions').hidden = true;
    return;
  }
  if (fromSearchInput) {
    const matches = filteredProducts();
    if (matches.length === 1) {
      addToCart(matches[0].barcode);
      $('barcode').value = '';
      renderProducts();
      $('suggestions').hidden = true;
      return;
    }
    if (matches.length > 1) {
      renderSuggestions(matches);
      return;
    }
  }
  playScanBeep(false);
  notice(t('unknownBarcode'));
  openQuickAddProductDialog(normalized);
}

// Recherche et raccourcis
$('barcode').addEventListener('input', renderProducts);
$('barcode').addEventListener('keydown', event => {
  if (event.key === 'Enter' || event.key === 'Tab') {
    const raw = $('barcode').value.trim();
    if (!raw && event.key === 'Tab') return;
    event.preventDefault();
    processBarcodeScan(raw, true);
  }
});

// Recherche et scan instantané dans Paramètres > Produits
$('admin-product-search')?.addEventListener('input', renderProductList);
$('admin-product-search')?.addEventListener('keydown', event => {
  if (event.key === 'Enter' || event.key === 'Tab') {
    const raw = $('admin-product-search').value.trim();
    if (!raw) return;
    event.preventDefault();
    const norm = normalizeBarcodeInput(raw).toLocaleLowerCase();
    const exact = data.products.find(p => productMatchesCode(p, norm));
    if (exact) {
      playScanBeep(true);
      openProductDialogForEdit(exact);
      $('admin-product-search').value = '';
      renderProductList();
    } else {
      renderProductList();
    }
  }
});

// Empêcher le scanner de soumettre le formulaire produit ou d'écrire dans le nom du produit
$('product-barcode')?.addEventListener('keydown', async event => {
  if (event.key === 'Enter' || event.key === 'Tab') {
    if ($('product-barcode').readOnly) return;
    event.preventDefault();
    const norm = normalizeBarcodeInput($('product-barcode').value);
    $('product-barcode').value = norm;
    if (norm) {
      const existing = data.products.find(p => productMatchesCode(p, norm.toLocaleLowerCase()));
      if (existing && !editingBarcode) {
        playScanBeep(true);
        const open = await customConfirm(t('duplicateBarcodeTitle'), `${t('duplicateBarcodeMessage')}\n\n« ${existing.name} »`, '🔁');
        if (open) openProductDialogForEdit(existing);
        return;
      }
      playScanBeep(true);
    }
    const nextField = language === 'ar' ? $('product-name-ar') : $('product-name-fr');
    nextField?.focus();
  }
});

// Protection anti-mélange : si la douchette scanne alors que le curseur est dans Nom FR ou Nom AR, rediriger vers Code-barres
['product-name-fr', 'product-name-ar'].forEach(fieldId => {
  let burstChars = [];
  let burstLast = 0;
  let burstSnapshot = '';
  $(fieldId)?.addEventListener('keydown', async event => {
    const now = performance.now();
    const isChar = event.key.length === 1 && !event.ctrlKey && !event.altKey && !event.metaKey;
    if (isChar) {
      if (now - burstLast > 45) {
        burstSnapshot = $(fieldId).value;
        burstChars = [event.key];
      } else {
        burstChars.push(event.key);
      }
      burstLast = now;
      return;
    }
    if ((event.key === 'Enter' || event.key === 'Tab') && burstChars.length >= 5 && (now - burstLast) < 120) {
      event.preventDefault();
      $(fieldId).value = burstSnapshot;
      const scanned = normalizeBarcodeInput(burstChars.join(''));
      burstChars = [];
      if (!$('product-barcode').readOnly) {
        $('product-barcode').value = scanned;
        const existing = data.products.find(p => productMatchesCode(p, scanned.toLocaleLowerCase()));
        if (existing && !editingBarcode) {
          const open = await customConfirm(t('duplicateBarcodeTitle'), `${t('duplicateBarcodeMessage')}\n\n« ${existing.name} »`, '🔁');
          if (open) openProductDialogForEdit(existing);
        } else {
          $('product-price')?.focus();
        }
      }
      playScanBeep(true);
      return;
    }
    burstChars = [];
  }, true);
});

document.addEventListener('click', event => {
  if (!event.target.closest('.search-wrap')) $('suggestions').hidden = true;
});

$('received').addEventListener('input', updateChange);

// Bouton Vider le panier
$('clear-cart')?.addEventListener('click', async () => {
  if (!cart.length) return;
  const ok = await customConfirm(t('clearCart'), t('confirmClearCart'), '🗑');
  if (!ok) return;
  cart = [];
  selectedCartBarcode = '';
  $('received').value = '';
  renderCart();
  $('barcode')?.focus();
});

// Boutons d'encaissement rapide (Compte exact, +500, +1000, +2000 DA)
document.addEventListener('click', event => {
  const btn = event.target.closest('.quick-cash-btn');
  if (!btn) return;
  const quick = btn.dataset.quick;
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const input = $('received');
  if (quick === 'exact') {
    input.value = total > 0 ? Math.round(total) : '';
  } else {
    const add = Number(quick) || 0;
    const current = Number(input.value) || 0;
    input.value = Math.round(current + add);
  }
  updateChange();
  input.focus();
});

// Bouton Clôture de journée (Ticket Z) & clic sur la carte Aujourd'hui
$('open-z-report')?.addEventListener('click', ouvrirClotureJournee);
$('topbar-tickets-pill')?.addEventListener('click', () => activateTab('history'));
$('z-close-btn')?.addEventListener('click', () => $('z-report-dialog').close());
$('z-close-head')?.addEventListener('click', () => $('z-report-dialog').close());
$('z-print-btn')?.addEventListener('click', imprimerTicketZ);
$('z-whatsapp-btn')?.addEventListener('click', envoyerBilanWhatsApp);

// Capteur global de douchette (évite de taper dans le vide ou dans "Montant reçu", et empêche "Panier vide" accidentel)
const scannerBuffer = { chars: [], lastTime: 0, receivedSnapshot: null };
document.addEventListener('keydown', event => {
  if (!$('pos').classList.contains('active') || document.querySelector('dialog[open]')) {
    scannerBuffer.chars = [];
    return;
  }

  const target = event.target;
  const targetId = target?.id || '';
  const now = performance.now();
  const isPrintable = event.key.length === 1 && !event.ctrlKey && !event.altKey && !event.metaKey;

  // 1. Protection spéciale si le curseur est dans "Montant reçu" (#received)
  if (targetId === 'received') {
    if (isPrintable) {
      if (now - scannerBuffer.lastTime > 75) {
        scannerBuffer.receivedSnapshot = $('received').value;
        scannerBuffer.chars = [event.key];
      } else {
        scannerBuffer.chars.push(event.key);
      }
      scannerBuffer.lastTime = now;
      if (scannerBuffer.chars.length >= 4) {
        event.preventDefault();
        $('received').value = scannerBuffer.receivedSnapshot ?? '';
        updateChange();
      }
      return;
    }
    if (event.key === 'Enter' || event.key === 'Tab') {
      if (scannerBuffer.chars.length >= 4 && (now - scannerBuffer.lastTime) < 150) {
        event.preventDefault();
        $('received').value = scannerBuffer.receivedSnapshot ?? '';
        updateChange();
        const code = scannerBuffer.chars.join('');
        scannerBuffer.chars = [];
        scannerBuffer.receivedSnapshot = null;
        processBarcodeScan(code, false);
        return;
      }
      scannerBuffer.chars = [];
      scannerBuffer.receivedSnapshot = null;
      if (event.key === 'Enter') {
        event.preventDefault();
        $('pay').click();
      }
      return;
    }
    scannerBuffer.chars = [];
    return;
  }

  // 2. Si le curseur est ailleurs (hors champs de saisie) : capturer la douchette globalement
  const isOtherInput = targetId === 'barcode' || ['INPUT', 'TEXTAREA', 'SELECT'].includes(target?.tagName);
  if (!isOtherInput) {
    if (isPrintable) {
      if (now - scannerBuffer.lastTime > 160) scannerBuffer.chars = [];
      scannerBuffer.chars.push(event.key);
      scannerBuffer.lastTime = now;
      event.preventDefault();
      return;
    }
    if (event.key === 'Enter' || event.key === 'Tab') {
      if (scannerBuffer.chars.length >= 2) {
        event.preventDefault();
        const code = scannerBuffer.chars.join('');
        scannerBuffer.chars = [];
        processBarcodeScan(code, false);
      } else if (event.key === 'Enter' && !target?.closest('button')) {
        // Ne jamais déclencher "Panier vide" si l'utilisateur appuie sur Entrée hors contexte
        event.preventDefault();
        $('barcode')?.focus();
      }
      return;
    }
  }

  // 3. Flèches Haut/Bas pour modifier la quantité du produit sélectionné dans le panier
  if ((event.key === 'ArrowUp' || event.key === 'ArrowDown') && selectedCartBarcode && targetId !== 'received') {
    const item = cart.find(product => product.barcode === selectedCartBarcode);
    if (!item) return;
    event.preventDefault();
    if (event.key === 'ArrowUp') {
      addToCart(item.barcode);
    } else {
      item.quantity--;
      if (item.quantity <= 0) {
        cart = cart.filter(product => product.barcode !== item.barcode);
        selectedCartBarcode = cart[0]?.barcode || '';
      }
      renderCart();
    }
  }

  // 4. Raccourcis + et - pour incrémenter/décrémenter la quantité du produit sélectionné
  //    (sans interférer avec les champs de saisie texte)
  const isEditable = ['INPUT', 'TEXTAREA', 'SELECT'].includes(target?.tagName) || target?.isContentEditable;
  if (!isEditable && (event.key === '+' || event.key === '=' || event.key === '-' || event.key === 'NumpadAdd' || event.key === 'NumpadSubtract')) {
    const targetBarcode = selectedCartBarcode || (cart.length ? cart[cart.length - 1].barcode : '');
    if (!targetBarcode) return;
    const item = cart.find(product => product.barcode === targetBarcode);
    if (!item) return;
    event.preventDefault();
    const isPlus = event.key === '+' || event.key === '=' || event.key === 'NumpadAdd';
    if (isPlus) {
      addToCart(item.barcode);
    } else {
      item.quantity--;
      if (item.quantity <= 0) {
        cart = cart.filter(product => product.barcode !== item.barcode);
        selectedCartBarcode = cart[0]?.barcode || '';
      }
      renderCart();
    }
  }
}, true);

document.querySelectorAll('[data-tab]').forEach(button =>
  button.addEventListener('click', () => activateTab(button.dataset.tab))
);

$('settings-button').addEventListener('click', () => {
  $('pin-input').value = '';
  $('pin-error').textContent = '';
  $('pin-dialog').showModal();
  $('pin-input').focus();
});

$('pin-cancel').addEventListener('click', () => $('pin-dialog').close());

function chargerChampsParametres() {
  if ($('shop-name')) $('shop-name').value = data.shopName || '';
  if ($('shop-phone')) $('shop-phone').value = data.shopPhone || '';
  if ($('shop-address')) $('shop-address').value = data.shopAddress || '';
  if ($('whatsapp-phone')) $('whatsapp-phone').value = data.whatsappPhone || '';
  if ($('whatsapp-interval')) $('whatsapp-interval').value = String(data.whatsappIntervalHours ?? 4);
  if ($('whatsapp-auto-send')) $('whatsapp-auto-send').checked = Boolean(data.whatsappAutoSend);
  if ($('no-printer-mode')) $('no-printer-mode').checked = Boolean(data.noPrinterMode);
  if ($('allow-zero-stock')) $('allow-zero-stock').checked = data.allowZeroStock !== false;
  if ($('scan-beep')) $('scan-beep').checked = data.scanBeep !== false;
  mettreAJourQRCodeWhatsApp();
}

async function savePosOptionToggle(payload) {
  try {
    await window.boutique.saveShopInfo(adminSession, payload);
    Object.assign(data, payload);
    updatePayButtonLabel();
    renderProducts();
    notice(t('saved'));
  } catch (err) {
    chargerChampsParametres();
    notice(err.message || 'Erreur lors de la sauvegarde.');
  }
}

$('no-printer-mode')?.addEventListener('change', event => {
  savePosOptionToggle({ noPrinterMode: event.currentTarget.checked });
});
$('allow-zero-stock')?.addEventListener('change', event => {
  savePosOptionToggle({ allowZeroStock: event.currentTarget.checked });
});
$('scan-beep')?.addEventListener('change', event => {
  savePosOptionToggle({ scanBeep: event.currentTarget.checked });
});

$('export-backup-btn')?.addEventListener('click', async () => {
  try {
    const dump = await window.boutique.exportBackup(adminSession);
    const blob = new Blob([JSON.stringify(dump, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `caisse-sauvegarde-${isoDateKey(new Date())}.json`;
    document.body.append(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    notice(t('saved'));
  } catch (err) {
    notice(err.message || 'Échec exportation sauvegarde.');
  }
});

$('import-backup-btn')?.addEventListener('click', () => {
  $('import-backup-file')?.click();
});

$('import-backup-file')?.addEventListener('change', async event => {
  const file = event.target.files?.[0];
  event.target.value = '';
  if (!file) return;
  try {
    const text = await file.text();
    const backup = JSON.parse(text);
    const ok = await customConfirm(
      t('importBackupBtn'),
      language === 'ar' ? 'هل تريد استعادة هذه النسخة الاحتياطية؟ سيتم حفظ نسخة أمان من البيانات الحالية أولاً.' : 'Voulez-vous restaurer cette sauvegarde ? Une copie de sécurité de vos données actuelles sera conservée automatiquement.'
    );
    if (!ok) return;
    await window.boutique.importBackup(adminSession, backup);
    await refreshData();
    applyLanguage();
    chargerChampsParametres();
    renderProductList();
    notice(t('saved'));
  } catch (err) {
    notice(err.message || 'Fichier de sauvegarde invalide.');
  }
});

$('import-starters-btn')?.addEventListener('click', async () => {
  try {
    const res = await window.boutique.importStarterProducts(adminSession);
    await refreshData();
    renderProductList();
    renderProducts();
    notice(language === 'ar'
      ? `تمت إضافة ${res.added || 0} منتج أساسي.`
      : `${res.added || 0} produit(s) de base ajouté(s).`);
  } catch (err) {
    notice(err.message || 'Erreur lors de l’ajout des produits de base.');
  }
});

$('pin-form').addEventListener('submit', async event => {
  event.preventDefault();
  try {
    const token = await window.boutique.verifyPin($('pin-input').value);
    if (token) {
      adminSession = token;
      $('pin-dialog').close();
      const targetSubTab = pendingSettingsTab || 'tab-boutique';
      pendingSettingsTab = null;
      activateTab('settings');
      chargerChampsParametres();
      activateSettingsTab(targetSubTab);
      renderProductList();
      renderReport();
      window.renderAuditHistory?.();
      window.chargerAdministrationDettes?.();
      window.dispatchEvent(new Event('admin-access'));
    } else {
      $('pin-error').textContent = t('incorrectPassword');
      $('pin-input').select();
    }
  } catch (err) {
    $('pin-error').textContent = err.message || 'Échec de vérification du code PIN.';
  }
});

// Modification du code PIN
$('open-change-pin').addEventListener('click', () => {
  $('old-pin-input').value = '';
  $('new-pin-input').value = '';
  $('change-pin-error').textContent = '';
  $('change-pin-dialog').showModal();
});
$('cancel-change-pin').addEventListener('click', () => $('change-pin-dialog').close());

$('change-pin-form').addEventListener('submit', async event => {
  event.preventDefault();
  const oldPin = $('old-pin-input').value;
  const newPin = $('new-pin-input').value;
  try {
    await window.boutique.changePin(adminSession, oldPin, newPin);
    $('change-pin-dialog').close();
    notice('Code PIN modifié avec succès.');
  } catch (err) {
    $('change-pin-error').textContent = err.message || 'Impossible de mettre à jour le code PIN.';
  }
});

$('language').addEventListener('change', () => {
  language = $('language').value;
  localStorage.setItem('caisse-language', language);
  applyLanguage();
});

// Enregistrement des Coordonnées complètes de la boutique
$('shop-identity-form')?.addEventListener('submit', async event => {
  event.preventDefault();
  const name = $('shop-name').value.trim();
  const phone = $('shop-phone').value.trim();
  const address = $('shop-address').value.trim();
  if (!name) return notice(t('enterShopName'));

  try {
    await window.boutique.saveShopInfo(adminSession, { name, phone, address });
    data.shopName = name;
    data.shopPhone = phone;
    data.shopAddress = address;
    $('shop-title').textContent = name;
    notice(t('saved'));
  } catch (err) {
    notice(err.message || 'Erreur lors de l’enregistrement des coordonnées.');
  }
});

// Polling auto du statut WhatsApp (s'arrête quand connecté ou quand on quitte l'onglet)
let _waPollingTimer = null;

function demarrerPollingWhatsApp() {
  if (_waPollingTimer) return; // déjà en cours
  _waPollingTimer = setInterval(() => {
    const tabActive = document.getElementById('tab-whatsapp')?.classList.contains('active');
    if (!tabActive) {
      arreterPollingWhatsApp();
      return;
    }
    mettreAJourQRCodeWhatsApp();
  }, 3000);
}

function arreterPollingWhatsApp() {
  if (_waPollingTimer) {
    clearInterval(_waPollingTimer);
    _waPollingTimer = null;
  }
}

// Mise à jour de l'affichage du QR Code WhatsApp & aperçu bilingue du rapport
let _lastWaStatus = null;

function renderWaReportPreview(status) {
  const pre = $('wa-report-preview');
  const langSel = $('wa-preview-lang');
  if (!pre) return;
  const chosenLang = langSel?.value || language;
  const text = chosenLang === 'fr' ? (status?.bilanFr || status?.bilanArabe || '') : (status?.bilanArabe || status?.bilanFr || '');
  pre.dir = chosenLang === 'ar' ? 'rtl' : 'ltr';
  pre.textContent = text || t('waPreviewEmpty');
}

$('wa-preview-lang')?.addEventListener('change', () => {
  if (_lastWaStatus) renderWaReportPreview(_lastWaStatus);
});

async function mettreAJourQRCodeWhatsApp() {
  try {
    const status = await window.boutique.getWhatsAppStatus();
    _lastWaStatus = status;
    const qrSection = $('wa-qr-section');
    const qrImg = $('wa-qr-image');
    const banner = $('wa-connection-banner');
    const statusTitle = $('wa-status-title');
    const statusDesc = $('wa-status-desc');
    const statusErr = $('wa-status-error');
    const logoutBtn = $('wa-logout-btn');

    renderWaReportPreview(status);

    if (statusErr) {
      if (status?.lastError && !status.isConnected) {
        statusErr.textContent = status.lastError;
        statusErr.hidden = false;
      } else {
        statusErr.textContent = '';
        statusErr.hidden = true;
      }
    }

    if (status && status.isConnected) {
      if (banner) banner.className = 'wa-status-banner is-connected';
      if (statusTitle) {
        const phone = status.connectedPhone ? ` (${status.connectedPhone})` : '';
        statusTitle.textContent = `${t('waStatusConnected')}${phone}`;
      }
      if (statusDesc) statusDesc.textContent = t('waStatusConnectedDesc');
      if (qrSection) qrSection.hidden = true;
      if (logoutBtn) logoutBtn.hidden = false;
      arreterPollingWhatsApp();
    } else if (status && status.status === 'qr_ready' && status.qrDataUrl) {
      if (banner) banner.className = 'wa-status-banner is-qr';
      if (statusTitle) statusTitle.textContent = t('waStatusQrReady');
      if (statusDesc) statusDesc.textContent = t('waStatusQrReadyDesc');
      if (qrSection) qrSection.hidden = false;
      if (qrImg) qrImg.src = status.qrDataUrl;
      if (logoutBtn) logoutBtn.hidden = true;
      demarrerPollingWhatsApp();
    } else {
      if (banner) banner.className = 'wa-status-banner is-loading';
      if (statusTitle) statusTitle.textContent = status?.lastError ? t('waStatusError') : t('waStatusConnecting');
      if (statusDesc) statusDesc.textContent = t('waStatusConnectingDesc');
      if (qrSection) qrSection.hidden = true;
      if (logoutBtn) logoutBtn.hidden = true;
      demarrerPollingWhatsApp();
    }
  } catch (e) {
    console.error('[WhatsApp UI]', e);
    const banner = $('wa-connection-banner');
    if (banner) banner.className = 'wa-status-banner is-loading';
    if ($('wa-status-title')) $('wa-status-title').textContent = t('waStatusError');
    if ($('wa-status-error')) {
      $('wa-status-error').textContent = e.message || '';
      $('wa-status-error').hidden = !e.message;
    }
  }
}

// Bouton Reconnecter / Actualiser WhatsApp
$('wa-reconnect-btn')?.addEventListener('click', async () => {
  const btn = $('wa-reconnect-btn');
  if (btn) btn.disabled = true;
  try {
    if (typeof window.boutique.reconnectWhatsApp === 'function' && adminSession) {
      await window.boutique.reconnectWhatsApp(adminSession);
    }
    notice(t('waReconnectingNotice'));
    setTimeout(() => mettreAJourQRCodeWhatsApp(), 1200);
    demarrerPollingWhatsApp();
  } catch (err) {
    notice(err.message || t('waStatusError'));
  } finally {
    if (btn) btn.disabled = false;
  }
});

// Bouton Déconnecter WhatsApp
$('wa-logout-btn')?.addEventListener('click', async () => {
  const ok = await customConfirm(t('waDisconnectConfirmTitle'), t('waDisconnectConfirmMsg'));
  if (!ok) return;
  try {
    await window.boutique.logoutWhatsApp(adminSession);
    notice(t('waDisconnectedNotice'));
    setTimeout(() => mettreAJourQRCodeWhatsApp(), 1800);
    demarrerPollingWhatsApp();
  } catch (err) {
    notice(err.message || t('waStatusError'));
  }
});

// Enregistrement de la configuration WhatsApp
$('whatsapp-settings-form')?.addEventListener('submit', async event => {
  event.preventDefault();
  const whatsappPhone = $('whatsapp-phone').value.trim();
  const rawInterval = $('whatsapp-interval').value;
  const whatsappIntervalHours = rawInterval !== '' && Number.isFinite(Number(rawInterval)) ? Number(rawInterval) : 4;
  const whatsappAutoSend = $('whatsapp-auto-send').checked;

  try {
    await window.boutique.saveShopInfo(adminSession, {
      whatsappPhone,
      whatsappIntervalHours,
      whatsappAutoSend
    });
    data.whatsappPhone = whatsappPhone;
    data.whatsappIntervalHours = whatsappIntervalHours;
    data.whatsappAutoSend = whatsappAutoSend;
    await mettreAJourQRCodeWhatsApp();
    notice(t('saved'));
  } catch (err) {
    notice(err.message || t('waStatusError'));
  }
});

// Envoi immédiat du bilan du jour via WhatsApp (dans la langue choisie)
$('test-whatsapp-btn')?.addEventListener('click', async () => {
  const phone = $('whatsapp-phone').value.trim() || data.whatsappPhone;
  if (!phone) return notice(t('waNotConfigured'));
  const lang = $('wa-preview-lang')?.value || language;
  const btn = $('test-whatsapp-btn');
  const labelEl = btn?.querySelector('span');
  const prevLabel = labelEl ? labelEl.textContent : '';
  try {
    const status = await window.boutique.getWhatsAppStatus();
    if (status && status.isConnected) {
      if (btn) btn.disabled = true;
      if (labelEl) labelEl.textContent = t('waSendingLabel');
      try {
        await window.boutique.sendWhatsAppReport(phone, lang);
        notice(t('waSentSuccess'));
      } finally {
        if (btn) btn.disabled = false;
        if (labelEl) labelEl.textContent = prevLabel || t('testWhatsAppBtn');
      }
    } else {
      const bodyText = lang === 'fr' ? (status?.bilanFr || status?.bilanArabe || '') : (status?.bilanArabe || status?.bilanFr || '');
      const cleanDigits = String(phone).replace(/[^\d]/g, '');
      const normalized = cleanDigits.startsWith('213') ? cleanDigits : (cleanDigits.startsWith('0') ? `213${cleanDigits.slice(1)}` : cleanDigits);
      if (bodyText && normalized) {
        const url = `https://wa.me/${normalized}?text=${encodeURIComponent(bodyText)}`;
        const a = document.createElement('a');
        a.href = url;
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
        document.body.append(a);
        a.click();
        a.remove();
        notice(t('waFallbackOpened'));
      } else {
        notice(t('waNotConnectedHint'));
      }
    }
  } catch (e) {
    notice(e.message || t('waStatusError'));
  }
});

// Compression image via canvas (max 400 Ko, max 800px)
async function compressImage(file) {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = ev => {
      const img = new Image();
      img.onload = () => {
        const MAX = 800;
        let w = img.width, h = img.height;
        if (w > MAX || h > MAX) {
          if (w > h) { h = Math.round(h * MAX / w); w = MAX; }
          else { w = Math.round(w * MAX / h); h = MAX; }
        }
        const canvas = document.createElement('canvas');
        canvas.width = w; canvas.height = h;
        canvas.getContext('2d').drawImage(img, 0, 0, w, h);
        // Essayer en WebP d'abord, sinon JPEG
        let dataUrl = canvas.toDataURL('image/webp', 0.82);
        if (!dataUrl.startsWith('data:image/webp')) {
          dataUrl = canvas.toDataURL('image/jpeg', 0.82);
        }
        resolve(dataUrl);
      };
      img.src = ev.target.result;
    };
    reader.readAsDataURL(file);
  });
}

$('product-form').addEventListener('submit', async event => {
  event.preventDefault();
  const barcode = $('product-barcode').value.trim();
  const nameFr = $('product-name-fr').value.trim();
  const nameAr = $('product-name-ar').value.trim();
  const name = language === 'ar' ? (nameAr || nameFr) : (nameFr || nameAr);
  const price = Number($('product-price').value);
  const rawCost = ($('product-cost-price')?.value || '').trim();
  const costPrice = rawCost === '' ? 0 : Number(rawCost);
  const rawStock = ($('product-stock').value || '').trim();
  const stock = rawStock === '' ? 0 : Number(rawStock);
  const isEditing = Boolean(editingBarcode);

  if (!barcode || (!nameFr && !nameAr) || !Number.isFinite(price) || price <= 0 || !Number.isFinite(costPrice) || costPrice < 0 || !Number.isInteger(stock) || stock < 0) {
    return notice(!nameFr && !nameAr ? t('nameRequired') : t('checkProduct'));
  }

  // Rassembler le code principal et tous les codes-barres supplémentaires saisis dans les champs '+'
  const extraBarcodes = collectExtraBarcodes();
  const allCodes = [];
  const seenCodes = new Set();
  for (const raw of [barcode, ...extraBarcodes]) {
    const clean = normalizeBarcodeInput(raw);
    if (!clean) continue;
    const key = clean.toLocaleLowerCase();
    if (seenCodes.has(key)) continue;
    seenCodes.add(key);
    allCodes.push(clean);
  }

  // Détection de doublon (code principal ou alias déjà utilisés par un AUTRE produit)
  for (const code of allCodes) {
    const existing = data.products.find(p =>
      (!isEditing || p.barcode !== editingBarcode) && productMatchesCode(p, code.toLocaleLowerCase())
    );
    if (existing) {
      if (!isEditing) {
        const open = await customConfirm(t('duplicateBarcodeTitle'), `${t('duplicateBarcodeMessage')}\n\n« ${existing.name} »`);
        if (open) {
          editingBarcode = null;
          openProductDialogForEdit(existing);
        }
      } else {
        notice(`${t('aliasUsedByOther')} ${existing.name}`);
      }
      return;
    }
  }

  const file = $('product-image').files[0];
  let image = '';
  if (file) {
    if (file.size > 5000000) return notice(t('imageTooLarge'));
    image = await compressImage(file);
  }

  try {
    const payload = { barcode, name, nameFr, nameAr, price, costPrice, stock, image, barcodes: allCodes };
    if (isEditing) {
      await window.boutique.updateProduct(payload, adminSession);
      notice(t('productUpdated'));
    } else {
      await window.boutique.saveProduct(payload, adminSession);
      notice(t('productSaved'));
    }
  } catch (err) {
    return notice(err.message || 'Erreur lors de l’enregistrement du produit.');
  }

  // Réinitialiser le mode édition & champs codes-barres supplémentaires
  editingBarcode = null;
  $('product-barcode').readOnly = false;
  $('product-barcode').style.opacity = '';
  resetProductExtraBarcodes();
  if ($('product-cost-price')) $('product-cost-price').value = '';
  if ($('product-margin-preview')) {
    $('product-margin-preview').hidden = true;
    $('product-margin-preview').textContent = '';
  }
  $('product-dialog-title').textContent = t('addProductTitle');
  $('product-submit-text').textContent = t('saveProduct');

  await refreshData();
  renderProductList();
  renderProducts();
  $('product-dialog').close();
});

// Écouteurs aperçu marge unitaire en direct + formulaire d'enregistrement rapide
['product-price', 'product-cost-price'].forEach(id => {
  $(id)?.addEventListener('input', () => updateMarginPreview('product-price', 'product-cost-price', 'product-margin-preview'));
});
['quick-prod-price', 'quick-prod-cost'].forEach(id => {
  $(id)?.addEventListener('input', () => updateMarginPreview('quick-prod-price', 'quick-prod-cost', 'quick-margin-preview'));
});
$('close-quick-add')?.addEventListener('click', () => $('quick-add-product-dialog')?.close());
$('cancel-quick-add')?.addEventListener('click', () => $('quick-add-product-dialog')?.close());
$('quick-add-product-form')?.addEventListener('submit', async event => {
  event.preventDefault();
  const barcode = ($('quick-prod-barcode')?.value || '').trim();
  const name = ($('quick-prod-name')?.value || '').trim();
  const rawCost = ($('quick-prod-cost')?.value || '').trim();
  const costPrice = rawCost === '' ? 0 : Number(rawCost);
  const price = Number($('quick-prod-price')?.value);
  if (!barcode || !name || !Number.isFinite(price) || price <= 0 || !Number.isFinite(costPrice) || costPrice < 0) {
    return notice(t('checkProduct'));
  }
  const btn = $('quick-prod-submit');
  if (btn) btn.disabled = true;
  try {
    const res = await window.boutique.quickAddProduct({
      barcode,
      name,
      nameFr: language === 'ar' ? '' : name,
      nameAr: language === 'ar' ? name : '',
      price,
      costPrice,
      stock: 0
    });
    await refreshData();
    renderProducts();
    renderProductList();
    $('quick-add-product-dialog')?.close();
    $('barcode').value = '';
    $('suggestions').hidden = true;
    const savedCode = res?.product?.barcode || barcode;
    addToCart(savedCode);
    notice(t('quickAddSaved'));
  } catch (err) {
    notice(err.message || 'Erreur enregistrement rapide.');
  } finally {
    if (btn) btn.disabled = false;
  }
});

async function validerVenteComptant() {
  if (!cart.length) return notice(t('emptyCartError'));
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const rawReceived = ($('received')?.value || '').trim();
  const received = rawReceived === '' ? 0 : Number(rawReceived);
  // Si aucun montant n'est saisi (vide ou 0), proposer directement l'enregistrement en crédit ("Corsi")
  if ((rawReceived === '' || received === 0) && data.debtEnabled && typeof window.ouvrirCarnetDettes === 'function') {
    window.ouvrirCarnetDettes({ fromEmptyCheckout: true });
    return;
  }
  if (!Number.isFinite(received) || received < total) {
    return notice(t('insufficient'));
  }
  const timestamp = new Date().toISOString();
  const sale = {
    id: `V-${Date.now()}`,
    date: new Date(timestamp).toLocaleString(language === 'ar' ? 'ar-DZ' : 'fr-FR'),
    timestamp,
    items: cart.map(item => ({ ...item })),
    total,
    received,
    change: received - total,
    cashierId: activeAccount ? activeAccount.id : null,
    cashierName: activeAccount ? `${activeAccount.firstName} ${activeAccount.lastName}`.trim() : ''
  };

  try {
    await window.boutique.addSale(sale);
  } catch (err) {
    return notice(err.message || t('checkoutFailure'));
  }

  await refreshData();
  renderHistory();
  renderProducts();
  renderTodayTotal();
  renderReport();
  cart = [];
  $('received').value = '';
  renderCart();
  if (data.noPrinterMode) {
    notice(t('saleSavedNoPrint'));
  } else {
    await printReceipt(sale);
  }
  $('barcode').focus();
}

$('pay').addEventListener('click', validerVenteComptant);

document.querySelectorAll('[data-period]').forEach(button =>
  button.addEventListener('click', () => {
    document.querySelectorAll('[data-period]').forEach(opt => opt.classList.toggle('active', opt === button));
    $('report-range').value = button.dataset.period;
    renderReport();
  })
);

$('report-range').addEventListener('change', renderReport);

// Préparation de la zone d'impression haute définition du rapport avec analyse commerciale
function remplirZoneImpressionRapport(range) {
  let area = $('report-print-area');
  if (!area) {
    area = document.createElement('div');
    area.id = 'report-print-area';
    document.body.append(area);
  }
  area.replaceChildren();
  area.dir = language === 'ar' ? 'rtl' : 'ltr';

  const buckets = reportBuckets();
  const totalGlobal = buckets.reduce((sum, b) => sum + b.total, 0);
  const totalCash = buckets.reduce((sum, b) => sum + b.cash, 0);
  const totalDebt = buckets.reduce((sum, b) => sum + b.debt, 0);
  const analyse = genererAnalyseMarche(buckets, range, language);

  const rangeLabels = {
    day: language === 'ar' ? 'اليوم' : 'Journée en cours',
    week: language === 'ar' ? 'الأسبوع' : 'Semaine en cours',
    month: language === 'ar' ? 'الشهر' : 'Mois en cours',
    year: language === 'ar' ? 'السنة' : 'Année en cours'
  };

  const now = new Date();
  const dateStr = now.toLocaleDateString(language === 'ar' ? 'ar-DZ' : 'fr-FR', {
    day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit'
  });

  // 1. En-tête
  const head = document.createElement('div');
  head.className = 'print-rep-head';
  head.innerHTML = `
    <div class="print-rep-shop">${(data && data.shopName) ? data.shopName : 'BOUTIQUE'}</div>
    <div class="print-rep-title">${language === 'ar' ? 'تقرير المبيعات والنشاط التجاري' : 'Rapport Commercial des Ventes & Crédits'}</div>
    <div class="print-rep-meta">
      <span>${language === 'ar' ? 'الفترة' : 'Période'} : <strong>${rangeLabels[range] || range}</strong></span> ·
      <span>${language === 'ar' ? 'تاريخ التقرير' : 'Édité le'} : ${dateStr}</span>
    </div>
  `;
  area.append(head);

  // 2. Indicateurs clés (KPIs)
  const kpis = document.createElement('div');
  kpis.className = 'print-rep-kpis';
  kpis.innerHTML = `
    <div class="print-rep-kpi">
      <small>${language === 'ar' ? 'إجمالي المداخيل' : 'Chiffre d’affaires total'}</small>
      <strong>${money(totalGlobal)}</strong>
    </div>
    <div class="print-rep-kpi" style="border-color:#059669; color:#059669;">
      <small>${language === 'ar' ? 'المقبوض نقداً' : 'Encaissé (Comptant)'}</small>
      <strong>${money(totalCash)}</strong>
    </div>
    <div class="print-rep-kpi" style="border-color:#4f46e5; color:#4f46e5;">
      <small>${language === 'ar' ? 'المقيد بالكريدي' : 'Inscrit en dette (Crédit)'}</small>
      <strong>${money(totalDebt)}</strong>
    </div>
  `;
  area.append(kpis);

  // 3. Graphique vectoriel
  const chartBox = document.createElement('div');
  chartBox.className = 'print-rep-chart-box';
  const chartClone = $('report-chart').querySelector('svg')?.cloneNode(true);
  if (chartClone) {
    chartClone.style.width = '100%';
    chartClone.style.height = 'auto';
    chartClone.style.maxHeight = '230px';
    chartBox.append(chartClone);
  }
  area.append(chartBox);

  // 4. Analyse intelligente
  const analysisBox = document.createElement('div');
  analysisBox.className = 'print-rep-analysis-box';
  analysisBox.innerHTML = `
    <h4>📊 ${language === 'ar' ? 'التحليل الذكي للأداء وحركة السوق' : 'Analyse intelligente de l’activité commerciale'}</h4>
    <p>${analyse.replace(/\n/g, '<br>')}</p>
  `;
  area.append(analysisBox);

  // 5. Signature et cachet
  const signature = document.createElement('div');
  signature.className = 'print-rep-signature';
  signature.innerHTML = `
    <span>${language === 'ar' ? 'ختم وتوقيع مسيّر المحل :' : 'Cachet et signature du gérant :'}</span>
    <span>${language === 'ar' ? 'وثيقة رسمية صادرة عن النظام' : 'Document officiel généré par le système'}</span>
  `;
  area.append(signature);
}

// Dialogue d'impression du graphique avec sélection de la période (bilingue et centré)
function demanderImpressionGraphique() {
  const modal = document.createElement('dialog');
  modal.className = 'chart-print-dialog custom-modal';
  modal.dir = language === 'ar' ? 'rtl' : 'ltr';
  modal.innerHTML = `
    <div class="confirm-box" style="text-align: inherit; align-items: stretch;">
      <h3 style="margin: 0 0 6px;">${t('printChartReportTitle')}</h3>
      <p style="margin: 0 0 14px; font-size: 13px; color: #64748b;">${t('choosePeriodToPrint')}</p>
      <label style="font-size: 12px; font-weight: 700; margin-bottom: 5px;">${t('chartPeriodLabel')}</label>
      <select id="chart-print-range" style="height: 42px; border: 1.5px solid #e2e8f0; border-radius: 9px; padding: 0 10px; margin: 4px 0 18px; background: #fff; font-size: 14px;">
        <option value="day">${t('day')}</option>
        <option value="week">${t('week')}</option>
        <option value="month">${t('month')}</option>
        <option value="year">${t('year')}</option>
      </select>
      <div class="confirm-actions">
        <button type="button" id="cancel-chart-print">${t('cancel')}</button>
        <button type="button" class="primary" id="confirm-chart-print">${t('confirmPrint')}</button>
      </div>
    </div>
  `;
  document.body.append(modal);
  modal.showModal();
  modal.querySelector('#chart-print-range').value = $('report-range').value;

  modal.querySelector('#cancel-chart-print').addEventListener('click', () => {
    modal.close();
    modal.remove();
  });

  modal.querySelector('#confirm-chart-print').addEventListener('click', async () => {
    const range = modal.querySelector('#chart-print-range').value;
    $('report-range').value = range;
    document.querySelectorAll('[data-period]').forEach(button =>
      button.classList.toggle('active', button.dataset.period === range)
    );
    renderReport();
    modal.close();
    modal.remove();

    remplirZoneImpressionRapport(range);

    document.body.classList.add('printing-report-chart');
    try {
      await window.boutique.print();
    } finally {
      document.body.classList.remove('printing-report-chart');
    }
  });

  modal.addEventListener('close', () => modal.remove(), { once: true });
}

$('print-report')?.addEventListener('click', demanderImpressionGraphique);

// Archives sécurisées administrateur intégrées dans l'onglet tab-historique
function initHistoriqueSecurise() {
  let lastFiltered = [];

  const populateCashiers = () => {
    const sel = $('audit-cashier-filter');
    if (!sel) return;
    const prev = sel.value;
    const names = new Set();
    (data.accounts || []).forEach(a => {
      const n = `${a.firstName || ''} ${a.lastName || ''}`.trim();
      if (n) names.add(n);
    });
    (data.history || []).forEach(s => {
      if (s.cashierName) names.add(String(s.cashierName).trim());
    });
    sel.replaceChildren();
    const allOpt = document.createElement('option');
    allOpt.value = '';
    allOpt.textContent = t('allCashiersOption');
    sel.append(allOpt);
    [...names].sort().forEach(n => {
      const opt = document.createElement('option');
      opt.value = n;
      opt.textContent = n;
      sel.append(opt);
    });
    if ([...names].includes(prev)) sel.value = prev;
  };

  const filtrer = () => {
    populateCashiers();
    const debut = $('audit-from')?.value;
    const fin = $('audit-to')?.value;
    const cashierVal = $('audit-cashier-filter')?.value || '';
    const typeVal = $('audit-type-filter')?.value || 'all';

    const ventes = (data.history || []).filter(vente => {
      const d = dateVente(vente);
      if (Number.isNaN(d.getTime())) return false;
      const jour = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
      if ((debut && jour < debut) || (fin && jour > fin)) return false;
      if (cashierVal && String(vente.cashierName || '').trim() !== cashierVal) return false;
      if (typeVal === 'cash' && vente.paymentMethod === 'debt') return false;
      if (typeVal === 'debt' && vente.paymentMethod !== 'debt') return false;
      if (typeVal === 'refund' && getSaleRefundedTotal(vente) <= 0) return false;
      return true;
    });
    lastFiltered = ventes;

    const totalNet = ventes.reduce((s, v) => s + getEffectiveSaleTotal(v), 0);
    const totalCash = ventes.filter(v => v.paymentMethod !== 'debt').reduce((s, v) => s + getEffectiveSaleTotal(v), 0);
    const totalDebt = ventes.filter(v => v.paymentMethod === 'debt').reduce((s, v) => s + getEffectiveSaleTotal(v), 0);
    const costLookup = new Map((data.products || []).map(p => [String(p.barcode || '').toLowerCase(), Number(p.costPrice) || 0]));
    let trackedProfit = 0;
    let hasTracked = false;
    for (const v of ventes) {
      if (v.status === 'refunded' || !Array.isArray(v.items)) continue;
      for (const it of v.items) {
        const netQty = Math.max(0, (Number(it.quantity) || 0) - getItemReturnedQty(v, it));
        if (netQty <= 0) continue;
        const unitCost = Number(it.costPrice) > 0
          ? Number(it.costPrice)
          : (costLookup.get(String(it.barcode || '').toLowerCase()) || 0);
        if (unitCost > 0) {
          hasTracked = true;
          trackedProfit += ((Number(it.price) || 0) - unitCost) * netQty;
        }
      }
    }

    if ($('audit-total')) $('audit-total').textContent = money(totalNet);
    if ($('audit-cash')) $('audit-cash').textContent = money(totalCash);
    if ($('audit-debt')) $('audit-debt').textContent = totalDebt > 0 ? `-${money(totalDebt)}` : money(0);
    if ($('audit-profit')) {
      $('audit-profit').textContent = hasTracked
        ? `${trackedProfit >= 0 ? '+' : '-'}${money(Math.abs(trackedProfit))}`
        : '—';
    }

    const zone = $('audit-sales');
    if (!zone) return;
    zone.replaceChildren();

    if (!ventes.length) {
      zone.append(txt('p', t('emptyPeriod'), 'empty-state'));
      return;
    }

    for (const vente of ventes) {
      const ligne = document.createElement('article');
      ligne.className = 'audit-record';
      const refundedAmt = getSaleRefundedTotal(vente);
      const netAmt = getEffectiveSaleTotal(vente);

      const titreLigne = document.createElement('div');
      titreLigne.className = 'audit-record-header';
      titreLigne.append(
        txt('strong', `${t('receiptId')} ${vente.id} · ${saleDate(vente)}${vente.cashierName ? ` · ${vente.cashierName}` : ''}`),
        txt('span', vente.paymentMethod === 'debt' ? `${t('debtCorsi')} · ${vente.clientName || t('client')}` : (language === 'ar' ? 'نقداً' : 'Comptant'), vente.paymentMethod === 'debt' ? 'badge-debt' : 'badge-cash')
      );
      if (vente.status === 'refunded') {
        titreLigne.append(txt('span', vente.refund?.mode === 'exchange' ? t('exchangeBadge') : t('refundedBadge'), 'refund-badge'));
      } else if (vente.status === 'partial_refund') {
        titreLigne.append(txt('span', t('partialRefundBadge'), 'refund-badge refund-partial-badge'));
      }
      ligne.append(titreLigne);

      if (Array.isArray(vente.items)) {
        for (const article of vente.items) {
          const retQty = getItemReturnedQty(vente, article);
          const itemTxt = retQty > 0
            ? `${article.name} × ${article.quantity} — ${money(article.price * article.quantity)} (${t('returnedLabel')}: ${retQty})`
            : `${article.name} × ${article.quantity} — ${money(article.price * article.quantity)}`;
          ligne.append(txt('p', itemTxt, 'audit-item-line'));
        }
      }
      const totalLineText = refundedAmt > 0
        ? `${t('netTotalLabel')} : ${money(netAmt)} (${t('totalDue')} ${money(vente.total)} · -${money(refundedAmt)})`
        : `${t('totalDue')} : ${money(vente.total)}`;
      ligne.append(txt('strong', totalLineText, 'audit-record-total'));

      const cancelBtn = document.createElement('button');
      cancelBtn.type = 'button';
      cancelBtn.className = 'cancel-sale-btn';
      cancelBtn.append(
        createMiniSvg([{ tag: 'polyline', points: '1 4 1 10 7 10' }, { d: 'M3.51 15a9 9 0 1 0 2.13-9.36L1 10' }], 13),
        txt('span', t('cancelSaleBtn'))
      );
      cancelBtn.addEventListener('click', async () => {
        const ok = await customConfirm(t('cancelSaleBtn'), `${t('confirmCancelSale')}\n(${vente.id} · ${money(vente.total)})`);
        if (!ok) return;
        try {
          await window.boutique.cancelSale(adminSession, vente.id);
          await refreshData();
          renderHistory();
          renderProducts();
          renderProductList();
          renderTodayTotal();
          renderReport();
          filtrer();
          notice(t('saleCancelledSuccess'));
        } catch (err) {
          notice(err.message || 'Impossible d’annuler cette vente.');
        }
      });
      ligne.append(cancelBtn);
      zone.append(ligne);
    }
  };

  if ($('filter-audit')) $('filter-audit').onclick = filtrer;
  if ($('audit-from')) $('audit-from').onchange = filtrer;
  if ($('audit-to')) $('audit-to').onchange = filtrer;
  if ($('audit-cashier-filter')) $('audit-cashier-filter').onchange = filtrer;
  if ($('audit-type-filter')) $('audit-type-filter').onchange = filtrer;
  if ($('audit-export-csv')) {
    $('audit-export-csv').onclick = () => {
      if (!lastFiltered.length) return notice(t('emptyPeriod'));
      const csvEsc = v => `"${String(v ?? '').replace(/"/g, '""')}"`;
      const header = ['Ticket', 'Date', 'Cashier', 'Type', 'Client', 'GrossTotal', 'Refunded', 'NetTotal'];
      const rows = lastFiltered.map(s => [
        s.id,
        saleDate(s),
        s.cashierName || '',
        s.paymentMethod === 'debt' ? 'debt' : 'cash',
        s.clientName || '',
        Number(s.total) || 0,
        getSaleRefundedTotal(s),
        getEffectiveSaleTotal(s)
      ].map(csvEsc).join(';'));
      const csv = '\uFEFF' + [header.map(csvEsc).join(';'), ...rows].join('\r\n');
      const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `archives-ventes-${new Date().toISOString().slice(0, 10)}.csv`;
      document.body.append(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      notice(t('csvExportedNotice'));
    };
  }
  if ($('print-audit')) {
    $('print-audit').onclick = () => {
      filtrer();
      document.body.classList.add('printing-history');
      window.boutique.print().finally(() => document.body.classList.remove('printing-history'));
    };
  }
  window.renderAuditHistory = filtrer;
}

function activateSettingsTab(tabId) {
  document.querySelectorAll('.stab').forEach(b => b.classList.toggle('active', b.dataset.stab === tabId));
  document.querySelectorAll('.settings-tab-panel').forEach(panel => {
    panel.classList.toggle('active', panel.id === tabId);
  });
  if (tabId === 'tab-boutique') {
    chargerChampsParametres();
    arreterPollingWhatsApp();
  } else if (tabId === 'tab-whatsapp') {
    chargerChampsParametres();
    if ($('wa-preview-lang')) $('wa-preview-lang').value = language;
    mettreAJourQRCodeWhatsApp();
  } else if (tabId === 'tab-dettes') {
    arreterPollingWhatsApp();
    window.chargerAdministrationDettes?.();
  } else if (tabId === 'tab-historique') {
    arreterPollingWhatsApp();
    window.renderAuditHistory?.();
  } else if (tabId === 'tab-rapport') {
    arreterPollingWhatsApp();
    renderReport();
  } else if (tabId === 'tab-produits') {
    arreterPollingWhatsApp();
    renderProductList();
    $('admin-product-search')?.focus();
  } else if (tabId === 'tab-compte') {
    arreterPollingWhatsApp();
    chargerComptesAdmin();
  }
}

function initSettingsTabs() {
  document.querySelectorAll('.stab').forEach(button => {
    button.addEventListener('click', () => {
      activateSettingsTab(button.dataset.stab);
    });
  });
}

// ══════════════════════════════════════════════
// COMPTES, PROFILS, GATE DE CONNEXION & COMPTEUR
// ══════════════════════════════════════════════
let selectedGateAccountId = null;

function renderProfileGate() {
  const listEl = $('profile-gate-list');
  const formEl = $('profile-gate-form');
  if (!listEl) return;
  listEl.replaceChildren();
  const accounts = data.accounts || [];
  if (!accounts.length) return;

  if (!selectedGateAccountId || !accounts.some(a => a.id === selectedGateAccountId)) {
    selectedGateAccountId = accounts[0].id;
  }

  for (const acc of accounts) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `profile-gate-card${selectedGateAccountId === acc.id ? ' selected' : ''}`;
    btn.append(
      txt('span', '👤', 'profile-gate-avatar'),
      txt('strong', `${acc.firstName} ${acc.lastName}`.trim())
    );
    btn.addEventListener('click', () => {
      selectedGateAccountId = acc.id;
      renderProfileGate();
      $('profile-gate-pin')?.focus();
    });
    listEl.append(btn);
  }
  if (formEl) formEl.hidden = false;
}

function openProfileGate() {
  const dialog = $('profile-login-dialog');
  if (!dialog) return;
  if ($('profile-gate-pin')) $('profile-gate-pin').value = '';
  if ($('profile-gate-error')) $('profile-gate-error').textContent = '';
  renderProfileGate();
  if (!dialog.open) dialog.showModal();
  $('profile-gate-pin')?.focus();
}

$('profile-login-dialog')?.addEventListener('cancel', event => {
  event.preventDefault();
});

$('profile-gate-form')?.addEventListener('submit', async event => {
  event.preventDefault();
  if (!selectedGateAccountId) return;
  const pin = $('profile-gate-pin').value;
  $('profile-gate-error').textContent = '';
  try {
    const res = await window.boutique.loginAccount(selectedGateAccountId, pin);
    activeAccount = res.account;
    activeSession = res.session;
    window.activeCashierAccount = activeAccount;
    sessionStorage.setItem('caisse-active-session', JSON.stringify({ account: activeAccount, session: activeSession }));
    $('profile-login-dialog').close();
    historyScope = 'mine';
    startWorkTimer();
    renderHistory();
    renderTodayTotal();
    $('barcode')?.focus();
    notice(`${activeAccount.firstName} ${activeAccount.lastName}`);
  } catch (err) {
    $('profile-gate-error').textContent = err.message || t('incorrectPassword');
    $('profile-gate-pin').select();
  }
});

// Menu Profil Actif
$('topbar-profile-btn')?.addEventListener('click', async () => {
  if (!activeAccount) return;
  $('profile-menu-name').textContent = `${activeAccount.firstName} ${activeAccount.lastName}`.trim();
  $('pm-pin-error').textContent = '';
  $('pm-change-pin-form')?.reset();
  try {
    const act = await window.boutique.getAccountActivity(activeAccount.id);
    $('pm-worked').textContent = formatDurationHMS(act.workedMs);
    $('pm-tickets').textContent = String(act.totalTickets || 0);
    $('pm-sales').textContent = money(act.todaySalesTotal || 0);
    $('pm-debts').textContent = money(act.totalDettes || 0);

    const sesList = $('pm-sessions-list');
    sesList.replaceChildren();
    if (Array.isArray(act.recentSessions) && act.recentSessions.length) {
      sesList.append(txt('h4', t('loginHistoryTitle')));
      for (const s of act.recentSessions.slice(0, 6)) {
        const row = document.createElement('div');
        row.className = 'pm-session-row';
        const dIn = new Date(s.loginAt).toLocaleString(language === 'ar' ? 'ar-DZ' : 'fr-FR', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' });
        const dOut = s.logoutAt ? new Date(s.logoutAt).toLocaleTimeString(language === 'ar' ? 'ar-DZ' : 'fr-FR', { hour: '2-digit', minute: '2-digit' }) : '—';
        row.append(txt('span', `${dIn} → ${dOut}`), txt('strong', formatDurationHMS(s.durationMs || 0)));
        sesList.append(row);
      }
    }
  } catch {}
  $('profile-menu-dialog').showModal();
});

$('profile-menu-close')?.addEventListener('click', () => $('profile-menu-dialog').close());

$('pm-change-pin-form')?.addEventListener('submit', async event => {
  event.preventDefault();
  if (!activeAccount) return;
  $('pm-pin-error').textContent = '';
  try {
    await window.boutique.changeOwnPin(
      activeAccount.id,
      $('pm-old-pin').value,
      $('pm-new-pin').value,
      $('pm-confirm-pin').value
    );
    $('pm-change-pin-form').reset();
    notice(t('saved'));
  } catch (err) {
    $('pm-pin-error').textContent = err.message || 'Erreur';
  }
});

$('pm-print-fiche-btn')?.addEventListener('click', async () => {
  if (!activeAccount) return;
  $('profile-menu-dialog').close();
  await ouvrirClotureJournee(activeAccount.id);
});

$('pm-logout-btn')?.addEventListener('click', async () => {
  if (activeAccount && activeSession) {
    await window.boutique.logoutAccount(activeSession.id, activeAccount.id).catch(() => {});
  }
  activeAccount = null;
  activeSession = null;
  window.activeCashierAccount = null;
  sessionStorage.removeItem('caisse-active-session');
  stopWorkTimer();
  renderHistory();
  renderTodayTotal();
  $('profile-menu-dialog').close();
  if ((data.accounts || []).length > 0) {
    openProfileGate();
  }
});

// Administration des Comptes (Paramètres -> Compte)
async function chargerComptesAdmin() {
  if (!adminSession) return;
  const listEl = $('accounts-admin-list');
  if (!listEl) return;
  try {
    const res = await window.boutique.getAccountsAdmin(adminSession);
    const accounts = res.accounts || [];
    listEl.replaceChildren();
    if (!accounts.length) {
      listEl.append(txt('p', t('noAccountsYet'), 'empty-state'));
      return;
    }
    for (const acc of accounts) {
      const card = document.createElement('article');
      card.className = 'account-admin-card';

      const head = document.createElement('div');
      head.className = 'account-admin-head';
      const titleBox = document.createElement('div');
      titleBox.className = 'account-title-block';
      const nameRow = document.createElement('div');
      nameRow.className = 'account-name-row';
      const dot = document.createElement('span');
      dot.className = `acc-dot${acc.isOnline ? ' is-online' : ''}`;
      nameRow.append(dot, txt('strong', `${acc.firstName} ${acc.lastName}`.trim()));
      titleBox.append(
        nameRow,
        txt('small', acc.isOnline ? t('onlineStatus') : t('offlineStatus'), acc.isOnline ? 'acc-status online' : 'acc-status')
      );

      const statsBox = document.createElement('div');
      statsBox.className = 'account-admin-stats';
      const mkStat = (svgDefs, text) => {
        const chip = document.createElement('span');
        chip.className = 'acc-stat-pill';
        chip.append(createMiniSvg(svgDefs, 13), txt('span', text));
        return chip;
      };
      statsBox.append(
        mkStat([{ tag: 'circle', cx: 12, cy: 12, r: 10 }, { tag: 'polyline', points: '12 6 12 12 16 14' }], formatDurationHMS(acc.todayWorkedMs)),
        mkStat([{ tag: 'path', d: 'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z' }, { tag: 'polyline', points: '14 2 14 8 20 8' }], `${acc.todayTickets}`),
        txt('span', money(acc.todaySalesTotal), 'acc-sales-total')
      );
      head.append(titleBox, statsBox);

      const actions = document.createElement('div');
      actions.className = 'account-admin-actions';

      const ficheBtn = document.createElement('button');
      ficheBtn.type = 'button';
      ficheBtn.className = 'btn-edit';
      ficheBtn.append(
        createMiniSvg([{ tag: 'polyline', points: '6 9 6 2 18 2 18 9' }, { d: 'M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2' }, { tag: 'rect', x: 6, y: 14, width: 12, height: 8 }], 13),
        txt('span', t('printFicheBtn'))
      );
      ficheBtn.addEventListener('click', () => ouvrirClotureJournee(acc.id));

      const resetPinBtn = document.createElement('button');
      resetPinBtn.type = 'button';
      resetPinBtn.className = 'btn-edit';
      resetPinBtn.append(
        createMiniSvg([{ tag: 'rect', x: 3, y: 11, width: 18, height: 11, rx: 2, ry: 2 }, { d: 'M7 11V7a5 5 0 0 1 10 0v4' }], 13),
        txt('span', t('resetPinBtn'))
      );
      resetPinBtn.addEventListener('click', () => {
        const inlineBox = card.querySelector('.acc-reset-pin-box');
        if (inlineBox) {
          inlineBox.hidden = !inlineBox.hidden;
          if (!inlineBox.hidden) inlineBox.querySelector('input')?.focus();
        }
      });

      const delBtn = document.createElement('button');
      delBtn.type = 'button';
      delBtn.className = 'btn-delete';
      delBtn.append(
        createMiniSvg([{ tag: 'polyline', points: '3 6 5 6 21 6' }, { d: 'M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6' }], 13),
        txt('span', t('delete'))
      );
      delBtn.addEventListener('click', async () => {
        const ok = await customConfirm(t('delete'), `${acc.firstName} ${acc.lastName}`);
        if (!ok) return;
        try {
          await window.boutique.deleteAccount(adminSession, acc.id);
          await refreshData();
          chargerComptesAdmin();
          notice(t('accountDeleted'));
        } catch (err) {
          notice(err.message);
        }
      });
      actions.append(ficheBtn, resetPinBtn, delBtn);

      const resetBox = document.createElement('form');
      resetBox.className = 'acc-reset-pin-box';
      resetBox.hidden = true;
      const pinInput = document.createElement('input');
      pinInput.type = 'password';
      pinInput.inputMode = 'numeric';
      pinInput.minLength = 4;
      pinInput.required = true;
      pinInput.placeholder = t('resetPinPrompt');
      const savePinBtn = txt('button', t('updateBtn'), 'primary');
      savePinBtn.type = 'submit';
      resetBox.append(pinInput, savePinBtn);
      resetBox.addEventListener('submit', async ev => {
        ev.preventDefault();
        const newPin = pinInput.value.trim();
        if (newPin.length < 4) return;
        try {
          await window.boutique.resetAccountPin(adminSession, acc.id, newPin);
          pinInput.value = '';
          resetBox.hidden = true;
          notice(t('resetPinSuccess'));
        } catch (err) {
          notice(err.message || t('incorrectPassword'));
        }
      });

      const sesWrap = document.createElement('div');
      sesWrap.className = 'account-sessions-log';
      if (Array.isArray(acc.sessions) && acc.sessions.length) {
        for (const s of acc.sessions.slice(0, 6)) {
          const row = document.createElement('div');
          row.className = 'acc-ses-item';
          const dIn = new Date(s.loginAt).toLocaleString(language === 'ar' ? 'ar-DZ' : 'fr-FR', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' });
          const dOut = s.logoutAt ? new Date(s.logoutAt).toLocaleTimeString(language === 'ar' ? 'ar-DZ' : 'fr-FR', { hour: '2-digit', minute: '2-digit' }) : '—';
          row.append(txt('span', `${dIn} → ${dOut}`), txt('strong', formatDurationHMS(s.durationMs || 0)));
          sesWrap.append(row);
        }
      }

      card.append(head, actions, resetBox, sesWrap);
      listEl.append(card);
    }
  } catch (err) {
    console.error('[Comptes]', err);
  }
}

$('create-account-form')?.addEventListener('submit', async event => {
  event.preventDefault();
  $('acc-form-error').textContent = '';
  const firstName = $('acc-first-name').value.trim();
  const lastName = $('acc-last-name').value.trim();
  const pin = $('acc-pin').value;
  const confirmPin = $('acc-pin-confirm').value;
  try {
    await window.boutique.createAccount(adminSession, { firstName, lastName, pin, confirmPin });
    $('create-account-form').reset();
    await refreshData();
    chargerComptesAdmin();
    notice(t('accountCreated'));
  } catch (err) {
    $('acc-form-error').textContent = err.message || 'Erreur';
  }
});

// ══════════════════════════════════════════════
// LES BONS (GESTIONNAIRE DE COMMANDES & LIVRAISONS)
// ══════════════════════════════════════════════
function makeSvgIcon(pathMarkup, size = 14) {
  const span = document.createElement('span');
  span.innerHTML = `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${pathMarkup}</svg>`;
  return span.firstElementChild;
}

let bonsTypeFilter = 'all';
let bonsComposerMode = 'edit'; // 'edit' | 'preview'
let bonLinesState = [{ name: '', qty: 1, unitPrice: '' }];
let bonAmountManual = false;
let activePreviewBon = null;

function setBonTypeSelection(typeVal) {
  const val = typeVal === 'livraison' ? 'livraison' : 'commande';
  if ($('bon-type-input')) $('bon-type-input').value = val;
  document.querySelectorAll('#bon-type-picker .bons-pick-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.pickType === val);
  });
}

function setBonComposerMode(mode) {
  bonsComposerMode = mode === 'preview' ? 'preview' : 'edit';
  document.querySelectorAll('#bons-mode-switch .bons-mode-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.bmode === bonsComposerMode);
  });
  if ($('bon-form')) $('bon-form').hidden = bonsComposerMode !== 'edit';
  if ($('bon-preview-pane')) $('bon-preview-pane').hidden = bonsComposerMode !== 'preview';
  if (bonsComposerMode === 'preview') {
    renderBonDocumentSheet(activePreviewBon || collectBonDraftFromForm(), $('bon-preview-sheet'));
  }
}

function populateBonProductDatalist() {
  const dl = $('bons-product-datalist');
  if (!dl) return;
  dl.replaceChildren();
  for (const p of (data.products || []).slice(0, 250)) {
    const opt = document.createElement('option');
    opt.value = p.name || p.nameFr || p.nameAr || p.barcode;
    dl.append(opt);
  }
}

function recalculateBonTotalFromLines() {
  if (bonAmountManual) return;
  const total = bonLinesState.reduce((sum, l) => {
    const q = Math.max(0, Number(l.qty) || 0);
    const up = Math.max(0, Number(l.unitPrice) || 0);
    return sum + q * up;
  }, 0);
  if ($('bon-amount')) {
    $('bon-amount').value = total > 0 ? String(Math.round(total)) : '';
  }
}

function renderBonLinesEditor() {
  const container = $('bon-lines-container');
  if (!container) return;
  container.replaceChildren();
  populateBonProductDatalist();

  bonLinesState.forEach((line, idx) => {
    const row = document.createElement('div');
    row.className = 'bon-line-row';

    const nameInput = document.createElement('input');
    nameInput.type = 'text';
    nameInput.className = 'bon-line-name';
    nameInput.setAttribute('list', 'bons-product-datalist');
    nameInput.placeholder = t('bonLineItemPlaceholder');
    nameInput.value = line.name || '';
    nameInput.addEventListener('input', () => {
      bonLinesState[idx].name = nameInput.value;
      // Auto-fill unit price from catalog match when empty
      const match = (data.products || []).find(p =>
        (p.name || '').toLowerCase() === nameInput.value.trim().toLowerCase() ||
        (p.nameFr || '').toLowerCase() === nameInput.value.trim().toLowerCase()
      );
      if (match && !bonLinesState[idx].unitPrice) {
        bonLinesState[idx].unitPrice = match.price;
        priceInput.value = String(match.price);
        subEl.textContent = money((Number(bonLinesState[idx].qty) || 1) * match.price);
        recalculateBonTotalFromLines();
      }
    });

    const qtyInput = document.createElement('input');
    qtyInput.type = 'number';
    qtyInput.min = '1';
    qtyInput.step = '1';
    qtyInput.className = 'bon-line-qty';
    qtyInput.placeholder = t('bonLineQtyPlaceholder');
    qtyInput.value = String(line.qty || 1);
    qtyInput.addEventListener('input', () => {
      bonLinesState[idx].qty = Math.max(1, Number(qtyInput.value) || 1);
      const st = bonLinesState[idx].qty * (Number(bonLinesState[idx].unitPrice) || 0);
      subEl.textContent = st > 0 ? money(st) : '—';
      recalculateBonTotalFromLines();
    });

    const priceInput = document.createElement('input');
    priceInput.type = 'number';
    priceInput.min = '0';
    priceInput.step = '1';
    priceInput.className = 'bon-line-price';
    priceInput.placeholder = t('bonLinePricePlaceholder');
    priceInput.value = line.unitPrice !== '' && line.unitPrice !== undefined ? String(line.unitPrice) : '';
    priceInput.addEventListener('input', () => {
      bonLinesState[idx].unitPrice = priceInput.value === '' ? '' : Math.max(0, Number(priceInput.value) || 0);
      const st = (Number(bonLinesState[idx].qty) || 1) * (Number(bonLinesState[idx].unitPrice) || 0);
      subEl.textContent = st > 0 ? money(st) : '—';
      recalculateBonTotalFromLines();
    });

    const initSub = (Number(line.qty) || 1) * (Number(line.unitPrice) || 0);
    const subEl = txt('span', initSub > 0 ? money(initSub) : '—', 'bon-line-sub');

    const removeBtn = document.createElement('button');
    removeBtn.type = 'button';
    removeBtn.className = 'bon-line-remove';
    removeBtn.setAttribute('aria-label', t('remove'));
    removeBtn.append(makeSvgIcon('<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>', 13));
    removeBtn.addEventListener('click', () => {
      if (bonLinesState.length <= 1) {
        bonLinesState = [{ name: '', qty: 1, unitPrice: '' }];
      } else {
        bonLinesState.splice(idx, 1);
      }
      renderBonLinesEditor();
      recalculateBonTotalFromLines();
    });

    row.append(nameInput, qtyInput, priceInput, subEl, removeBtn);
    container.append(row);
  });
}

function collectBonDraftFromForm() {
  const cleanLines = bonLinesState
    .map(l => ({
      name: String(l.name || '').trim(),
      qty: Math.max(1, Number(l.qty) || 1),
      unitPrice: Math.max(0, Number(l.unitPrice) || 0)
    }))
    .filter(l => l.name);
  return {
    id: $('bon-edit-id')?.value || '',
    type: $('bon-type-input')?.value || 'commande',
    status: $('bon-status-input')?.value || 'pending',
    supplier: $('bon-supplier')?.value.trim() || '',
    voucherNumber: $('bon-voucher-num')?.value.trim() || 'B-APERCU',
    orderNumber: $('bon-order-num')?.value.trim() || '',
    date: $('bon-date')?.value || isoDateKey(new Date()),
    amount: $('bon-amount')?.value !== '' ? Number($('bon-amount').value) : null,
    lines: cleanLines,
    itemsText: cleanLines.map(l => `${l.qty}x ${l.name}`).join(', '),
    notes: $('bon-notes')?.value.trim() || '',
    createdBy: activeAccount ? `${activeAccount.firstName} ${activeAccount.lastName}`.trim() : ''
  };
}

function bonStatusMeta(status) {
  if (status === 'received') return { cls: 'is-received', label: t('bonStatusReceived'), next: 'paid' };
  if (status === 'paid') return { cls: 'is-paid', label: t('bonStatusPaid'), next: 'pending' };
  return { cls: 'is-pending', label: t('bonStatusPending'), next: 'received' };
}

function resetBonFormState() {
  $('bon-form')?.reset();
  if ($('bon-edit-id')) $('bon-edit-id').value = '';
  if ($('bon-date')) $('bon-date').value = isoDateKey(new Date());
  if ($('bon-status-input')) $('bon-status-input').value = 'pending';
  if ($('bon-form-title')) $('bon-form-title').textContent = t('newBonTitle');
  setBonTypeSelection('commande');
  bonLinesState = [{ name: '', qty: 1, unitPrice: '' }];
  bonAmountManual = false;
  activePreviewBon = null;
  renderBonLinesEditor();
  setBonComposerMode('edit');
  document.querySelectorAll('.bon-card.is-editing').forEach(el => el.classList.remove('is-editing'));
}

function loadBonIntoEditor(bon, targetMode = 'edit') {
  activePreviewBon = bon;
  if ($('bon-edit-id')) $('bon-edit-id').value = bon.id || '';
  setBonTypeSelection(bon.type || 'commande');
  if ($('bon-status-input')) $('bon-status-input').value = bon.status || 'pending';
  if ($('bon-supplier')) $('bon-supplier').value = bon.supplier || '';
  if ($('bon-voucher-num')) $('bon-voucher-num').value = bon.voucherNumber || '';
  if ($('bon-order-num')) $('bon-order-num').value = bon.orderNumber || '';
  if ($('bon-date')) $('bon-date').value = bon.date || isoDateKey(new Date());
  if ($('bon-amount')) $('bon-amount').value = bon.amount !== null && bon.amount !== undefined ? bon.amount : '';
  if ($('bon-notes')) $('bon-notes').value = bon.notes || '';
  if ($('bon-form-title')) $('bon-form-title').textContent = t('editBonTitle');

  if (Array.isArray(bon.lines) && bon.lines.length) {
    bonLinesState = bon.lines.map(l => ({ name: l.name || '', qty: Number(l.qty) || 1, unitPrice: l.unitPrice || '' }));
    bonAmountManual = false;
  } else if (bon.itemsText) {
    bonLinesState = [{ name: bon.itemsText, qty: 1, unitPrice: bon.amount || '' }];
    bonAmountManual = Boolean(bon.amount);
  } else {
    bonLinesState = [{ name: '', qty: 1, unitPrice: '' }];
    bonAmountManual = Boolean(bon.amount);
  }
  renderBonLinesEditor();
  setBonComposerMode(targetMode);
  renderBons();
}

function renderBonDocumentSheet(bon, container) {
  if (!container || !bon) return;
  container.replaceChildren();
  container.dir = language === 'ar' ? 'rtl' : 'ltr';

  const isLiv = bon.type === 'livraison';
  const stMeta = bonStatusMeta(bon.status);

  const head = document.createElement('div');
  head.className = 'bon-doc-head';
  const shopSide = document.createElement('div');
  shopSide.className = 'bon-doc-shop';
  shopSide.append(txt('strong', (data.shopName || 'MA BOUTIQUE').toUpperCase()));
  const contact = [data.shopAddress, data.shopPhone].filter(Boolean).join(' · ');
  if (contact) shopSide.append(txt('small', contact));

  const docSide = document.createElement('div');
  docSide.className = 'bon-doc-title-box';
  docSide.append(
    txt('span', isLiv ? t('bonDocTitleLivraison') : t('bonDocTitleCommande'), 'bon-doc-kind'),
    txt('strong', bon.voucherNumber || 'B-001', 'bon-doc-ref')
  );
  head.append(shopSide, docSide);
  container.append(head);

  const metaGrid = document.createElement('div');
  metaGrid.className = 'bon-doc-meta-grid';
  const mkMeta = (lbl, val) => {
    const cell = document.createElement('div');
    cell.className = 'bon-doc-meta-cell';
    cell.append(txt('small', lbl), txt('strong', val || '—'));
    return cell;
  };
  metaGrid.append(
    mkMeta(t('bonSupplierLabel'), bon.supplier || '—'),
    mkMeta(t('bonDate'), bon.date || '—'),
    mkMeta(t('bonOrderNumber'), bon.orderNumber || '—'),
    mkMeta(t('bonStatusLabel'), stMeta.label)
  );
  container.append(metaGrid);

  const lines = Array.isArray(bon.lines) && bon.lines.length
    ? bon.lines
    : (bon.itemsText ? [{ name: bon.itemsText, qty: 1, unitPrice: bon.amount || 0 }] : []);

  if (lines.length) {
    const table = document.createElement('table');
    table.className = 'bon-doc-table';
    const thead = document.createElement('thead');
    const hr = document.createElement('tr');
    hr.append(
      txt('th', t('bonColDesignation')),
      txt('th', t('bonColQty'), 'bon-col-num'),
      txt('th', t('bonColUnitPrice'), 'bon-col-num'),
      txt('th', t('bonColSubtotal'), 'bon-col-num')
    );
    thead.append(hr);
    table.append(thead);

    const tbody = document.createElement('tbody');
    for (const l of lines) {
      const q = Number(l.qty) || 1;
      const up = Number(l.unitPrice) || 0;
      const tr = document.createElement('tr');
      tr.append(
        txt('td', l.name || '—'),
        txt('td', String(q), 'bon-col-num'),
        txt('td', up > 0 ? money(up) : '—', 'bon-col-num'),
        txt('td', up > 0 ? money(q * up) : '—', 'bon-col-num')
      );
      tbody.append(tr);
    }
    table.append(tbody);
    container.append(table);
  }

  const totalBar = document.createElement('div');
  totalBar.className = 'bon-doc-total-bar';
  totalBar.append(
    txt('span', t('bonAmount')),
    txt('strong', bon.amount !== null && bon.amount !== undefined && bon.amount !== '' ? money(bon.amount) : '—')
  );
  container.append(totalBar);

  if (bon.notes) {
    const noteBox = document.createElement('div');
    noteBox.className = 'bon-doc-notes';
    noteBox.append(txt('small', t('bonNotes')), txt('p', bon.notes));
    container.append(noteBox);
  }

  const signs = document.createElement('div');
  signs.className = 'bon-doc-signs';
  const mkSign = label => {
    const s = document.createElement('div');
    s.className = 'bon-doc-sign-box';
    s.append(txt('span', label), txt('div', '', 'bon-doc-sign-line'));
    return s;
  };
  signs.append(mkSign(t('bonSignSupplier')), mkSign(t('bonSignShop')));
  container.append(signs);
}

function printBonDocument(bon) {
  const area = $('bon-print-area');
  if (!area) return;
  area.replaceChildren();
  const sheet = document.createElement('article');
  sheet.className = 'bon-doc-sheet bon-doc-print';
  renderBonDocumentSheet(bon, sheet);
  area.append(sheet);
  document.body.classList.add('printing-bon');
  window.boutique.print().finally(() => document.body.classList.remove('printing-bon'));
}

function renderBons() {
  const listEl = $('bons-list');
  if (!listEl) return;
  listEl.replaceChildren();

  const allBons = Array.isArray(data.bons) ? data.bons : [];
  const monthPrefix = isoDateKey(new Date()).slice(0, 7);
  const cmdCount = allBons.filter(b => (b.type || 'commande') === 'commande').length;
  const livCount = allBons.filter(b => b.type === 'livraison').length;
  const pendingBons = allBons.filter(b => !b.status || b.status === 'pending');
  const settledBons = allBons.filter(b => b.status === 'received' || b.status === 'paid');
  const pendingAmt = pendingBons.reduce((sum, b) => sum + (Number(b.amount) || 0), 0);
  const totalAmount = allBons.reduce((sum, b) => sum + (Number(b.amount) || 0), 0);
  const monthAmount = allBons
    .filter(b => String(b.date || '').startsWith(monthPrefix))
    .reduce((sum, b) => sum + (Number(b.amount) || 0), 0);

  if ($('bons-kpi-count')) $('bons-kpi-count').textContent = String(allBons.length);
  if ($('bons-kpi-breakdown')) {
    $('bons-kpi-breakdown').textContent = `${cmdCount} ${t('bonTypeCommande').toLowerCase()} · ${livCount} ${t('bonTypeLivraison').toLowerCase()}`;
  }
  if ($('bons-kpi-pending')) $('bons-kpi-pending').textContent = String(pendingBons.length);
  if ($('bons-kpi-pending-amt')) $('bons-kpi-pending-amt').textContent = money(pendingAmt);
  if ($('bons-kpi-settled')) $('bons-kpi-settled').textContent = String(settledBons.length);
  if ($('bons-kpi-amount')) $('bons-kpi-amount').textContent = money(totalAmount);
  if ($('bons-kpi-month-amt')) $('bons-kpi-month-amt').textContent = `${t('bonsMonthCountLabel')} : ${money(monthAmount)}`;

  const searchInput = $('bons-search');
  const query = (searchInput?.value || '').trim().toLocaleLowerCase();
  if ($('bons-search-clear')) $('bons-search-clear').hidden = !query;
  const statusFilter = $('bons-status-filter')?.value || 'all';

  const bons = allBons.filter(b => {
    const bType = b.type === 'livraison' ? 'livraison' : 'commande';
    const bStatus = ['pending', 'received', 'paid'].includes(b.status) ? b.status : 'pending';
    if (bonsTypeFilter !== 'all' && bType !== bonsTypeFilter) return false;
    if (statusFilter !== 'all' && bStatus !== statusFilter) return false;
    if (query) {
      const hay = [
        b.voucherNumber, b.orderNumber, b.supplier, b.itemsText, b.notes, b.createdBy,
        ...(Array.isArray(b.lines) ? b.lines.map(l => l.name) : [])
      ].filter(Boolean).join(' ').toLocaleLowerCase();
      if (!hay.includes(query)) return false;
    }
    return true;
  });
  if ($('bons-result-count')) $('bons-result-count').textContent = String(bons.length);

  if (!bons.length) {
    listEl.append(txt('p', t('emptyBons'), 'empty-state'));
    return;
  }

  const editingId = $('bon-edit-id')?.value || '';
  for (const bon of bons) {
    const bType = bon.type === 'livraison' ? 'livraison' : 'commande';
    const bStatus = ['pending', 'received', 'paid'].includes(bon.status) ? bon.status : 'pending';
    const stMeta = bonStatusMeta(bStatus);

    const card = document.createElement('article');
    card.className = `bon-card${editingId && editingId === bon.id ? ' is-editing' : ''}`;

    const head = document.createElement('div');
    head.className = 'bon-card-head';

    const titleGroup = document.createElement('div');
    titleGroup.className = 'bon-card-title-group';

    const titleLine = document.createElement('div');
    titleLine.className = 'bon-card-title-line';
    const typeLabel = bType === 'livraison' ? t('bonTypeLivraisonSingle') : t('bonTypeCommandeSingle');
    titleLine.append(
      txt('span', typeLabel, `bon-type-tag ${bType === 'livraison' ? 'is-liv' : 'is-cmd'}`),
      txt('strong', bon.voucherNumber || (bon.orderNumber ? `#${bon.orderNumber}` : t('bonDefaultTitle')), 'bon-card-title')
    );
    if (bon.supplier) {
      titleLine.append(txt('span', `· ${bon.supplier}`, 'bon-card-supplier'));
    }
    titleGroup.append(titleLine);

    const metaParts = [];
    if (bon.date) metaParts.push(bon.date);
    if (bon.orderNumber) metaParts.push(`${t('bonOrderNumber')}: ${bon.orderNumber}`);
    if (bon.createdBy) metaParts.push(`${t('bonByLabel')} ${bon.createdBy}`);
    if (metaParts.length) {
      const metaEl = document.createElement('div');
      metaEl.className = 'bon-card-meta';
      metaEl.textContent = metaParts.join(' · ');
      titleGroup.append(metaEl);
    }

    const rightHead = document.createElement('div');
    rightHead.className = 'bon-card-head-right';
    const amountEl = txt(
      'strong',
      bon.amount !== null && bon.amount !== undefined && bon.amount !== '' ? money(bon.amount) : '—',
      'bon-amount-text'
    );
    const statusBtn = document.createElement('button');
    statusBtn.type = 'button';
    statusBtn.className = `bon-status-pill ${stMeta.cls}`;
    statusBtn.textContent = stMeta.label;
    statusBtn.title = t('bonStatusUpdated');
    statusBtn.addEventListener('click', async () => {
      try {
        const res = await window.boutique.setBonStatus(bon.id, stMeta.next);
        data.bons = res.bons || [];
        renderBons();
        notice(t('bonStatusUpdated'));
      } catch (err) {
        notice(err.message || 'Erreur');
      }
    });
    rightHead.append(amountEl, statusBtn);

    head.append(titleGroup, rightHead);
    card.append(head);

    if (Array.isArray(bon.lines) && bon.lines.length) {
      const linePreview = document.createElement('div');
      linePreview.className = 'bon-lines-summary';
      for (const l of bon.lines.slice(0, 4)) {
        const itemSpan = document.createElement('span');
        itemSpan.className = 'bon-line-chip';
        const upTxt = Number(l.unitPrice) > 0 ? ` · ${money((Number(l.qty) || 1) * Number(l.unitPrice))}` : '';
        itemSpan.textContent = `${l.qty || 1}× ${l.name}${upTxt}`;
        linePreview.append(itemSpan);
      }
      if (bon.lines.length > 4) {
        linePreview.append(txt('span', `+${bon.lines.length - 4}`, 'bon-line-chip is-more'));
      }
      card.append(linePreview);
    } else if (bon.itemsText) {
      card.append(txt('p', bon.itemsText, 'bon-items-text'));
    }
    if (bon.notes) card.append(txt('small', bon.notes, 'bon-notes-text'));

    const foot = document.createElement('div');
    foot.className = 'bon-card-foot';

    const btns = document.createElement('div');
    btns.className = 'bon-card-actions';

    const previewBtn = document.createElement('button');
    previewBtn.type = 'button';
    previewBtn.className = 'bon-action-btn';
    previewBtn.append(
      makeSvgIcon('<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>', 13),
      txt('span', t('bonPreviewLabel'))
    );
    previewBtn.addEventListener('click', () => loadBonIntoEditor(bon, 'preview'));

    const editBtn = document.createElement('button');
    editBtn.type = 'button';
    editBtn.className = 'bon-action-btn';
    editBtn.append(
      makeSvgIcon('<path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/>', 13),
      txt('span', t('edit'))
    );
    editBtn.addEventListener('click', () => {
      loadBonIntoEditor(bon, 'edit');
      $('bon-supplier')?.focus();
    });

    const printBtn = document.createElement('button');
    printBtn.type = 'button';
    printBtn.className = 'bon-action-btn is-print';
    printBtn.append(
      makeSvgIcon('<polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/>', 13),
      txt('span', t('confirmPrint'))
    );
    printBtn.addEventListener('click', () => printBonDocument(bon));

    const delBtn = document.createElement('button');
    delBtn.type = 'button';
    delBtn.className = 'bon-action-btn is-delete';
    delBtn.append(
      makeSvgIcon('<polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>', 13),
      txt('span', t('delete'))
    );
    delBtn.addEventListener('click', async () => {
      const ok = await customConfirm(t('delete'), bon.voucherNumber || bon.orderNumber || 'Bon', '×');
      if (!ok) return;
      const res = await window.boutique.deleteBon(bon.id);
      data.bons = res.bons || [];
      if ($('bon-edit-id')?.value === bon.id) resetBonFormState();
      renderBons();
      notice(t('bonDeleted'));
    });

    btns.append(previewBtn, editBtn, printBtn, delBtn);
    foot.append(btns);
    card.append(foot);
    listEl.append(card);
  }
}

document.querySelectorAll('#bon-type-picker .bons-pick-btn').forEach(btn => {
  btn.addEventListener('click', () => setBonTypeSelection(btn.dataset.pickType));
});

document.querySelectorAll('#bons-mode-switch .bons-mode-btn').forEach(btn => {
  btn.addEventListener('click', () => setBonComposerMode(btn.dataset.bmode));
});

document.querySelectorAll('#bons-type-filter-tabs .bons-filter-tab').forEach(btn => {
  btn.addEventListener('click', () => {
    bonsTypeFilter = btn.dataset.btype || 'all';
    document.querySelectorAll('#bons-type-filter-tabs .bons-filter-tab').forEach(b => {
      b.classList.toggle('active', b === btn);
    });
    renderBons();
  });
});

$('bons-status-filter')?.addEventListener('change', renderBons);

$('bon-add-line-btn')?.addEventListener('click', () => {
  bonLinesState.push({ name: '', qty: 1, unitPrice: '' });
  renderBonLinesEditor();
  const names = document.querySelectorAll('#bon-lines-container .bon-line-name');
  names[names.length - 1]?.focus();
});

$('bon-amount')?.addEventListener('input', () => {
  bonAmountManual = $('bon-amount').value.trim() !== '';
});

$('bon-new-btn')?.addEventListener('click', () => {
  resetBonFormState();
  $('bon-supplier')?.focus();
});

$('bon-preview-edit-btn')?.addEventListener('click', () => setBonComposerMode('edit'));
$('bon-preview-print-btn')?.addEventListener('click', () => {
  printBonDocument(activePreviewBon || collectBonDraftFromForm());
});

$('bon-form')?.addEventListener('submit', async event => {
  event.preventDefault();
  try {
    const cleanLines = bonLinesState
      .map(l => ({
        name: String(l.name || '').trim(),
        qty: Math.max(1, Number(l.qty) || 1),
        unitPrice: Math.max(0, Number(l.unitPrice) || 0)
      }))
      .filter(l => l.name);
    const res = await window.boutique.saveBon({
      id: $('bon-edit-id')?.value || null,
      type: $('bon-type-input')?.value || 'commande',
      status: $('bon-status-input')?.value || 'pending',
      supplier: $('bon-supplier')?.value || '',
      voucherNumber: $('bon-voucher-num')?.value || '',
      orderNumber: $('bon-order-num')?.value || '',
      amount: $('bon-amount')?.value ?? '',
      date: $('bon-date')?.value || '',
      lines: cleanLines,
      itemsText: cleanLines.map(l => `${l.qty}x ${l.name}`).join(', '),
      notes: $('bon-notes')?.value || '',
      createdBy: activeAccount ? `${activeAccount.firstName} ${activeAccount.lastName}`.trim() : ''
    });
    data.bons = res.bons || [];
    resetBonFormState();
    renderBons();
    notice(t('bonSaved'));
  } catch (err) {
    notice(err.message || 'Erreur');
  }
});

$('bon-reset-btn')?.addEventListener('click', resetBonFormState);

$('bons-search')?.addEventListener('input', renderBons);
$('bons-search-clear')?.addEventListener('click', () => {
  if ($('bons-search')) {
    $('bons-search').value = '';
    $('bons-search').focus();
  }
  renderBons();
});

renderBonLinesEditor();

// ══════════════════════════════════════════════
// FUSION JSON & NOTIFICATION DE MISE À JOUR
// ══════════════════════════════════════════════
$('open-json-merge-btn')?.addEventListener('click', () => {
  if ($('json-merge-text')) $('json-merge-text').value = '';
  if ($('json-merge-file')) $('json-merge-file').value = '';
  if ($('json-merge-error')) $('json-merge-error').textContent = '';
  $('json-merge-dialog')?.showModal();
});
$('close-json-merge')?.addEventListener('click', () => $('json-merge-dialog')?.close());
$('cancel-json-merge')?.addEventListener('click', () => $('json-merge-dialog')?.close());

$('json-merge-file')?.addEventListener('change', async event => {
  const file = event.target.files?.[0];
  if (!file) return;
  try {
    $('json-merge-text').value = await file.text();
  } catch {}
});

$('confirm-json-merge')?.addEventListener('click', async () => {
  const raw = ($('json-merge-text')?.value || '').trim();
  $('json-merge-error').textContent = '';
  if (!raw) {
    $('json-merge-error').textContent = 'JSON vide.';
    return;
  }
  try {
    const res = await window.boutique.mergeJsonDatabase(adminSession, raw);
    await refreshData();
    applyLanguage();
    chargerChampsParametres();
    renderProductList();
    renderBons();
    $('json-merge-dialog')?.close();
    const s = res.summary || {};
    notice(`+${s.productsAdded || 0} produits, +${s.salesAdded || 0} ventes, +${s.clientsAdded || 0} clients`);
  } catch (err) {
    $('json-merge-error').textContent = err.message || 'JSON invalide.';
  }
});

$('update-notice-ok')?.addEventListener('click', async () => {
  $('update-notice-dialog')?.close();
  await window.boutique.dismissUpdateNotice().catch(() => {});
});

window.addEventListener('beforeunload', () => {
  if (activeAccount && activeSession && navigator.sendBeacon) {
    const blob = new Blob([JSON.stringify({ sessionId: activeSession.id, accountId: activeAccount.id })], { type: 'application/json' });
    navigator.sendBeacon('/api/accounts/logout', blob);
  }
});

// Initialisation globale
(async function init() {
  try {
    document.body.classList.add('pos-active');
    await refreshData();
    if ($('bon-date')) $('bon-date').value = isoDateKey(new Date());
    applyLanguage();
    renderProductList();
    renderBons();
    $('shop-title').textContent = data.shopName;
    initHistoriqueSecurise();
    initSettingsTabs();
    ['history-back-btn', 'bons-back-btn', 'settings-back-btn'].forEach(btnId => {
      $(btnId)?.addEventListener('click', () => activateTab('pos'));
    });

    $('history-search')?.addEventListener('input', renderHistory);
    $('history-type-filter')?.addEventListener('change', renderHistory);
    $('history-date')?.addEventListener('change', renderHistory);
    $('history-barcode')?.addEventListener('input', renderHistory);
    $('history-barcode')?.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === 'Tab') {
        e.preventDefault();
        renderHistory();
      }
    });
    $('history-barcode-clear')?.addEventListener('click', () => {
      if ($('history-barcode')) {
        $('history-barcode').value = '';
        $('history-barcode').focus();
      }
      renderHistory();
    });

    $('scope-mine-btn')?.addEventListener('click', () => {
      historyScope = 'mine';
      renderHistory();
    });
    $('scope-all-btn')?.addEventListener('click', () => {
      historyScope = 'all';
      renderHistory();
    });
    document.querySelectorAll('#history-subtabs .history-subtab').forEach(btn => {
      btn.addEventListener('click', () => setHistorySubView(btn.dataset.hview));
    });
    setHistorySubView('sales');

    // Sélecteur visuel d'interface de caisse + bouton cycle rapide
    $('pos-layout-toggle')?.addEventListener('click', e => {
      e.stopPropagation();
      togglePosLayoutMenu();
    });
    $('pos-layout-next-btn')?.addEventListener('click', e => {
      e.stopPropagation();
      cyclePosLayout();
    });
    document.querySelectorAll('#pos-layout-menu .pos-layout-card').forEach(card => {
      card.addEventListener('click', e => {
        e.stopPropagation();
        const chosen = card.dataset.layout || 'layout2';
        togglePosLayoutMenu(false);
        setPosLayout(chosen, { navigateToPos: true, showNotice: true });
      });
    });
    document.addEventListener('click', e => {
      const menu = $('pos-layout-menu');
      const btn = $('pos-layout-toggle');
      if (menu && !menu.hidden && !menu.contains(e.target) && btn && !btn.contains(e.target)) {
        togglePosLayoutMenu(false);
      }
    });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') togglePosLayoutMenu(false);
    });
    applyPosLayout(getActiveLayout());

    // Restaurer session si rechargement dans la même fenêtre, sinon Gate au démarrage si profils existants
    try {
      const savedSess = JSON.parse(sessionStorage.getItem('caisse-active-session') || 'null');
      if (savedSess?.account && savedSess?.session && (data.accounts || []).some(a => a.id === savedSess.account.id)) {
        activeAccount = savedSess.account;
        activeSession = savedSess.session;
        window.activeCashierAccount = activeAccount;
        startWorkTimer();
      }
    } catch {}
    renderHistory();
    renderTodayTotal();

    if ((data.accounts || []).length > 0 && !activeAccount) {
      openProfileGate();
    }

    if (data.updateNotice) {
      const msgEl = $('update-notice-message');
      if (msgEl) {
        msgEl.textContent = language === 'ar'
          ? `تحديث البرنامج (Mise à jour du logiciel) : تم التحديث بنجاح من v${data.updateNotice.fromVersion} إلى v${data.updateNotice.toVersion}. تم الحفاظ على جميع بياناتك ومنتجاتك.`
          : `Mise à jour effectuée de v${data.updateNotice.fromVersion} vers v${data.updateNotice.toVersion}. Toutes vos données et produits ont été conservés en sécurité.`;
      }
      $('update-notice-dialog')?.showModal();
    }

    window.boutiqueReady = true;
    window.dispatchEvent(new Event('boutique-ready'));
    $('barcode')?.focus();
  } catch (erreur) {
    notice(erreur.message || 'Impossible de joindre la base locale.');
  }
})();
