(() => {
  async function apiCall(endpoint, method = 'GET', body = null) {
    const options = {
      method,
      headers: { 'Content-Type': 'application/json' }
    };
    if (body) options.body = JSON.stringify(body);
    const res = await fetch(endpoint, options);
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      throw new Error(data.error || `Erreur serveur (${res.status})`);
    }
    return data;
  }

  window.boutique = {
    load: () => apiCall('/api/load'),
    verifyPin: async pin => {
      try {
        const res = await apiCall('/api/verify-pin', 'POST', { pin });
        return res.token || '';
      } catch {
        return '';
      }
    },
    changePin: (token, oldPin, newPin) => apiCall('/api/change-pin', 'POST', { token, oldPin, newPin }),
    setDebtEnabled: (token, enabled) => apiCall('/api/settings/debt-enabled', 'POST', { token, enabled }),
    loadCreditData: token => apiCall(`/api/credit/data?token=${encodeURIComponent(token)}`),
    addCreditClient: (token, client) => apiCall('/api/credit/client-add', 'POST', { token, client }),
    updateCreditClient: (token, client) => apiCall('/api/credit/client-update', 'POST', { token, client }),
    toggleCreditClient: (token, id, active) => apiCall('/api/credit/client-toggle', 'POST', { token, id, active }),
    deleteCreditClient: (token, id) => apiCall('/api/credit/client-delete', 'POST', { token, id }),
    addCreditSale: (clientId, sale) => apiCall('/api/credit/sale-add', 'POST', { clientId, sale }),
    addCreditPayment: (token, clientId, amount, note) => apiCall('/api/credit/payment-add', 'POST', { token, clientId, amount, note }),
    saveShopName: name => apiCall('/api/settings/shop-name', 'POST', { name }),
    saveShopInfo: (token, info) => apiCall('/api/settings/shop-info', 'POST', { token, ...info }),
    getZReport: () => apiCall('/api/z-report'),
    getWhatsAppStatus: () => apiCall('/api/whatsapp/status'),
    sendWhatsAppReport: (phone, lang = 'ar') => apiCall('/api/whatsapp/send-now', 'POST', { phone, lang }),
    logoutWhatsApp: token => apiCall('/api/whatsapp/logout', 'POST', { token }),
    reconnectWhatsApp: token => apiCall('/api/whatsapp/reconnect', 'POST', { token }),
    saveProduct: (product, token = '') => apiCall('/api/product/save', 'POST', { ...product, token: product.token || token }),
    quickAddProduct: product => apiCall('/api/product/quick-add', 'POST', product),
    updateProduct: (product, token = '') => apiCall('/api/product/update', 'POST', { ...product, token: product.token || token }),
    updateStock: (barcode, stock, token = '') => apiCall('/api/product/update-stock', 'POST', { barcode, stock, token }),
    deleteProduct: (barcode, token = '') => apiCall('/api/product/delete', 'POST', { barcode, token }),
    importStarterProducts: token => apiCall('/api/products/import-starters', 'POST', { token }),
    exportBackup: token => apiCall(`/api/backup/export?token=${encodeURIComponent(token)}`),
    importBackup: (token, backup) => apiCall('/api/backup/import', 'POST', { token, backup }),
    mergeJsonDatabase: (token, payload) => apiCall('/api/backup/merge', 'POST', { token, payload }),
    dismissUpdateNotice: () => apiCall('/api/update-notice/dismiss', 'POST', {}),
    getAccountsAdmin: token => apiCall(`/api/accounts/admin-data?token=${encodeURIComponent(token)}`),
    createAccount: (token, payload) => apiCall('/api/accounts/create', 'POST', { token, ...payload }),
    deleteAccount: (token, accountId) => apiCall('/api/accounts/delete', 'POST', { token, accountId }),
    resetAccountPin: (token, accountId, newPin) => apiCall('/api/accounts/reset-pin', 'POST', { token, accountId, newPin }),
    loginAccount: (accountId, pin) => apiCall('/api/accounts/login', 'POST', { accountId, pin }),
    logoutAccount: (sessionId, accountId) => apiCall('/api/accounts/logout', 'POST', { sessionId, accountId }),
    changeOwnPin: (accountId, currentPin, newPin, confirmPin) => apiCall('/api/accounts/change-own-pin', 'POST', { accountId, currentPin, newPin, confirmPin }),
    getAccountActivity: (accountId, date = '') => apiCall(`/api/accounts/activity?accountId=${encodeURIComponent(accountId)}&date=${encodeURIComponent(date)}`),
    getFicheTechnique: (accountId = '', date = '') => apiCall(`/api/fiche-technique?accountId=${encodeURIComponent(accountId)}&date=${encodeURIComponent(date)}`),
    getBons: () => apiCall('/api/bons'),
    saveBon: bon => apiCall('/api/bons/save', 'POST', { bon }),
    setBonStatus: (id, status) => apiCall('/api/bons/status', 'POST', { id, status }),
    deleteBon: id => apiCall('/api/bons/delete', 'POST', { id }),
    addProductAlias: (token, targetBarcode, aliasBarcode) => apiCall('/api/product/add-alias', 'POST', { token, targetBarcode, aliasBarcode }),
    cancelSale: (token, saleId) => apiCall('/api/sale/cancel', 'POST', { token, saleId }),
    addSale: sale => apiCall('/api/sale/add', 'POST', { sale }),
    print: () => {
      window.print();
      return Promise.resolve();
    },
    setPosLayout: (layout, accountId = '') => apiCall('/api/settings/pos-layout', 'POST', { layout, accountId }),
    setProductOrder: order => apiCall('/api/settings/product-order', 'POST', { order }),
    refundSale: payload => apiCall('/api/sale/refund', 'POST', payload),
  };
})();
