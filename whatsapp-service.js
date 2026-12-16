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
      if (!this.stopped) {
        this.reconnectTimer = setTimeout(() => this.connect(), 10000);
      }
    }
  }

  async logout() {
    try {
      if (this.sock) {
        await this.sock.logout().catch(() => {});
      }
      this.status = 'disconnected';
      this.qrDataUrl = null;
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
      connectedPhone: this.connectedPhone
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

  // Génération du bilan journalier EN ARABE PAR DÉFAUT
  genererBilanArabe() {
    const db = this.getDatabase ? this.getDatabase() : null;
    if (!db) return '';

    const now = new Date();
    const aujourdhuiStr = getLocalDateKey(now);

    // Date en Arabe
    const optionsDate = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    const dateLisibleAr = now.toLocaleDateString('ar-DZ', optionsDate);
    const heureLisibleAr = now.toLocaleTimeString('ar-DZ', { hour: '2-digit', minute: '2-digit' });

    // Ventes du jour (en heure locale)
    const ventesDuJour = (db.sales || []).filter(s => {
      if (s.timestamp) {
        const d = new Date(s.timestamp);
        if (!Number.isNaN(d.getTime())) return getLocalDateKey(d) === aujourdhuiStr;
      }
      if (s.date && typeof s.date === 'string') {
        const match = s.date.match(/(\d{1,2})\/(\d{1,2})\/(\d{4})/);
        if (match) {
          const dStr = `${match[3]}-${match[2].padStart(2, '0')}-${match[1].padStart(2, '0')}`;
          return dStr === aujourdhuiStr;
        }
      }
      return false;
    });

    const totalTickets = ventesDuJour.length;
    const caTotal = ventesDuJour.reduce((acc, s) => acc + (Number(s.total) || 0), 0);
    const totalEspeces = ventesDuJour.filter(s => s.paymentMethod !== 'debt').reduce((acc, s) => acc + (Number(s.total) || 0), 0);
    const totalDettes = ventesDuJour.filter(s => s.paymentMethod === 'debt').reduce((acc, s) => acc + (Number(s.total) || 0), 0);

    // Versements de dettes reçus aujourd'hui (en heure locale)
    const versementsDuJour = (db.creditPayments || []).filter(p => {
      if (p.timestamp) {
        const d = new Date(p.timestamp);
        if (!Number.isNaN(d.getTime())) return getLocalDateKey(d) === aujourdhuiStr;
      }
      if (p.date && typeof p.date === 'string' && p.date.includes(aujourdhuiStr)) return true;
      return false;
    });
    const totalVersements = versementsDuJour.reduce((acc, p) => acc + (Number(p.amount) || 0), 0);

    // Total en caisse
    const soldeCaisseEspeces = totalEspeces + totalVersements;

    // Produit le plus vendu
    const quantitesParProduit = {};
    for (const v of ventesDuJour) {
      if (Array.isArray(v.items)) {
        for (const it of v.items) {
          const nom = it.nameAr || it.name || it.barcode || 'سلعة';
          quantitesParProduit[nom] = (quantitesParProduit[nom] || 0) + (Number(it.quantity) || 1);
        }
      }
    }
    const produitsTries = Object.entries(quantitesParProduit).sort((a, b) => b[1] - a[1]);
    const top1 = produitsTries[0] ? `${produitsTries[0][0]} (${produitsTries[0][1]} قطعة)` : 'لا توجد مبيعات حتى الآن';

    const nomBoutique = db.settings.shopName || 'المتجر';
    const telBoutique = db.settings.shopPhone ? `\n☎ هاتف المحل : ${db.settings.shopPhone}` : '';

    return `📊 *تقرير وحصيلة الصندوق — ${nomBoutique}*${telBoutique}
📅 *التاريخ :* ${dateLisibleAr} على الساعة ${heureLisibleAr}

🧾 *عدد الفواتير الصادرة اليوم :* ${totalTickets} فاتورة
💰 *إجمالي المبيعات (المدخول الكلي) :* ${Math.round(caTotal).toLocaleString('fr-FR')} دج
💵 *المقبوض نقداً في الصندوق :* ${Math.round(totalEspeces).toLocaleString('fr-FR')} دج
📝 *المبيعات المقيدة بالكريدي (الديون) :* ${Math.round(totalDettes).toLocaleString('fr-FR')} دج
🤝 *دفعات سداد الديون المستلمة :* ${Math.round(totalVersements).toLocaleString('fr-FR')} دج
━━━━━━━━━━━━━━━━━━━━━━
💼 *إجمالي النقدية المتوفرة في الصندوق :* ${Math.round(soldeCaisseEspeces).toLocaleString('fr-FR')} دج

🏆 *السلعة الأكثر طلباً ومبيعاً اليوم :*
👉 ${top1}

🤲 نسأل الله أن يبارك لكم في رزقكم وتجارتكم وأهلكم.
✅ تم إرسال هذا التقرير تلقائياً وبأمان من برنامج الصندوق.`;
  }

  // Envoi d'un message direct via Baileys
  async sendReportTo(phone) {
    if (!this.sock || this.status !== 'connected') {
      throw new Error('WhatsApp n’est pas connecté sur la caisse. Veuillez associer un appareil une seule fois.');
    }

    const jid = this.formatJid(phone);
    if (!jid) {
      throw new Error('Numéro de téléphone WhatsApp invalide.');
    }

    const message = this.genererBilanArabe();
    await this.sock.sendMessage(jid, { text: message });
    console.log(`[WhatsApp] Bilan envoyé avec succès au ${jid}`);
    return { success: true, message: 'Rapport WhatsApp envoyé avec succès.' };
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
