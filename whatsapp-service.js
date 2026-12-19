const QRCode = require('qrcode');
const path = require('node:path');
const fs = require('node:fs');

let baileysModulePromise = null;
async function getBaileys() {
  try {
    return require('@whiskeysockets/baileys');
  } catch {
    if (!baileysModulePromise) {
      baileysModulePromise = import('@whiskeysockets/baileys');
    }
    return baileysModulePromise;
  }
}

function getLocalDateKey(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

class WhatsAppService {
  constructor() {
    this.sock = null;
    this.status = 'disconnected'; // 'disconnected' | 'connecting' | 'qr_ready' | 'connected'
    this.qrDataUrl = null;
    this.connectedJid = null;
    this.connectedPhone = null;
    this.sessionDir = path.join(__dirname, 'data', 'whatsapp-auth');
    this.autoTimer = null;
    this.reconnectTimer = null;
    this.stopped = false;
    this.lastAutoSentSlot = '';
    this.isSendingAuto = false;
    this.lastError = '';
    this.getDatabase = null;
    this.onStatusChange = null;
  }

  init(getDatabaseCallback, options = {}) {
    this.stopped = false;
    this.getDatabase = getDatabaseCallback;
    if (options.sessionDir) {
      this.sessionDir = options.sessionDir;
    }
    if (!fs.existsSync(this.sessionDir)) {
      fs.mkdirSync(this.sessionDir, { recursive: true });
    }
    this.connect();
    this.setupAutoScheduler();
  }

  stop() {
    this.stopped = true;
    if (this.autoTimer) {
      clearInterval(this.autoTimer);
      this.autoTimer = null;
    }
    if (this.reconnectTimer) {
      clearTimeout(this.reconnectTimer);
      this.reconnectTimer = null;
    }
    try {
      this.sock?.end?.();
    } catch {}
    this.sock = null;
  }

  async connect() {
    if (this.stopped) return;
    try {
      this.status = 'connecting';
      const { default: makeWASocket, useMultiFileAuthState, DisconnectReason } = await getBaileys();
      const { state, saveCreds } = await useMultiFileAuthState(this.sessionDir);

      // Création du socket Baileys WhatsApp avec logger silencieux
      this.sock = makeWASocket({
        auth: state,
        printQRInTerminal: false,
        logger: {
          level: 'silent',
          trace: () => {},
          debug: () => {},
          info: () => {},
          warn: () => {},
          error: () => {},
          fatal: () => {},
          child: () => this.sock?.logger || {
            level: 'silent', trace: () => {}, debug: () => {}, info: () => {}, warn: () => {}, error: () => {}, fatal: () => {}
          }
        },
        browser: ['Caisse Boutique', 'Desktop', '1.0.0'],
        syncFullHistory: false
      });

      this.sock.ev.on('creds.update', saveCreds);

      this.sock.ev.on('connection.update', async update => {
        const { connection, lastDisconnect, qr } = update;

        if (qr) {
          try {
            this.qrDataUrl = await QRCode.toDataURL(qr, { margin: 2, scale: 6 });
            this.status = 'qr_ready';
            console.log('[WhatsApp] Nouveau QR Code prêt pour association (Associer un appareil)...');
            if (this.onStatusChange) this.onStatusChange(this.getStatus());
          } catch (e) {
            console.error('[WhatsApp] Erreur conversion QR Code:', e.message);
          }
        }

        if (connection === 'open') {
          this.status = 'connected';
          this.qrDataUrl = null;
          this.lastError = '';
          this.connectedJid = this.sock.user?.id || '';
          this.connectedPhone = (this.connectedJid || '').split(':')[0].replace(/[^0-9]/g, '');
          console.log(`[WhatsApp] Connecté avec succès ! Appareil lié : ${this.connectedPhone}`);
          if (this.onStatusChange) this.onStatusChange(this.getStatus());
        }

        if (connection === 'close') {
          const statusCode = lastDisconnect?.error?.output?.statusCode;
          const shouldReconnect = statusCode !== DisconnectReason.loggedOut;
          console.log(`[WhatsApp] Connexion fermée (statut: ${statusCode}). Reconnexion : ${shouldReconnect}`);

          if (this.stopped) return;
          if (shouldReconnect) {
            this.status = 'connecting';
            this.reconnectTimer = setTimeout(() => this.connect(), 3500);
          } else {
            this.status = 'disconnected';
            this.qrDataUrl = null;
            this.connectedJid = null;
            this.connectedPhone = null;
            // Si l'utilisateur s'est déconnecté depuis son téléphone, vider la session
            try {
              fs.rmSync(this.sessionDir, { recursive: true, force: true });
              fs.mkdirSync(this.sessionDir, { recursive: true });
            } catch {}
            this.reconnectTimer = setTimeout(() => this.connect(), 2000);
          }
          if (this.onStatusChange) this.onStatusChange(this.getStatus());
        }
      });
    } catch (err) {
      console.error('[WhatsApp] Erreur initialisation Baileys:', err.message);
      this.status = 'disconnected';
      this.lastError = err.message || 'Initialisation impossible';
      if (!this.stopped) {
        this.reconnectTimer = setTimeout(() => this.connect(), 10000);
      }
    }
  }

  reconnect() {
    this.lastError = '';
    if (this.reconnectTimer) {
      clearTimeout(this.reconnectTimer);
      this.reconnectTimer = null;
    }
    try {
      this.sock?.end?.();
    } catch {}
    this.sock = null;
    this.qrDataUrl = null;
    this.status = 'connecting';
    this.connect();
    return this.getStatus();
  }

  async logout() {
    try {
      if (this.sock) {
        await this.sock.logout().catch(() => {});
      }
      this.status = 'disconnected';
      this.qrDataUrl = null;
      this.lastError = '';
      this.connectedJid = null;
      this.connectedPhone = null;
      fs.rmSync(this.sessionDir, { recursive: true, force: true });
      fs.mkdirSync(this.sessionDir, { recursive: true });
      setTimeout(() => this.connect(), 1000);
      return { success: true };
    } catch (e) {
      return { success: false, error: e.message };
    }
  }

  getStatus() {
    return {
      status: this.status, // 'connected' | 'qr_ready' | 'connecting' | 'disconnected'
      isConnected: this.status === 'connected',
      qrDataUrl: this.qrDataUrl,
      connectedPhone: this.connectedPhone,
      lastError: this.lastError || ''
    };
  }

  // Normalise un numéro pour WhatsApp JID (ex: 0550123456 -> 213550123456@s.whatsapp.net)
  formatJid(rawPhone) {
    if (!rawPhone) return null;
    let clean = String(rawPhone).replace(/[^0-9]/g, '');
    if (!clean) return null;

    // Numéros algériens commençant par 0 (05, 06, 07)
    if (clean.length === 10 && clean.startsWith('0')) {
      clean = '213' + clean.slice(1);
    } else if (clean.length === 9 && !clean.startsWith('213')) {
      clean = '213' + clean;
    }
    return `${clean}@s.whatsapp.net`;
  }

  // Génération du bilan journalier (AR ou FR) avec bénéfices fiables (hors produits sans prix d'achat)
  genererBilan(lang = 'ar') {
    const isFr = lang === 'fr';
    const cur = isFr ? 'DA' : 'دج';
    const locale = isFr ? 'fr-FR' : 'ar-DZ';
    const db = this.getDatabase ? this.getDatabase() : null;
    if (!db) return '';

    const now = new Date();
    const aujourdhuiStr = getLocalDateKey(now);
    const fmt = n => Math.round(Number(n) || 0).toLocaleString('fr-FR');

    const dateLisible = now.toLocaleDateString(locale, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
    const heureLisible = now.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });

    const isSameDay = (item, targetKey) => {
      if (item?.timestamp) {
        const d = new Date(item.timestamp);
        if (!Number.isNaN(d.getTime())) return getLocalDateKey(d) === targetKey;
      }
      if (item?.date && typeof item.date === 'string') {
        const match = item.date.match(/(\d{1,2})\/(\d{1,2})\/(\d{4})/);
        if (match) {
          return `${match[3]}-${match[2].padStart(2, '0')}-${match[1].padStart(2, '0')}` === targetKey;
        }
      }
      return false;
    };

    const getEffectiveSaleTotal = sale => {
      const total = Number(sale?.total) || 0;
      if (sale?.status === 'refunded') return 0;
      const ref = Math.min(total, Math.max(0, Number(sale?.refundedTotal) || 0));
      return Math.max(0, total - ref);
    };

    const getEffectiveItemQty = (sale, item) => {
      const qty = Number(item?.quantity) || 0;
      if (sale?.status === 'refunded') return 0;
      const ret = Math.min(qty, Math.max(0, Number(item?.refundedQty) || 0));
      return Math.max(0, qty - ret);
    };

    const ventesDuJour = (db.sales || []).filter(s => isSameDay(s, aujourdhuiStr));
    const costMap = new Map((db.products || []).map(p => [String(p.barcode || '').toLowerCase(), Number(p.costPrice) || 0]));

    let priorCashRefunds = 0;
    let totalRefundedToday = 0;
    let refundsCountToday = 0;
    const refundDetailsList = [];
    for (const s of (db.sales || [])) {
      const sameDaySale = isSameDay(s, aujourdhuiStr);
      const events = Array.isArray(s.refunds) && s.refunds.length
        ? s.refunds
        : (s.status === 'refunded' && s.refund ? [{ ...s.refund, amount: Number(s.total) || 0, items: s.items || [] }] : []);
      if (events.length) {
        for (const ev of events) {
          if (!ev?.timestamp) continue;
          const d = new Date(ev.timestamp);
          if (Number.isNaN(d.getTime()) || getLocalDateKey(d) !== aujourdhuiStr) continue;
          const amt = Number(ev.amount) || 0;
          totalRefundedToday += amt;
          refundsCountToday++;
          if (!sameDaySale && s.paymentMethod !== 'debt') priorCashRefunds += amt;
          const hhmm = d.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
          const who = ev.cashierName || s.cashierName || (isFr ? 'Caisse' : 'الصندوق');
          const names = Array.isArray(ev.items) && ev.items.length
            ? ev.items.map(i => `${i.name || i.barcode} x${i.quantity || 1}`).join(isFr ? ', ' : '، ')
            : (s.id || '');
          refundDetailsList.push({ ts: d.getTime(), line: `- ${hhmm} | ${who} : ${names} (-${fmt(amt)} ${cur})` });
        }
      } else if (s.status === 'refunded' && sameDaySale) {
        totalRefundedToday += Number(s.total) || 0;
        refundsCountToday++;
      }
    }

    const totalTickets = ventesDuJour.filter(s => s.status !== 'refunded').length;
    const caTotal = ventesDuJour.reduce((acc, s) => acc + getEffectiveSaleTotal(s), 0) - priorCashRefunds;
    const totalEspeces = ventesDuJour.filter(s => s.paymentMethod !== 'debt').reduce((acc, s) => acc + getEffectiveSaleTotal(s), 0) - priorCashRefunds;
    const totalDettes = ventesDuJour.filter(s => s.paymentMethod === 'debt').reduce((acc, s) => acc + getEffectiveSaleTotal(s), 0);

    // Calcul du bénéfice net UNIQUEMENT sur les articles ayant un prix d'achat renseigné
    let trackedRev = 0;
    let trackedCost = 0;
    let uncostedQty = 0;
    const byCashier = new Map();
    const quantitesParProduit = {};

    for (const v of ventesDuJour) {
      const cName = v.cashierName || (isFr ? 'Caisse principale' : 'الصندوق الرئيسي');
      const cAgg = byCashier.get(cName) || { tickets: 0, cash: 0, credit: 0 };
      if (v.status !== 'refunded') cAgg.tickets++;
      const eff = getEffectiveSaleTotal(v);
      if (v.paymentMethod === 'debt') cAgg.credit += eff;
      else cAgg.cash += eff;
      byCashier.set(cName, cAgg);

      if (v.status === 'refunded' || !Array.isArray(v.items)) continue;
      for (const it of v.items) {
        const netQty = getEffectiveItemQty(v, it);
        if (netQty <= 0) continue;
        const nom = isFr
          ? (it.nameFr || it.name || it.barcode || 'Article')
          : (it.nameAr || it.name || it.barcode || 'سلعة');
        quantitesParProduit[nom] = (quantitesParProduit[nom] || 0) + netQty;

        const recCost = Number(it.costPrice);
        const unitCost = Number.isFinite(recCost) && recCost > 0
          ? recCost
          : (costMap.get(String(it.barcode || '').toLowerCase()) || 0);
        if (unitCost > 0) {
          trackedRev += (Number(it.price) || 0) * netQty;
          trackedCost += unitCost * netQty;
        } else {
          uncostedQty += netQty;
        }
      }
    }
    const trackedProfit = trackedRev - trackedCost;

    const versementsDuJour = (db.creditPayments || []).filter(p => {
      if (p.timestamp) {
        const d = new Date(p.timestamp);
        if (!Number.isNaN(d.getTime())) return getLocalDateKey(d) === aujourdhuiStr;
      }
      if (p.date && typeof p.date === 'string' && p.date.includes(aujourdhuiStr)) return true;
      return false;
    });
    const totalVersements = versementsDuJour.reduce((acc, p) => acc + (Number(p.amount) || 0), 0);
    const soldeCaisseEspeces = totalEspeces + totalVersements;

    const produitsTries = Object.entries(quantitesParProduit).sort((a, b) => b[1] - a[1]);
    const top1 = produitsTries[0]
      ? `${produitsTries[0][0]} (${produitsTries[0][1]} ${isFr ? 'u.' : 'قطعة'})`
      : (isFr ? 'Aucune vente' : 'لا توجد مبيعات حتى الآن');

    const nomBoutique = db.settings.shopName || (isFr ? 'Boutique' : 'المتجر');
    const telBoutique = db.settings.shopPhone
      ? `\n${isFr ? 'Tél' : 'الهاتف'} : ${db.settings.shopPhone}`
      : '';

    const creditDetailsList = ventesDuJour
      .filter(v => v.paymentMethod === 'debt' && v.status !== 'refunded')
      .map(v => {
        const dt = v.timestamp ? new Date(v.timestamp) : null;
        const hhmm = dt && !Number.isNaN(dt.getTime())
          ? dt.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })
          : '';
        const client = v.clientName || (isFr ? 'Client' : 'زبون');
        const cashierPart = v.cashierName ? ` (${v.cashierName})` : '';
        const amt = getEffectiveSaleTotal(v);
        return {
          ts: dt ? dt.getTime() : 0,
          line: `- ${hhmm ? hhmm + ' | ' : ''}${client}${cashierPart} : -${fmt(amt)} ${cur}`
        };
      })
      .sort((a, b) => b.ts - a.ts);

    const cashierLines = [...byCashier.entries()].map(([name, st]) =>
      isFr
        ? `- ${name} : ${st.tickets} ticket(s) | ${fmt(st.cash)} ${cur}${st.credit > 0 ? ` | Crédit -${fmt(st.credit)} ${cur}` : ''}`
        : `- ${name} : ${st.tickets} فاتورة | ${fmt(st.cash)} ${cur}${st.credit > 0 ? ` | كريدي -${fmt(st.credit)} ${cur}` : ''}`
    );

    const profitLine = trackedRev > 0
      ? (isFr
          ? `\n*Bénéfice estimé (articles chiffrés) :* ${trackedProfit >= 0 ? '+' : '-'}${fmt(Math.abs(trackedProfit))} ${cur}${uncostedQty > 0 ? ` (${uncostedQty} sans prix d'achat exclus)` : ''}`
          : `\n*الربح الصافي (المواد المسعّر شراؤها) :* ${trackedProfit >= 0 ? '+' : '-'}${fmt(Math.abs(trackedProfit))} ${cur}${uncostedQty > 0 ? ` (${uncostedQty} بدون سعر شراء مستثناة)` : ''}`)
      : '';

    const refundLine = refundsCountToday > 0
      ? (isFr
          ? `\n*Remboursements déduits :* -${fmt(totalRefundedToday)} ${cur} (${refundsCountToday})`
          : `\n*المرتجعات المخصومة :* -${fmt(totalRefundedToday)} ${cur} (${refundsCountToday})`)
      : '';

    const detailsCashiers = cashierLines.length > 1 || (cashierLines.length === 1 && !byCashier.has(isFr ? 'Caisse principale' : 'الصندوق الرئيسي'))
      ? `\n\n*${isFr ? 'Détail par caissier' : 'تفاصيل حسب البائع'} :*\n${cashierLines.join('\n')}`
      : '';
    const detailsCredits = creditDetailsList.length
      ? `\n\n*${isFr ? 'Crédits accordés aujourd\'hui' : 'تفاصيل مبيعات الكريدي اليوم'} :*\n${creditDetailsList.slice(0, 12).map(c => c.line).join('\n')}`
      : '';
    const detailsRetours = refundDetailsList.length
      ? `\n\n*${isFr ? 'Retours du jour' : 'تفاصيل المرتجعات اليوم'} :*\n${refundDetailsList.sort((a, b) => b.ts - a.ts).slice(0, 10).map(r => r.line).join('\n')}`
      : '';

    if (isFr) {
      return `*CLOTURE DE JOURNEE — ${nomBoutique}*${telBoutique}
*Date :* ${dateLisible} à ${heureLisible}

*Tickets valides :* ${totalTickets}
*Chiffre d'affaires net :* ${fmt(caTotal)} ${cur}
*Encaissé espèces (net) :* ${fmt(totalEspeces)} ${cur}
*Ventes à crédit (Corsi) :* ${totalDettes > 0 ? '-' : ''}${fmt(totalDettes)} ${cur} (${creditDetailsList.length})
*Règlements de dettes reçus :* ${fmt(totalVersements)} ${cur}${refundLine}${profitLine}
----------------------
*Solde espèces en caisse :* ${fmt(soldeCaisseEspeces)} ${cur}${detailsCashiers}${detailsCredits}${detailsRetours}

*Meilleure vente :* ${top1}`;
    }

    return `*تقرير وحصيلة الصندوق — ${nomBoutique}*${telBoutique}
*التاريخ :* ${dateLisible} على الساعة ${heureLisible}

*عدد الفواتير الصالحة اليوم :* ${totalTickets} فاتورة
*صافي المبيعات :* ${fmt(caTotal)} ${cur}
*المقبوض نقداً (الصافي) :* ${fmt(totalEspeces)} ${cur}
*المبيعات بالكريدي (الديون) :* ${totalDettes > 0 ? '-' : ''}${fmt(totalDettes)} ${cur} (${creditDetailsList.length})
*دفعات سداد الديون المستلمة :* ${fmt(totalVersements)} ${cur}${refundLine}${profitLine}
----------------------
*إجمالي النقدية في الصندوق :* ${fmt(soldeCaisseEspeces)} ${cur}${detailsCashiers}${detailsCredits}${detailsRetours}

*السلعة الأكثر مبيعاً اليوم :* ${top1}`;
  }

  genererBilanArabe() {
    return this.genererBilan('ar');
  }

  // Envoi d'un message direct via Baileys
  async sendReportTo(phone, lang = 'ar') {
    if (!this.sock || this.status !== 'connected') {
      throw new Error(lang === 'fr'
        ? 'WhatsApp n’est pas encore connecté. Scannez le QR code dans Paramètres > WhatsApp.'
        : 'واتساب غير متصل حالياً. يرجى مسح رمز QR من الإعدادات > واتساب.');
    }

    const jid = this.formatJid(phone);
    if (!jid) {
      throw new Error(lang === 'fr' ? 'Numéro de téléphone WhatsApp invalide.' : 'رقم واتساب غير صالح.');
    }

    const message = this.genererBilan(lang === 'fr' ? 'fr' : 'ar');
    await this.sock.sendMessage(jid, { text: message });
    console.log(`[WhatsApp] Bilan (${lang}) envoyé avec succès au ${jid}`);
    return { success: true, message: lang === 'fr' ? 'Rapport WhatsApp envoyé avec succès.' : 'تم إرسال التقرير عبر واتساب بنجاح.' };
  }

  // Minuteur automatique sans doublons (1 seul envoi par créneau horaire)
  setupAutoScheduler() {
    if (this.autoTimer) clearInterval(this.autoTimer);
    this.autoTimer = setInterval(async () => {
      try {
        if (this.stopped || this.isSendingAuto) return;
        const db = this.getDatabase ? this.getDatabase() : null;
        if (!db || !db.settings) return;

        const autoSend = db.settings.whatsappAutoSend !== '0';
        const targetPhone = db.settings.whatsappPhone;
        const rawInterval = db.settings.whatsappIntervalHours;
        const parsedInterval = rawInterval !== undefined && rawInterval !== '' ? Number(rawInterval) : 4;
        const intervalHours = Number.isFinite(parsedInterval) ? parsedInterval : 4;

        if (!autoSend || !targetPhone || !this.sock || this.status !== 'connected') {
          return;
        }

        const now = new Date();
        const currentHour = now.getHours();
        const currentMinute = now.getMinutes();
        const slotKey = `${getLocalDateKey(now)}-${String(currentHour).padStart(2, '0')}`;

        if (this.lastAutoSentSlot === slotKey || currentMinute >= 5) {
          return;
        }

        const shouldSend =
          (intervalHours === 0 && currentHour === 21) ||
          (intervalHours > 0 && currentHour % intervalHours === 0);

        if (!shouldSend) return;

        this.isSendingAuto = true;
        try {
          console.log(`[WhatsApp Auto] Envoi automatique (créneau ${slotKey}, fréquence ${intervalHours}h)...`);
          await this.sendReportTo(targetPhone);
          this.lastAutoSentSlot = slotKey;
        } catch (err) {
          console.error('[WhatsApp Auto Error]', err.message);
        } finally {
          this.isSendingAuto = false;
        }
      } catch (err) {
        console.error('[WhatsApp Auto Scheduler Error]:', err.message);
      }
    }, 60 * 1000); // vérification chaque minute
  }
}

module.exports = new WhatsAppService();
