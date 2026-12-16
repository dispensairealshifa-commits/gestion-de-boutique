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
    bonsEyebrow: 'COMMANDES & BONS',
    bonsTitle: 'Les Bons',
    bonsHelp: 'Enregistrez rapidement vos bons de commande ou de livraison sans contrainte.',
    newBonTitle: 'Nouveau bon',
    bonVoucherNumber: 'Numéro de bon',
    bonVoucherPlaceholder: 'Ex: B-001 (facultatif)',
    bonOrderNumber: 'Numéro de commande',
    bonOrderPlaceholder: 'Ex: CMD-45',
    bonAmount: 'Montant (DA)',
    bonAmountPlaceholder: 'Ex: 4500',
    bonDate: 'Date',
    bonItemsList: 'Liste des articles commandés',
    bonItemsPlaceholder: 'Ex: 2x Coca-Cola 1L, 1x Sucre 5kg...',
    bonNotes: 'Notes (facultatif)',
    bonNotesPlaceholder: 'Fournisseur, remarque...',
    saveBonBtn: 'Enregistrer le bon',
    bonsSearchPlaceholder: 'Rechercher par numéro, article, note...',
    emptyBons: 'Aucun bon enregistré.',
    bonSaved: 'Bon enregistré avec succès.',
    bonDeleted: 'Bon supprimé.',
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
    printFicheBtn: 'Imprimer la Fiche Technique',
    todayTicketsLabel: 'Tickets aujourd’hui',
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
    posLayoutToggle: 'Changer la mise en page',
    posLayoutSwitch: 'Mise en page',
    layout1Option: '1 — Standard', layout2Option: '2 — Grands montants', layout3Option: '3 — Pro compact',
    refundBtnShort: 'Remboursement',
    posLayoutTitle: 'Mise en page de la caisse',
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
    refundBtn: 'Rembourser', exchangeBtn: 'Échanger', refundReasonPlaceholder: 'Motif (facultatif)',
    refundConfirmTitle: 'Confirmer le remboursement',
    refundConfirmMessage: 'Confirmez-vous le remboursement de cette vente ? Les stocks seront restaurés.',
    exchangeConfirmMessage: 'Confirmez-vous l’échange de cette vente ?',
    refundSuccess: 'Vente remboursée avec succès.', exchangeSuccess: 'Échange enregistré avec succès.',
    refundedBadge: 'Remboursé', exchangeBadge: 'Échangé', refundAlready: 'Cette vente a déjà été remboursée.'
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
    bonsEyebrow: 'الطلبات والوصولات',
    bonsTitle: 'سجل الوصولات (Les Bons)',
    bonsHelp: 'سجّل وصولات الطلبات أو التسليم بسرعة ومرونة دون تعقيد.',
    newBonTitle: 'وصل جديد',
    bonVoucherNumber: 'رقم الوصل',
    bonVoucherPlaceholder: 'مثال: B-001 (اختياري)',
    bonOrderNumber: 'رقم الطلب',
    bonOrderPlaceholder: 'مثال: CMD-45',
    bonAmount: 'المبلغ (دج)',
    bonAmountPlaceholder: 'مثال: 4500',
    bonDate: 'التاريخ',
    bonItemsList: 'قائمة السلع المطلوبة',
    bonItemsPlaceholder: 'مثال: 2x كوكا كولا 1ل، 1x سكر 5كغ...',
    bonNotes: 'ملاحظات (اختياري)',
    bonNotesPlaceholder: 'المورد، ملاحظة...',
    saveBonBtn: 'حفظ الوصل',
    bonsSearchPlaceholder: 'ابحث برقم الوصل، السلعة أو الملاحظة...',
    emptyBons: 'لا توجد وصولات مسجلة.',
    bonSaved: 'تم حفظ الوصل بنجاح.',
    bonDeleted: 'تم حذف الوصل.',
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
    printFicheBtn: 'طباعة البطاقة التقنية',
    todayTicketsLabel: 'فواتير اليوم',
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
    posLayoutToggle: 'تغيير مظهر الصندوق',
    posLayoutSwitch: 'مظهر الصندوق',
    layout1Option: '1 — قياسي', layout2Option: '2 — مبالغ كبيرة', layout3Option: '3 — محترف مضغوط',
    refundBtnShort: 'استرجاع',
    posLayoutTitle: 'مظهر شاشة الصندوق',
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
    refundBtn: 'استرداد', exchangeBtn: 'تبديل', refundReasonPlaceholder: 'السبب (اختياري)',
    refundConfirmTitle: 'تأكيد الاسترجاع',
    refundConfirmMessage: 'هل تؤكد استرداد هذه العملية ؟ سيتم إرجاع الكميات إلى المخزون.',
    exchangeConfirmMessage: 'هل تؤكد تبديل هذه العملية ؟',
    refundSuccess: 'تم استرداد العملية بنجاح.', exchangeSuccess: 'تم تسجيل التبديل بنجاح.',
    refundedBadge: 'مُسترجع', exchangeBadge: 'مُبدَّل', refundAlready: 'هذه العملية مسترجعة مسبقاً.'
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

// ═══════════ Gestion des 3 mises en page de la caisse (bouton cyclique) ═══════════
function getActiveLayout() {
  return (activeAccount && activeAccount.posLayout) || data.posLayout || 'layout1';
}

function applyPosLayout(layout) {
  const allowed = ['layout1', 'layout2', 'layout3'];
  const chosen = allowed.includes(layout) ? layout : 'layout1';
  const pos = $('pos');
  if (pos) {
    pos.classList.remove('pos-layout-1', 'pos-layout-2', 'pos-layout-3');
    pos.classList.add(`pos-layout-${chosen.slice(-1)}`);
  }
  // Met à jour l'icône du bouton selon la variation active
  const icon = document.querySelector('.layout-toggle-icon');
  if (icon) {
    icon.textContent = chosen === 'layout1' ? '▦' : chosen === 'layout2' ? '▤' : '▥';
  }
  const btn = $('pos-layout-toggle');
  if (btn) btn.classList.toggle('is-pro', chosen === 'layout3');
}

async function setPosLayout(layout) {
  const allowed = ['layout1', 'layout2', 'layout3'];
  const chosen = allowed.includes(layout) ? layout : 'layout1';
  data.posLayout = chosen;
  if (activeAccount) activeAccount.posLayout = chosen;
  applyPosLayout(chosen);
  try {
    await window.boutique.setPosLayout(chosen, activeAccount ? activeAccount.id : '');
  } catch {}
}

// Cycle entre layout1 → layout2 → layout3 → layout1
function cyclePosLayout() {
  const current = getActiveLayout();
  const next = current === 'layout1' ? 'layout2' : current === 'layout2' ? 'layout3' : 'layout1';
  setPosLayout(next);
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
}

function activateTab(id) {
  document.querySelectorAll('.view').forEach(view => view.classList.toggle('active', view.id === id));
  document.querySelectorAll('.nav-tab').forEach(button => button.classList.toggle('active', button.dataset.tab === id));
  document.body.classList.toggle('pos-active', id === 'pos');
  if (id === 'pos') $('barcode').focus();
  if (id === 'bons') renderBons();
  if (id === 'refund') renderRefund();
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
    card.addEventListener('click', () => addToCart(p.barcode));

    // ═══ Réordonnancement par appui long (remonte le produit d'un cran) ═══
    let longPressTimer = null;
    let longPressTriggered = false;
    const startLongPress = () => {
      longPressTriggered = false;
      longPressTimer = window.setTimeout(() => {
        longPressTriggered = true;
        card.classList.add('long-press-active');
        // Remonter le produit d'un cran dans l'ordre
        const idx = data.products.findIndex(pr => pr.barcode === p.barcode);
        if (idx > 0) {
          [data.products[idx - 1], data.products[idx]] = [data.products[idx], data.products[idx - 1]];
          const newOrder = data.products.map(pr => pr.barcode);
          data.productDisplayOrder = newOrder;
          window.boutique.setProductOrder(newOrder).catch(() => {});
          renderProducts();
        }
      }, 500);
    };
    const cancelLongPress = () => {
      if (longPressTimer) { window.clearTimeout(longPressTimer); longPressTimer = null; }
      card.classList.remove('long-press-active');
    };
    card.addEventListener('mousedown', startLongPress);
    card.addEventListener('touchstart', startLongPress, { passive: true });
    card.addEventListener('mouseup', cancelLongPress);
    card.addEventListener('mouseleave', cancelLongPress);
    card.addEventListener('touchend', cancelLongPress);
    card.addEventListener('touchcancel', cancelLongPress);
    // Empêche le click d'ajouter au panier si un long-press vient d'être déclenché
    card.addEventListener('click', e => {
      if (longPressTriggered) { e.stopImmediatePropagation(); }
    }, true);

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

function renderHistory() {
  const target = $('sales');
  if (!target) return;
  target.replaceChildren();

  const search = $('history-search')?.value.trim().toLowerCase() || '';
  const typeFilter = $('history-type-filter')?.value || 'all';
  const dateFilter = $('history-date')?.value || '';

  // Résumé par jour (cliquable pour filtrer un jour précis)
  const dailyBar = $('history-daily-summary');
  if (dailyBar) {
    dailyBar.replaceChildren();
    const byDay = new Map();
    for (const s of data.history) {
      const d = dateVente(s);
      if (Number.isNaN(d.getTime())) continue;
      const key = isoDateKey(d);
      const entry = byDay.get(key) || {
        key,
        label: d.toLocaleDateString(language === 'ar' ? 'ar-DZ' : 'fr-FR', { day: '2-digit', month: '2-digit', year: 'numeric' }),
        count: 0,
        total: 0
      };
      entry.count++;
      entry.total += Number(s.total || 0);
      byDay.set(key, entry);
    }
    if (byDay.size > 0) {
      const allBtn = document.createElement('button');
      allBtn.type = 'button';
      allBtn.className = `daily-pill${!dateFilter ? ' active' : ''}`;
      allBtn.append(txt('small', t('allDays')), txt('strong', `${data.history.length} ${data.history.length > 1 ? t('ticketPlural') : t('ticketSingular')}`));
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

  const filtered = data.history.filter(sale => {
    if (typeFilter === 'cash' && sale.paymentMethod === 'debt') return false;
    if (typeFilter === 'debt' && sale.paymentMethod !== 'debt') return false;

    if (dateFilter) {
      const d = dateVente(sale);
      if (Number.isNaN(d.getTime()) || isoDateKey(d) !== dateFilter) return false;
    }

    if (search) {
      const matchId = String(sale.id || '').toLowerCase().includes(search);
      const matchClient = String(sale.clientName || '').toLowerCase().includes(search);
      const matchAmount = String(sale.total || '').includes(search);
      const matchItems = Array.isArray(sale.items) && sale.items.some(i => String(i.name || '').toLowerCase().includes(search));
      if (!matchId && !matchClient && !matchAmount && !matchItems) return false;
    }
    return true;
  });

  const statSource = dateFilter || search || typeFilter !== 'all' ? filtered : data.history;
  const totalSalesCount = statSource.length;
  const totalRevenue = statSource.reduce((sum, s) => sum + Number(s.total || 0), 0);
  const totalCash = statSource.filter(s => s.paymentMethod !== 'debt').reduce((sum, s) => sum + Number(s.total || 0), 0);
  const totalDebt = statSource.filter(s => s.paymentMethod === 'debt').reduce((sum, s) => sum + Number(s.total || 0), 0);

  if ($('history-stat-count')) $('history-stat-count').textContent = String(totalSalesCount);
  if ($('history-stat-revenue')) $('history-stat-revenue').textContent = money(totalRevenue);
  if ($('history-stat-cash')) $('history-stat-cash').textContent = money(totalCash);
  if ($('history-stat-debt')) $('history-stat-debt').textContent = money(totalDebt);

  if (!filtered.length) {
    target.append(txt('p', data.history.length ? t('noMatchingSales') : t('emptySales'), 'empty-state'));
    return;
  }

  for (const sale of filtered) {
    const row = document.createElement('article');
    row.className = 'sale-record';
    const head = document.createElement('div');
    head.className = 'sale-record-heading';
    head.append(txt('strong', `${t('receiptId')} ${sale.id}`), txt('time', saleDate(sale)));

    const lines = document.createElement('div');
    lines.className = 'sale-items';
    for (const item of sale.items) {
      lines.append(txt('span', `${item.name} × ${item.quantity} — ${money(item.price * item.quantity)}`));
    }

    const totals = document.createElement('div');
    totals.className = 'sale-totals';
    totals.append(txt('span', `${t('totalDue')}: ${money(sale.total)}`));
    if (sale.paymentMethod === 'debt') {
      totals.append(txt('span', `${t('debtCorsi')} · ${sale.clientName || t('client')}`, 'badge-debt'));
    } else {
      totals.append(txt('span', `${t('amountReceived')}: ${money(sale.received)}`), txt('span', `${t('changeDue')}: ${money(sale.change)}`));
    }

    const print = txt('button', t('reprint'));
    print.type = 'button';
    print.addEventListener('click', () => printReceipt(sale));

    row.append(head, lines, totals, print);
    target.append(row);
  }
}

function localDayKey(date) {
  return `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`;
}

// ═══════════ Module Remboursements / Échanges ═══════════
function renderRefund() {
  const target = $('refund-sales');
  if (!target) return;
  target.replaceChildren();

  const search = ($('refund-search')?.value || '').trim().toLowerCase();
  const barcode = normalizeBarcodeInput($('refund-barcode')?.value || '').toLowerCase();

  const sales = (data.history || []).slice().sort((a, b) => {
    const da = dateVente(a).getTime();
    const db = dateVente(b).getTime();
    return db - da;
  });

  if (!sales.length) {
    target.append(txt('p', t('emptySales'), 'empty-state'));
    return;
  }

  const filtered = sales.filter(sale => {
    if (barcode) {
      const hasProduct = Array.isArray(sale.items) && sale.items.some(i =>
        productMatchesCode(i, barcode) ||
        String(i.barcode || '').toLowerCase() === barcode ||
        (Array.isArray(i.barcodes) && i.barcodes.some(b => String(b).toLowerCase() === barcode))
      );
      if (!hasProduct) return false;
    }
    if (search) {
      const matchId = String(sale.id || '').toLowerCase().includes(search);
      const matchClient = String(sale.clientName || '').toLowerCase().includes(search);
      const matchAmount = String(sale.total || '').includes(search);
      const matchItems = Array.isArray(sale.items) && sale.items.some(i => String(i.name || '').toLowerCase().includes(search));
      if (!matchId && !matchClient && !matchAmount && !matchItems) return false;
    }
    return true;
  });

  if (!filtered.length) {
    target.append(txt('p', barcode ? t('refundScanHint') : t('refundEmpty'), 'empty-state'));
    return;
  }

  for (const sale of filtered) {
    const row = document.createElement('article');
    const isRefunded = sale.status === 'refunded';
    const refundMode = sale.refund?.mode || '';
    row.className = `sale-record refund-record${isRefunded ? ' refunded' : ''}${barcode ? ' highlight-scan' : ''}`;

    const head = document.createElement('div');
    head.className = 'sale-record-heading';
    head.append(txt('strong', `${t('receiptId')} ${sale.id}`), txt('time', saleDate(sale)));
    if (isRefunded) {
      const badge = txt('span', refundMode === 'exchange' ? t('exchangeBadge') : t('refundedBadge'), 'refund-badge');
      head.append(badge);
    }
    row.append(head);

    const lines = document.createElement('div');
    lines.className = 'sale-items';
    for (const item of (sale.items || [])) {
      const isMatch = barcode && (
        productMatchesCode(item, barcode) ||
        String(item.barcode || '').toLowerCase() === barcode ||
        (Array.isArray(item.barcodes) && item.barcodes.some(b => String(b).toLowerCase() === barcode))
      );
      const line = txt('span', `${item.name} × ${item.quantity} — ${money(item.price * item.quantity)}`);
      if (isMatch) line.classList.add('scan-match');
      lines.append(line);
    }
    row.append(lines);

    const totals = document.createElement('div');
    totals.className = 'sale-totals';
    totals.append(txt('span', `${t('totalDue')}: ${money(sale.total)}`));
    if (sale.paymentMethod !== 'debt') {
      totals.append(txt('span', `${t('amountReceived')}: ${money(sale.received)}`));
    }
    row.append(totals);

    if (!isRefunded) {
      const actions = document.createElement('div');
      actions.className = 'refund-actions';

      const reasonInput = document.createElement('input');
      reasonInput.type = 'text';
      reasonInput.className = 'refund-reason-input';
      reasonInput.placeholder = t('refundReasonPlaceholder');

      const refundBtn = txt('button', `↩ ${t('refundBtn')}`, 'refund-btn primary');
      refundBtn.type = 'button';
      refundBtn.addEventListener('click', async () => {
        const ok = await customConfirm(t('refundConfirmTitle'), t('refundConfirmMessage'), '↩');
        if (!ok) return;
        try {
          await window.boutique.refundSale({
            saleId: sale.id,
            mode: 'refund',
            reason: reasonInput.value.trim(),
            cashierId: activeAccount ? activeAccount.id : null,
            cashierName: activeAccount ? `${activeAccount.firstName} ${activeAccount.lastName}`.trim() : ''
          });
          await refreshData();
          renderRefund();
          renderHistory();
          renderProducts();
          notice(t('refundSuccess'));
        } catch (err) {
          notice(err.message || t('refundAlready'));
        }
      });

      const exchangeBtn = txt('button', `🔄 ${t('exchangeBtn')}`, 'exchange-btn');
      exchangeBtn.type = 'button';
      exchangeBtn.addEventListener('click', async () => {
        const ok = await customConfirm(t('refundConfirmTitle'), t('exchangeConfirmMessage'), '🔄');
        if (!ok) return;
        try {
          await window.boutique.refundSale({
            saleId: sale.id,
            mode: 'exchange',
            reason: reasonInput.value.trim(),
            cashierId: activeAccount ? activeAccount.id : null,
            cashierName: activeAccount ? `${activeAccount.firstName} ${activeAccount.lastName}`.trim() : ''
          });
          await refreshData();
          renderRefund();
          renderHistory();
          renderProducts();
          notice(t('exchangeSuccess'));
        } catch (err) {
          notice(err.message || t('refundAlready'));
        }
      });

      actions.append(reasonInput, refundBtn, exchangeBtn);
      row.append(actions);
    }

    target.append(row);
  }
}

function renderTodayTotal() {
  const key = localDayKey(new Date());
  let totalCash = 0;
  let ticketCount = 0;
  for (const sale of data.history) {
    const date = dateVente(sale);
    if (!Number.isNaN(date.getTime()) && localDayKey(date) === key) {
      ticketCount++;
      if (sale.paymentMethod !== 'debt') {
        totalCash += Number(sale.total);
      }
    }
  }
  $('today-total').textContent = money(totalCash);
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
      const saleAmount = Number(sale.total) || 0;
      bucket.total += saleAmount;
      if (sale.paymentMethod === 'debt') {
        bucket.debt += saleAmount;
      } else {
        bucket.cash += saleAmount;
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

  $('report-total').textContent = money(totalGlobal);
  if ($('report-cash')) $('report-cash').textContent = money(totalCash);
  if ($('report-debt')) $('report-debt').textContent = money(totalDebt);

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

// Préparation et impression de la Fiche Technique Journalière
function fillZReceipt(fiche) {
  let area = $('z-print-area');
  if (!area) {
    area = document.createElement('div');
    area.id = 'z-print-area';
    document.body.append(area);
  }
  area.replaceChildren();
  area.dir = language === 'ar' ? 'rtl' : 'ltr';

  const header = document.createElement('div');
  header.className = 'receipt-header';

  const shopNameEl = document.createElement('div');
  shopNameEl.className = 'receipt-shop-name';
  shopNameEl.textContent = data.shopName || 'MA BOUTIQUE';
  header.append(shopNameEl);

  if (data.shopPhone) {
    const pEl = document.createElement('div');
    pEl.className = 'receipt-contact';
    pEl.textContent = `Tél : ${data.shopPhone}`;
    header.append(pEl);
  }

  const titleEl = document.createElement('div');
  titleEl.className = 'receipt-z-title';
  titleEl.textContent = language === 'ar'
    ? '★ البطاقة التقنية اليومية (FICHE TECHNIQUE) ★'
    : '★ FICHE TECHNIQUE JOURNALIÈRE ★';
  header.append(titleEl);

  const dateEl = document.createElement('div');
  dateEl.className = 'receipt-date';
  dateEl.textContent = `${fiche.dateLisible} · ${fiche.heureLisible}`;
  header.append(dateEl);

  const div1 = document.createElement('div');
  div1.className = 'receipt-divider';
  area.append(header, div1);

  const body = document.createElement('div');
  body.className = 'z-print-body';

  const addLine = (lbl, val, isBold = false) => {
    const row = document.createElement('div');
    row.className = isBold ? 'receipt-total-line' : 'receipt-sub-line';
    row.append(txt('span', lbl), txt('strong', val));
    body.append(row);
  };

  addLine(t('cashierNameLabel'), fiche.cashierName || t('allCashiers'), true);
  addLine(t('workedTimeLabel'), formatDurationHMS(fiche.workedMs));
  addLine(t('todayReceipts'), `${fiche.totalTickets} ${fiche.totalTickets > 1 ? t('ticketPlural') : t('ticketSingular')}`);
  addLine(t('todayRevenue'), money(fiche.caTotal));
  addLine(t('todayCash'), money(fiche.totalEspeces));
  addLine(t('debtsGrantedToday'), money(fiche.totalDettes));
  addLine(t('todayRepayments'), money(fiche.totalVersements));

  const div2 = document.createElement('div');
  div2.className = 'receipt-divider';
  body.append(div2);

  addLine(t('todayDrawer'), money(fiche.soldeCaisseEspeces), true);

  if (fiche.topProduit && fiche.topProduit !== '-') {
    const topRow = document.createElement('div');
    topRow.className = 'receipt-sub-line';
    topRow.style.marginTop = '6px';
    topRow.append(txt('span', t('topProductLabel')), txt('span', fiche.topProduit));
    body.append(topRow);
  }

  if (Array.isArray(fiche.sessions) && fiche.sessions.length) {
    const sesDiv = document.createElement('div');
    sesDiv.className = 'receipt-divider';
    body.append(sesDiv);
    body.append(txt('div', t('loginHistoryTitle'), 'receipt-sub-line'));
    for (const s of fiche.sessions) {
      const inT = new Date(s.loginAt).toLocaleTimeString(language === 'ar' ? 'ar-DZ' : 'fr-FR', { hour: '2-digit', minute: '2-digit' });
      const outT = s.logoutAt ? new Date(s.logoutAt).toLocaleTimeString(language === 'ar' ? 'ar-DZ' : 'fr-FR', { hour: '2-digit', minute: '2-digit' }) : '—';
      addLine(s.accountName || '-', `${inT} → ${outT}`);
    }
  }

  area.append(body);

  const div3 = document.createElement('div');
  div3.className = 'receipt-divider';
  area.append(div3);

  const footer = document.createElement('div');
  footer.className = 'receipt-footer';
  footer.textContent = language === 'ar' ? '★ بطاقة تقنية صادرة عن نظام الصندوق ★' : '★ Fiche technique générée par Caisse Boutique ★';
  area.append(footer);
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

  $('z-dialog-date').textContent = `${fiche.dateLisible} · ${fiche.heureLisible}`;
  if ($('z-stat-cashier')) $('z-stat-cashier').textContent = fiche.cashierName || t('allCashiers');
  if ($('z-stat-worked')) $('z-stat-worked').textContent = formatDurationHMS(fiche.workedMs);
  $('z-stat-count').textContent = String(fiche.totalTickets);
  $('z-stat-revenue').textContent = money(fiche.caTotal);
  $('z-stat-cash').textContent = money(fiche.totalEspeces);
  $('z-stat-debt').textContent = money(fiche.totalDettes);
  $('z-stat-repayments').textContent = money(fiche.totalVersements);
  $('z-stat-drawer').textContent = money(fiche.soldeCaisseEspeces);
  $('z-stat-top-product').textContent = fiche.topProduit || '-';

  const sessionsBox = $('fiche-sessions-box');
  if (sessionsBox) {
    sessionsBox.replaceChildren();
    if (Array.isArray(fiche.cashierBreakdown) && fiche.cashierBreakdown.length && !accountId) {
      const title = txt('h4', t('accountsListTitle'));
      sessionsBox.append(title);
      for (const c of fiche.cashierBreakdown) {
        const row = document.createElement('div');
        row.className = 'fiche-cashier-row';
        row.append(
          txt('strong', c.name),
          txt('span', `${c.ticketsCount} ${c.ticketsCount > 1 ? t('ticketPlural') : t('ticketSingular')}`),
          txt('span', money(c.salesTotal)),
          txt('span', `${t('debtsGrantedToday')}: ${money(c.debtTotal)}`),
          txt('span', `⏱ ${formatDurationHMS(c.workedMs)}`)
        );
        sessionsBox.append(row);
      }
    } else if (Array.isArray(fiche.sessions) && fiche.sessions.length) {
      sessionsBox.append(txt('h4', t('loginHistoryTitle')));
      for (const s of fiche.sessions) {
        const row = document.createElement('div');
        row.className = 'fiche-cashier-row';
        const inT = new Date(s.loginAt).toLocaleTimeString(language === 'ar' ? 'ar-DZ' : 'fr-FR', { hour: '2-digit', minute: '2-digit' });
        const outT = s.logoutAt ? new Date(s.logoutAt).toLocaleTimeString(language === 'ar' ? 'ar-DZ' : 'fr-FR', { hour: '2-digit', minute: '2-digit' }) : '—';
        row.append(txt('strong', s.accountName || '-'), txt('span', `${inT} → ${outT}`), txt('span', formatDurationHMS(s.durationMs)));
        sessionsBox.append(row);
      }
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

    if (status && status.isConnected) {
      // ✅ Envoi direct via Baileys (sans ouvrir le navigateur)
      if (btn) { btn.disabled = true; btn.innerHTML = '<span>⏳</span><span>جاري الإرسال...</span>'; }
      try {
        await window.boutique.sendWhatsAppReport(rawPhone);
        notice('✅ تم إرسال الحصيلة بنجاح عبر واتساب !');
        $('z-report-dialog').close();
      } finally {
        if (btn) { btn.disabled = false; btn.innerHTML = '<span>📲</span><span data-i18n="sendWhatsAppBtn">إرسال الحصيلة عبر واتساب</span>'; }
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
    if (btn) { btn.disabled = false; btn.innerHTML = '<span>📲</span><span>إرسال الحصيلة عبر واتساب</span>'; }
  }
}

async function printReceipt(sale) {
  fillReceipt(sale);
  await window.boutique.print();
}

function renderProductList() {
  const target = $('product-list');
  if (!target) return;
  target.replaceChildren();

  const query = ($('admin-product-search')?.value || '').trim().toLocaleLowerCase();
  const list = data.products.filter(p =>
    !query ||
    p.name.toLocaleLowerCase().includes(query) ||
    p.nameFr.toLocaleLowerCase().includes(query) ||
    p.nameAr.toLocaleLowerCase().includes(query) ||
    p.barcode.toLocaleLowerCase().includes(query) ||
    (Array.isArray(p.barcodes) && p.barcodes.some(b => b.toLocaleLowerCase().includes(query)))
  );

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
    const aliasCount = Array.isArray(p.barcodes) && p.barcodes.length > 1 ? ` (+${p.barcodes.length - 1})` : '';
    texts.append(txt('strong', p.name), txt('small', `${p.barcode}${aliasCount}`));
    info.append(texts);

    // Colonne prix
    const priceEl = txt('span', money(p.price), 'inv-price');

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

    // Colonne actions
    const actions = document.createElement('div');
    actions.className = 'inv-actions';

    const editBtn = txt('button', `✏ ${t('edit')}`, 'btn-edit');
    editBtn.type = 'button';
    editBtn.addEventListener('click', () => openProductDialogForEdit(p));

    const dupBtn = txt('button', '📋', 'btn-edit');
    dupBtn.type = 'button';
    dupBtn.title = t('duplicateBtn');
    dupBtn.addEventListener('click', () => {
      editingBarcode = null;
      const dialog = $('product-dialog');
      $('product-form').reset();
      $('image-preview').replaceChildren();
      $('image-preview').hidden = true;
      $('product-dialog-title').textContent = t('addProductTitle');
      $('product-submit-text').textContent = t('saveProduct');
      $('product-barcode').readOnly = false;
      $('product-barcode').style.opacity = '';
      $('product-barcode').value = '';
      $('product-name-fr').value = p.nameFr || '';
      $('product-name-ar').value = p.nameAr || '';
      $('product-price').value = p.price;
      $('product-stock').value = p.stock;
      if (!dialog.open) dialog.showModal();
      $('product-barcode').focus();
    });

    const delBtn = txt('button', '🗑', 'btn-delete');
    delBtn.type = 'button';
    delBtn.title = t('deleteProduct');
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
    row.append(info, priceEl, stockControl, actions);
    target.append(row);
  }
}

// Mode édition produit : pré-remplir le dialog avec les données existantes
let editingBarcode = null;
function openProductDialogForEdit(p) {
  editingBarcode = p.barcode;
  const dialog = $('product-dialog');
  const form = $('product-form');
  form.reset();
  $('image-preview').replaceChildren();
  $('image-preview').hidden = true;

  $('product-dialog-title').textContent = t('editProductTitle');
  $('product-submit-text').textContent = t('updateBtn');
  $('product-barcode').value = p.barcode;
  $('product-barcode').readOnly = true;
  $('product-barcode').style.opacity = '0.6';
  $('product-name-fr').value = p.nameFr || p.name || '';
  $('product-name-ar').value = p.nameAr || '';
  $('product-price').value = p.price;
  $('product-stock').value = p.stock;

  // Pré-remplir les codes-barres supplémentaires (tous sauf le principal)
  const aliasInput = $('product-barcode-aliases');
  if (aliasInput) {
    const aliases = Array.isArray(p.barcodes) ? p.barcodes.filter(b => b && b.toLowerCase() !== String(p.barcode).toLowerCase()) : [];
    aliasInput.value = aliases.join(', ');
  }

  // Afficher l'image actuelle si elle existe
  if (p.image) {
    const preview = $('image-preview');
    const img = document.createElement('img');
    img.src = p.image;
    img.alt = t('currentImage');
    preview.append(img, txt('span', t('currentImage')));
    preview.hidden = false;
  }

  if (!dialog.open) dialog.showModal();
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
  if (fromSearchInput) {
    $('barcode').select();
  }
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
$('today-card-btn')?.addEventListener('click', ouvrirClotureJournee);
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
      activateTab('settings');
      chargerChampsParametres();
      activateSettingsTab('tab-boutique');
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

// Mise à jour de l'affichage du QR Code WhatsApp
async function mettreAJourQRCodeWhatsApp() {
  try {
    const status = await window.boutique.getWhatsAppStatus();
    const qrSection = $('wa-qr-section');
    const qrImg = $('wa-qr-image');
    const banner = $('wa-connection-banner');
    const statusDot = $('wa-status-dot');
    const statusTitle = $('wa-status-title');
    const statusDesc = $('wa-status-desc');
    const logoutBtn = $('wa-logout-btn');

    if (status && status.isConnected) {
      // ✅ Connecté : afficher la bannière verte, cacher le QR
      if (banner) {
        banner.style.background = '#f0fdf4';
        banner.style.border = '1.5px solid #86efac';
      }
      if (statusDot) {
        statusDot.style.background = '#22c55e';
        statusDot.style.boxShadow = '0 0 0 3px rgba(34,197,94,0.18)';
      }
      if (statusTitle) {
        const phone = status.connectedPhone ? ` (${status.connectedPhone})` : '';
        statusTitle.textContent = `🟢 واتساب مرتبط ومتصل بالمحل${phone}`;
        statusTitle.style.color = '#166534';
      }
      if (statusDesc) {
        statusDesc.textContent = 'الجهاز مرتبط بصفة دائمة — سيتم إرسال التقارير تلقائياً بدون أي تدخل.';
      }
      if (qrSection) qrSection.style.display = 'none';
      if (logoutBtn) logoutBtn.style.display = 'inline-flex';
      // Arrêter le polling une fois connecté
      arreterPollingWhatsApp();

    } else if (status && status.status === 'qr_ready' && status.qrDataUrl) {
      // ⏳ QR Code prêt : afficher le QR Baileys réel
      if (banner) {
        banner.style.background = '#fffbeb';
        banner.style.border = '1.5px solid #fde68a';
      }
      if (statusDot) {
        statusDot.style.background = '#f59e0b';
        statusDot.style.boxShadow = '0 0 0 3px rgba(245,158,11,0.18)';
      }
      if (statusTitle) {
        statusTitle.textContent = '🟡 في انتظار مسح رمز QR...';
        statusTitle.style.color = '#92400e';
      }
      if (statusDesc) {
        statusDesc.textContent = 'امسح الرمز من واتساب > الأجهزة المرتبطة > ربط جهاز. لن تحتاج للمسح مجدداً!';
      }
      if (qrSection) qrSection.style.display = 'flex';
      if (qrImg && status.qrDataUrl) qrImg.src = status.qrDataUrl;
      if (logoutBtn) logoutBtn.style.display = 'none';
      // Continuer le polling pour détecter le scan
      demarrerPollingWhatsApp();

    } else {
      // 🔄 Connexion en cours / déconnecté
      if (banner) {
        banner.style.background = '#f8fafc';
        banner.style.border = '1.5px solid #e2e8f0';
      }
      if (statusDot) {
        statusDot.style.background = '#94a3b8';
        statusDot.style.boxShadow = 'none';
        // Animation de pulsation pour indiquer que ça charge
        statusDot.style.animation = 'pulse 1.5s ease-in-out infinite';
      }
      if (statusTitle) {
        statusTitle.textContent = '⏳ جاري الاتصال بواتساب...';
        statusTitle.style.color = '#475569';
      }
      if (statusDesc) {
        statusDesc.textContent = 'يتم تهيئة الخادم تلقائياً، ينتظر لحظات...';
      }
      if (qrSection) qrSection.style.display = 'none';
      if (logoutBtn) logoutBtn.style.display = 'none';
      // Continuer le polling pour attendre le QR
      demarrerPollingWhatsApp();
    }
  } catch (e) {
    console.error('[WhatsApp UI]', e);
  }
}

// Bouton Déconnecter WhatsApp
$('wa-logout-btn')?.addEventListener('click', async () => {
  const ok = await customConfirm(
    'إلغاء ربط الجهاز',
    'هل أنت متأكد من إلغاء ربط واتساب؟ ستحتاج لمسح رمز جديد بعد ذلك.'
  );
  if (!ok) return;
  try {
    await window.boutique.logoutWhatsApp(adminSession);
    notice('تم إلغاء الربط. سيظهر رمز QR جديد خلال لحظات.');
    setTimeout(() => mettreAJourQRCodeWhatsApp(), 2000);
    demarrerPollingWhatsApp();
  } catch (err) {
    notice(err.message || 'خطأ أثناء إلغاء الربط.');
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
    notice(err.message || 'Erreur enregistrement WhatsApp.');
  }
});

// Test d'envoi WhatsApp immédiat (via Baileys — envoi direct sans ouvrir le navigateur)
$('test-whatsapp-btn')?.addEventListener('click', async () => {
  const phone = $('whatsapp-phone').value.trim() || data.whatsappPhone;
  if (!phone) return notice(t('waNotConfigured'));
  try {
    const status = await window.boutique.getWhatsAppStatus();
    if (status && status.isConnected) {
      // ✅ Connecté via Baileys : envoi direct
      const btn = $('test-whatsapp-btn');
      if (btn) { btn.disabled = true; btn.textContent = '⏳ جاري الإرسال...'; }
      try {
        await window.boutique.sendWhatsAppReport(phone);
        notice('✅ تم إرسال التقرير بنجاح عبر واتساب !');
      } finally {
        if (btn) { btn.disabled = false; btn.textContent = 'إرسال تقرير تجريبي الآن عبر واتساب'; }
      }
    } else {
      // ⚠ Pas encore connecté : fallback wa.me
      const bilanArabe = status?.bilanArabe || '';
      if (bilanArabe && status?.waUrl) {
        window.open(status.waUrl, '_blank');
        notice('واتساب غير مرتبط بعد — افتح التبويب واتساب وامسح الرمز مرة واحدة.');
      } else {
        notice('الرجاء ربط واتساب أولاً من تبويب WhatsApp في الإعدادات.');
      }
    }
  } catch (e) {
    notice(e.message || 'خطأ أثناء إرسال التقرير.');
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
  const stock = Number($('product-stock').value);
  const isEditing = Boolean(editingBarcode);

  if (!barcode || (!nameFr && !nameAr) || !Number.isFinite(price) || price <= 0 || !Number.isInteger(stock) || stock < 0) {
    return notice(!nameFr && !nameAr ? t('nameRequired') : t('checkProduct'));
  }

  // Construire la liste des codes-barres (code principal + alias)
  const aliasRaw = ($('product-barcode-aliases')?.value || '').trim();
  const aliasList = aliasRaw
    .split(/[\s,;]+/)
    .map(a => normalizeBarcodeInput(a))
    .filter(Boolean);
  const allCodes = Array.from(new Set([barcode, ...aliasList]));

  // Détection de doublon (code principal ou alias déjà utilisés)
  if (!isEditing) {
    for (const code of allCodes) {
      const existing = data.products.find(p => productMatchesCode(p, code.toLocaleLowerCase()));
      if (existing) {
        const open = await customConfirm(t('duplicateBarcodeTitle'), `${t('duplicateBarcodeMessage')}\n\n« ${existing.name} »`, '🔁');
        if (open) {
          editingBarcode = null;
          openProductDialogForEdit(existing);
        }
        return;
      }
    }
  }

  const file = $('product-image').files[0];
  let image = '';
  if (file) {
    if (file.size > 5000000) return notice(t('imageTooLarge'));
    image = await compressImage(file);
  }

  try {
    const payload = { barcode, name, nameFr, nameAr, price, stock, image, barcodes: allCodes };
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

  // Réinitialiser le mode édition
  editingBarcode = null;
  $('product-barcode').readOnly = false;
  $('product-barcode').style.opacity = '';
  if ($('product-barcode-aliases')) $('product-barcode-aliases').value = '';
  $('product-dialog-title').textContent = t('addProductTitle');
  $('product-submit-text').textContent = t('saveProduct');

  await refreshData();
  renderProductList();
  renderProducts();
  $('product-dialog').close();
});

async function validerVenteComptant() {
  if (!cart.length) return notice(t('emptyCartError'));
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const received = Number($('received').value);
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
  const filtrer = () => {
    const debut = $('audit-from')?.value;
    const fin = $('audit-to')?.value;
    const ventes = (data.history || []).filter(vente => {
      const d = dateVente(vente);
      if (Number.isNaN(d.getTime())) return false;
      const jour = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
      return (!debut || jour >= debut) && (!fin || jour <= fin);
    });

    if ($('audit-total')) {
      $('audit-total').textContent = money(ventes.reduce((s, v) => s + Number(v.total || 0), 0));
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

      const titreLigne = document.createElement('div');
      titreLigne.className = 'audit-record-header';
      titreLigne.append(
        txt('strong', `${t('receiptId')} ${vente.id} · ${saleDate(vente)}`),
        txt('span', vente.paymentMethod === 'debt' ? `${t('debtCorsi')} · ${vente.clientName || t('client')}` : (language === 'ar' ? 'نقداً' : 'Comptant'), vente.paymentMethod === 'debt' ? 'badge-debt' : 'badge-cash')
      );
      ligne.append(titreLigne);

      if (Array.isArray(vente.items)) {
        for (const article of vente.items) {
          ligne.append(txt('p', `${article.name} × ${article.quantity} — ${money(article.price * article.quantity)}`, 'audit-item-line'));
        }
      }
      ligne.append(txt('strong', `${t('totalDue')} : ${money(vente.total)}`, 'audit-record-total'));

      const cancelBtn = txt('button', `↺ ${t('cancelSaleBtn')}`, 'cancel-sale-btn');
      cancelBtn.type = 'button';
      cancelBtn.addEventListener('click', async () => {
        const ok = await customConfirm(t('cancelSaleBtn'), `${t('confirmCancelSale')}\n(${vente.id} · ${money(vente.total)})`, '⚠');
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
    mettreAJourQRCodeWhatsApp();
    // Le polling se lance automatiquement si QR en attente ou connexion en cours
  } else if (tabId === 'tab-dettes') {
    arreterPollingWhatsApp();
    window.chargerAdministrationDettes?.();
  } else if (tabId === 'tab-historique') {
    window.renderAuditHistory?.();
  } else if (tabId === 'tab-rapport') {
    renderReport();
  } else if (tabId === 'tab-produits') {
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
    startWorkTimer();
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
      titleBox.append(
        txt('strong', `${acc.firstName} ${acc.lastName}`.trim()),
        txt('small', acc.isOnline ? `🟢 ${t('onlineStatus')}` : `⚪ ${t('offlineStatus')}`, acc.isOnline ? 'acc-status online' : 'acc-status')
      );
      const statsBox = document.createElement('div');
      statsBox.className = 'account-admin-stats';
      statsBox.append(
        txt('span', `⏱ ${formatDurationHMS(acc.todayWorkedMs)}`),
        txt('span', `🎫 ${acc.todayTickets}`),
        txt('span', money(acc.todaySalesTotal))
      );
      head.append(titleBox, statsBox);

      const actions = document.createElement('div');
      actions.className = 'account-admin-actions';

      const ficheBtn = txt('button', `📄 ${t('printFicheBtn')}`, 'btn-edit');
      ficheBtn.type = 'button';
      ficheBtn.addEventListener('click', () => ouvrirClotureJournee(acc.id));

      const delBtn = txt('button', `🗑 ${t('delete')}`, 'btn-delete');
      delBtn.type = 'button';
      delBtn.addEventListener('click', async () => {
        const ok = await customConfirm(t('delete'), `${acc.firstName} ${acc.lastName}`, '🗑');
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
      actions.append(ficheBtn, delBtn);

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

      card.append(head, actions, sesWrap);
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
// LES BONS (VOUCHERS / SLIPS)
// ══════════════════════════════════════════════
function renderBons() {
  const listEl = $('bons-list');
  if (!listEl) return;
  listEl.replaceChildren();
  const query = ($('bons-search')?.value || '').trim().toLocaleLowerCase();
  const bons = (data.bons || []).filter(b =>
    !query ||
    String(b.voucherNumber || '').toLocaleLowerCase().includes(query) ||
    String(b.orderNumber || '').toLocaleLowerCase().includes(query) ||
    String(b.itemsText || '').toLocaleLowerCase().includes(query) ||
    String(b.notes || '').toLocaleLowerCase().includes(query)
  );
  if (!bons.length) {
    listEl.append(txt('p', t('emptyBons'), 'empty-state'));
    return;
  }
  for (const bon of bons) {
    const card = document.createElement('article');
    card.className = 'bon-card';
    const head = document.createElement('div');
    head.className = 'bon-card-head';
    head.append(
      txt('strong', `${bon.voucherNumber || 'BON'}${bon.orderNumber ? ` · #${bon.orderNumber}` : ''}`),
      txt('span', bon.date || '', 'bon-date-badge')
    );
    card.append(head);
    if (bon.itemsText) card.append(txt('p', bon.itemsText, 'bon-items-text'));
    if (bon.notes) card.append(txt('small', bon.notes, 'bon-notes-text'));

    const foot = document.createElement('div');
    foot.className = 'bon-card-foot';
    foot.append(txt('strong', bon.amount !== null && bon.amount !== undefined ? money(bon.amount) : '—', 'bon-amount-text'));

    const btns = document.createElement('div');
    btns.className = 'bon-card-actions';

    const editBtn = txt('button', '✏', 'btn-edit');
    editBtn.type = 'button';
    editBtn.title = t('edit');
    editBtn.addEventListener('click', () => {
      $('bon-edit-id').value = bon.id;
      $('bon-voucher-num').value = bon.voucherNumber || '';
      $('bon-order-num').value = bon.orderNumber || '';
      $('bon-amount').value = bon.amount !== null && bon.amount !== undefined ? bon.amount : '';
      $('bon-date').value = bon.date || '';
      $('bon-items').value = bon.itemsText || '';
      $('bon-notes').value = bon.notes || '';
      $('bon-voucher-num').focus();
    });

    const printBtn = txt('button', '🖨', 'btn-edit');
    printBtn.type = 'button';
    printBtn.title = t('confirmPrint');
    printBtn.addEventListener('click', () => {
      const area = $('bon-print-area');
      if (!area) return;
      area.replaceChildren();
      area.dir = language === 'ar' ? 'rtl' : 'ltr';
      const h = document.createElement('div');
      h.className = 'receipt-header';
      h.append(
        txt('div', data.shopName || 'BOUTIQUE', 'receipt-shop-name'),
        txt('div', `${t('bonVoucherNumber')}: ${bon.voucherNumber || '-'}`, 'receipt-sale-id'),
        txt('div', `${t('bonDate')}: ${bon.date || '-'}`, 'receipt-date')
      );
      area.append(h, txt('div', '', 'receipt-divider'));
      if (bon.orderNumber) area.append(txt('p', `${t('bonOrderNumber')}: ${bon.orderNumber}`));
      if (bon.itemsText) area.append(txt('p', bon.itemsText));
      if (bon.amount !== null && bon.amount !== undefined) area.append(txt('strong', `${t('bonAmount')}: ${money(bon.amount)}`));
      if (bon.notes) area.append(txt('p', bon.notes));
      document.body.classList.add('printing-bon');
      window.boutique.print().finally(() => document.body.classList.remove('printing-bon'));
    });

    const delBtn = txt('button', '🗑', 'btn-delete');
    delBtn.type = 'button';
    delBtn.addEventListener('click', async () => {
      const ok = await customConfirm(t('delete'), bon.voucherNumber || 'Bon', '🗑');
      if (!ok) return;
      const res = await window.boutique.deleteBon(bon.id);
      data.bons = res.bons || [];
      renderBons();
      notice(t('bonDeleted'));
    });

    btns.append(editBtn, printBtn, delBtn);
    foot.append(btns);
    card.append(foot);
    listEl.append(card);
  }
}

$('bon-form')?.addEventListener('submit', async event => {
  event.preventDefault();
  try {
    const res = await window.boutique.saveBon({
      id: $('bon-edit-id').value || null,
      voucherNumber: $('bon-voucher-num').value,
      orderNumber: $('bon-order-num').value,
      amount: $('bon-amount').value,
      date: $('bon-date').value,
      itemsText: $('bon-items').value,
      notes: $('bon-notes').value,
      createdBy: activeAccount ? `${activeAccount.firstName} ${activeAccount.lastName}`.trim() : ''
    });
    data.bons = res.bons || [];
    $('bon-form').reset();
    $('bon-edit-id').value = '';
    if ($('bon-date')) $('bon-date').value = isoDateKey(new Date());
    renderBons();
    notice(t('bonSaved'));
  } catch (err) {
    notice(err.message || 'Erreur');
  }
});

$('bon-reset-btn')?.addEventListener('click', () => {
  $('bon-form')?.reset();
  if ($('bon-edit-id')) $('bon-edit-id').value = '';
  if ($('bon-date')) $('bon-date').value = isoDateKey(new Date());
});

$('bons-search')?.addEventListener('input', renderBons);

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

    $('history-search')?.addEventListener('input', renderHistory);
    $('history-type-filter')?.addEventListener('change', renderHistory);
    $('history-date')?.addEventListener('change', renderHistory);

    // Bouton cyclique de mise en page
    $('pos-layout-toggle')?.addEventListener('click', cyclePosLayout);
    applyPosLayout(getActiveLayout());

    // Bouton Remboursement dans l'en-tête de la caisse
    $('open-refund')?.addEventListener('click', () => activateTab('refund'));

    // Module Remboursements
    $('refund-search')?.addEventListener('input', renderRefund);
    $('refund-barcode')?.addEventListener('input', renderRefund);
    $('refund-barcode')?.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === 'Tab') {
        e.preventDefault();
        renderRefund();
      }
    });
    renderRefund();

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
