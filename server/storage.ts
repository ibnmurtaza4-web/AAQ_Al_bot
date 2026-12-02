import fs from 'fs';
import path from 'path';

export interface TelegramGroup {
  id: number;
  title: string;
  type: string;
  memberCount?: number;
  joinedAt: string;
  lastActive: string;
  messageCount: number;
  aiAlwaysActive?: boolean;
}

export interface TelegramUser {
  id: number;
  username?: string;
  first_name?: string;
  last_name?: string;
  roleplayPersona?: string;
  selectedModel?: string;
  messageCount: number;
  lastSeen: string;
  firstSeen: string;
  isBlocked?: boolean;
  blockReason?: string;
  blockedUntil?: string;
  acceptedTerms?: boolean;
  acceptedTermsAt?: string;
}

export interface ContactTicket {
  id: string;
  userId: number;
  userName: string;
  userUsername?: string;
  message: string;
  createdAt: string;
  status: 'pending' | 'replied';
  replyText?: string;
  repliedAt?: string;
  repliedBy?: string;
  adminMsgId?: number;
}

export interface GroupRuleRecord {
  chatId: number;
  rules: string;
  updatedBy: number;
  updatedAt: string;
}

export interface BroadcastRecord {
  id: string;
  message: string;
  sender: string;
  timestamp: string;
  recipientCount: number;
  successCount: number;
  failCount: number;
  targetType?: 'users' | 'groups' | 'all';
}

export interface ActivityLog {
  id: string;
  type: 'info' | 'gemini' | 'telegram' | 'admin' | 'keepalive' | 'error' | 'moderation' | 'pdf';
  message: string;
  timestamp: string;
  metadata?: any;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: string;
}

export interface BotConfig {
  botToken: string;
  ownerUsername: string;
  officialChannel: string;
  adminSecretKey: string;
  adminIds: number[];
  model: string;
  temperature: number;
  systemPrompt: string;
  policyText: string;
  roleplayMode: string;
  keepAliveEnabled: boolean;
  keepAliveIntervalMinutes: number;
  autoWelcome: boolean;
  antiProfanity: boolean;
  antiLink: boolean;
  antiSpam: boolean;
  pollingEnabled: boolean;
  connectionMode?: 'webhook' | 'polling';
  webhookUrl?: string;
  webhookSecret?: string;
  fastAiMode?: boolean;
}

export interface ModelDefinition {
  id: string;
  alias: string;
  name: string;
  description: string;
  speed: string;
  provider: 'gemini' | 'openrouter' | 'groq';
  isDefault?: boolean;
}

export const AVAILABLE_MODELS: ModelDefinition[] = [
  {
    id: 'gemini-4-hydrogen',
    alias: 'Gemini 4 Flash (Hydrogen)',
    name: '🔵 Gemini 4 Flash ⚡ (Ən Son Nəsil)',
    description: 'Ən yeni Gemini 4 nüvəsi, aktiv canlı Google internet axtarışı və yüksək məntiq',
    speed: 'Ultra Sürətli (~0.4s)',
    provider: 'gemini',
    isDefault: true
  },
  {
    id: 'gemini-3.1-flash-lite',
    alias: 'Gemini 3.1 Flash Lite',
    name: '🟢 Gemini 3.1 Flash Lite 🚀 (İldırım & Stabil)',
    description: 'Operativ reaksiya, minimum gecikmə və canlı internet axtarışı dəstəkli Flash Lite modeli',
    speed: 'İldırım Sürəti (~0.3s)',
    provider: 'gemini'
  },
  {
    id: 'openrouter/free',
    alias: 'OpenRouter Smart Auto',
    name: '🟣 OpenRouter Smart Auto 🧠 (Ağıllı Seçim)',
    description: 'Hər sorğu üçün OpenRouter şəbəkəsində aktiv olan ən güclü və sürətli modeli avtomatik seçir',
    speed: 'Adaptiv (~0.8s)',
    provider: 'openrouter'
  },
  {
    id: 'nvidia/nemotron-3-ultra-550b-a55b:free',
    alias: 'Nemotron 3 Ultra 550B',
    name: '🟣 Nemotron 3 Ultra 550B 🌌 (Dərin Analiz)',
    description: '550B parametrli yüksək məntiq, elmi təhlil və 1M kontekst pəncərəli model',
    speed: 'Analitik (~1.2s)',
    provider: 'openrouter'
  },
  {
    id: 'google/gemma-4-31b-it:free',
    alias: 'Gemma 4 31B',
    name: '🔵 Gemma 4 31B 🏛️ (Google Open)',
    description: 'Google-un ən yeni nəsil 31B açıq arxitekturalı akademik və çoxdilli modeli',
    speed: 'Sürətli (~0.7s)',
    provider: 'openrouter'
  },
  {
    id: 'nvidia/nemotron-3.5-lightning:free',
    alias: 'Nemotron 3.5 Lightning',
    name: '🟠 Nemotron 3.5 Lightning ⚡ (Sürətli)',
    description: 'Qrup dialoqları, tərcümə və sürətli sual-cavab üçün optimallaşdırılmış model',
    speed: 'Sürətli (~0.5s)',
    provider: 'openrouter'
  },
  {
    id: 'llama-3.3-70b-versatile',
    alias: 'Groq Llama 3.3 70B',
    name: '🟢 Groq Llama 3.3 70B ⚡ (LPU Sürəti)',
    description: 'Groq LPU prosessoru üzərində ani reaksiya verən 70B intellektual model',
    speed: 'Hiper Sürət (~0.2s)',
    provider: 'groq'
  },
  {
    id: 'deepseek-r1-distill-llama-70b',
    alias: 'Groq DeepSeek R1 70B',
    name: '🟢 Groq DeepSeek R1 70B 🚀 (Hiper Analiz)',
    description: 'DeepSeek R1 zəkası ilə Groq LPU sürətinin birləşməsi',
    speed: 'Hiper Sürət (~0.3s)',
    provider: 'groq'
  }
];

const DATA_DIR = path.resolve(process.cwd(), 'data');
const DATA_FILE = path.resolve(DATA_DIR, 'bot_data.json');
const BACKUP_TOKEN_FILE = path.resolve(DATA_DIR, '.bot_token');
const ROOT_TOKEN_FILE = path.resolve(process.cwd(), '.bot_token');

export const OFFICIAL_CHANNEL_URL = 'https://t.me/AAQ_Offical';

export const DEFAULT_POLICY = `📄 <b>AAQ - AHL AL QALAM GİZLİLİK VƏ İSTİFADƏ SÖZLƏŞMƏSİ</b>

🏛️ <b>Təşkilat:</b> AAQ - Ahl Al Qalam (AAG Əhl-ül Qələm)
📢 <b>Rəsmi Kanal:</b> https://t.me/AAQ_Offical

1. <b>Məqsəd:</b> Bu bot AAQ - Ahl Al Qalam elmi-maarif birliyi tərəfindən idarə olunan Google Gemini AI intellektual köməkçisidir.
2. <b>Məlumatların Qorunması:</b> İstifadəçi dialoqları və göndərilən PDF sənədləri yalnız analiz və sual-cavab məqsədilə emal edilir, üçüncü şəxslərə ötürülmür.
3. <b>Qadağalar:</b> Qeyri-qanuni fəaliyyət, təhqir, söyüş, reklam və spam qəti qadağandır.
4. <b>Moderasiya:</b> Qaydaları pozan istifadəçilər botdan məhdudlaşdırıla bilər.
5. <b>Əlaqə:</b> <code>/elaqe</code> əmri ilə AAQ Rəhbərliyinə birbaşa müraciət edə bilərsiniz.`;

export const REAL_HISTORICAL_QUOTES = [
  { text: "Bilik öyrənməyi ar bilən hər kəs, dünyada hər şeydən məhrum olar bəs.", author: "Nizami Gəncəvi", era: "Klassik Azərbaycan Ədəbiyyatı" },
  { text: "Qüvvət elmdədir, başqa cür heç kəs, heç kəsə üstünlük eyləyə bilməz.", author: "Nizami Gəncəvi", era: "İskəndərnamə" },
  { text: "Sözün də su kimi lətafəti var, hər sözü az demək daha xoş olar.", author: "Nizami Gəncəvi", era: "Sirlər Xəzinəsi" },
  { text: "Elmsiz bir kimsə heç vaxt tapmadı cananını, canını fəda qıl elmin yolunda bil cananını.", author: "Məhəmməd Füzuli", era: "Klassik Hikmət" },
  { text: "Dost bivefa, fələk birəhm, dövran bisükun, dərd çox, həmdərd yox, düşmən qəvi, tale zəbun.", author: "Məhəmməd Füzuli", era: "Dahi Azərbaycan Şairi" },
  { text: "Ürəyim deyir ki: hələ qələmin əlindədir, yaz! Sözün mürəkkəbi millətin diriliyidir.", author: "Məhəmməd Hüseyn Şəhriyar", era: "Heydərbabaya Salam" },
  { text: "Hər kimin kim zati-pakında kərəmdən zərrə var, xəlqə ehsan eyləmək hər dəm ona adət olar.", author: "Şah İsmayıl Xətai", era: "Səfəvi Dövrü" },
  { text: "Məndə sığar iki cahan, mən bu cahana sığmazam, Gövhəri-laməkan mənəm, kövnü məkana sığmazam.", author: "İmadəddin Nəsimi", era: "Hürufilik Fəlsəfəsi" },
  { text: "Yalan danışmaq acizlik əlamətidir, həqiqəti söyləmək isə mərdlikdir.", author: "Cəlil Məmmədquluzadə", era: "Molla Nəsrəddin" },
  { text: "Hər kəsin bir məqsədi, bir arzusu vardır həyatda; Mənim arzum maarifdir, millətimin oyanışıdır.", author: "Həsən bəy Zərdabi", era: "Əkinçi Qəzeti" },
  { text: "Kimsən, nəçisən, əhvəlini bilməyirsən sən, Bir yol hələ bax gör necəsən, hardasan, kimsən?", author: "Mirzə Ələkbər Sabir", era: "Hophopnamə" },
  { text: "Mənim tanrım gözəllikdir, sevgidir.", author: "Hüseyn Cavid", era: "İblis" },
  { text: "Bircə şey bilirəm, o da heç nə bilmədiyimdir.", author: "Sokrat", era: "Qədim Yunan Fəlsəfəsi" },
  { text: "Özünü tanıyan insan bütün kainatı və həqiqəti dərk edər.", author: "Platon", era: "Fəlsəfə Məktəbi" },
  { text: "Təhsilin kökləri acı, lakin meyvələri şirindir.", author: "Aristotel", era: "Antik Dövr" },
  { text: "Gələcək onu indidən quran və çalışan insanlara məxsusdur.", author: "Viktor Hüqo", era: "Səfillər" },
  { text: "Əgər xoşbəxt olmaq istəyirsənsə, başqalarının da xoşbəxtliyinə səbəb ol.", author: "Lev Tolstoy", era: "Hərb və Sülh" },
  { text: "Bilik kifayət deyil, onu tətbiq etməliyik. İstəmək kifayət deyil, hərəkət etməliyik.", author: "İohann Volfqanq Göte", era: "Faust" },
  { text: "Düşünürəmsə, deməli varam (Cogito, ergo sum).", author: "Rene Dekart", era: "Elmi Fəlsəfə" },
  { text: "Bilik gücdür.", author: "Frensis Bekon", era: "Elmi Metod" },
  { text: "Təsəvvür bilikdən daha vacibdir. Çünki bilik məhduddur, təsəvvür isə bütün kainatı əhatə edir.", author: "Albert Eynşteyn", era: "Nisbilik Nəzəriyyəsi" }
];

const DEFAULT_CONFIG: BotConfig = {
  botToken: process.env.BOT_TOKEN || process.env.TELEGRAM_BOT_TOKEN || '',
  ownerUsername: process.env.OWNER_USERNAME || 'aaq_admin',
  officialChannel: OFFICIAL_CHANNEL_URL,
  adminSecretKey: process.env.ADMIN_SECRET_KEY || 'admin_secret_key',
  adminIds: [],
  model: 'gemini-4-hydrogen',
  temperature: 0.5,
  systemPrompt: `Sən "AAQ - Ahl Al Qalam" köməkçisisən. Təbii, aydın, səmimi və ədəbi Azərbaycan dilində danış.

Cavab Qaydaları:
1. Qısa salamlaşmalara ("Salam", "Necəsən?", "Sağ ol") yalnız qısa və təbii cavab ver ("Əleykum salam!", "Yaxşıyam, sağ ol" və s.) — özün, AAQ və ya əmrlər barədə təqdimat ETMƏ.
2. Gündəlik və konkret suallara qısa, birbaşa və aydın cavab ver (1–4 cümlə). Lazımsız giriş və yekun şablonları yazma.
3. Geniş, açıq və ya dərin izah tələb edən suallara əhatəli, aydın və sistemli cavab ver.
4. "Əlbəttə", "Məmnuniyyətlə", "Bir süni intellekt olaraq..." kimi robotik ifadələr işlətmə; Türkcə və ya İngiliscə sözlər qarışdırma, orfoqrafiya və ahəng qanununa əməl et.
5. Yalnız istifadəçi birbaşa bot və ya kimlik haqqında soruşduqda AAQ (${OFFICIAL_CHANNEL_URL}) barədə məlumat ver; admin əmrləri və şəxsi məlumatları məxfi saxla.`,
  policyText: DEFAULT_POLICY,
  roleplayMode: 'default',
  keepAliveEnabled: true,
  keepAliveIntervalMinutes: 2,
  autoWelcome: true,
  antiProfanity: true,
  antiLink: true,
  antiSpam: true,
  pollingEnabled: true,
  connectionMode: 'polling',
  webhookUrl: '',
  webhookSecret: '',
  fastAiMode: true
};

export class StorageService {
  private config: BotConfig = { ...DEFAULT_CONFIG };
  private users: Map<number, TelegramUser> = new Map();
  private groups: Map<number, TelegramGroup> = new Map();
  private groupRules: Map<number, GroupRuleRecord> = new Map();
  private contactTickets: ContactTicket[] = [];
  private pendingContacts: Map<number, boolean> = new Map();
  private relayedMessages: Map<number, number> = new Map(); // adminMessageId -> userChatId
  private chatHistories: Map<number, ChatMessage[]> = new Map();
  private groupMembers: Map<number, Map<number, { id: number; first_name?: string; username?: string }>> = new Map();
  private logs: ActivityLog[] = [];
  private broadcasts: BroadcastRecord[] = [];
  private spamRateTracker: Map<number, number[]> = new Map();
  private lastUpdateId = 0;
  private maxLogs = 300;
  private maxHistoryPerUser = 20;

  constructor() {
    this.ensureDataDir();
    this.loadFromDisk();
    if (!this.config.adminIds.includes(6737477904)) {
      this.config.adminIds.push(6737477904);
    }
  }

  private ensureDataDir() {
    try {
      if (!fs.existsSync(DATA_DIR)) {
        fs.mkdirSync(DATA_DIR, { recursive: true });
      }
    } catch (err) {
      console.error('Data dir creation error:', err);
    }
  }

  private loadFromDisk() {
    try {
      let savedToken = '';

      // Check dedicated backup token files first
      if (fs.existsSync(BACKUP_TOKEN_FILE)) {
        try {
          const t = fs.readFileSync(BACKUP_TOKEN_FILE, 'utf-8').trim();
          if (t) savedToken = t;
        } catch {}
      }

      if (!savedToken && fs.existsSync(ROOT_TOKEN_FILE)) {
        try {
          const t = fs.readFileSync(ROOT_TOKEN_FILE, 'utf-8').trim();
          if (t) savedToken = t;
        } catch {}
      }

      if (fs.existsSync(DATA_FILE)) {
        const raw = fs.readFileSync(DATA_FILE, 'utf-8');
        const data = JSON.parse(raw);
        if (data.config) {
          this.config = { ...DEFAULT_CONFIG, ...data.config };
          if (!this.config.adminIds.includes(6737477904)) {
            this.config.adminIds.push(6737477904);
          }
          // Migrate old verbose/duplicate default systemPrompt & deprecated default model slugs cleanly
          if (
            this.config.systemPrompt.includes('dahi Azərbaycan aliminin') ||
            this.config.systemPrompt.includes('yeri gəldikdə istifadəçilərə bu elmi alətlərdən') ||
            this.config.systemPrompt.includes('insan kimi danış.\n\nCavab Qaydaları:')
          ) {
            this.config.systemPrompt = DEFAULT_CONFIG.systemPrompt;
          }
          if (
            this.config.model === 'gemini-2.5-flash' ||
            this.config.model === 'gemini-3.8-flash' ||
            this.config.model === 'gemini-3.7-flash' ||
            this.config.model === 'gemini-flash-latest'
          ) {
            this.config.model = 'gemini-4-hydrogen';
          }
        }
        if (typeof data.lastUpdateId === 'number' && data.lastUpdateId > 0) {
          this.lastUpdateId = data.lastUpdateId;
        }
        if (Array.isArray(data.users)) {
          const usersArr = (data.users as TelegramUser[]).map(u => {
            if (
              u.selectedModel === 'deepseek/deepseek-r1:free' ||
              u.selectedModel === 'deepseek/deepseek-chat:free' ||
              u.selectedModel === 'gemini-2.5-flash' ||
              u.selectedModel === 'gemini-3.8-flash' ||
              u.selectedModel === 'gemini-3.7-flash' ||
              u.selectedModel === 'gemini-flash-latest'
            ) {
              return { ...u, selectedModel: 'gemini-4-hydrogen' };
            }
            return u;
          });
          this.users = new Map(usersArr.map(u => [u.id, u]));
        }
        if (Array.isArray(data.groups)) {
          this.groups = new Map(data.groups.map((g: TelegramGroup) => [g.id, g]));
        }
        if (Array.isArray(data.groupRules)) {
          this.groupRules = new Map(data.groupRules.map((r: GroupRuleRecord) => [r.chatId, r]));
        }
        if (Array.isArray(data.contactTickets)) {
          this.contactTickets = data.contactTickets;
        }
        if (Array.isArray(data.broadcasts)) {
          this.broadcasts = data.broadcasts;
        }
        if (Array.isArray(data.logs)) {
          this.logs = data.logs;
        }
      }

      // Priority token restoration: Saved Token > Config Token > Environment Token
      const envToken = (process.env.BOT_TOKEN || process.env.TELEGRAM_BOT_TOKEN || '').trim();
      if (savedToken && (!this.config.botToken || this.config.botToken !== savedToken)) {
        this.config.botToken = savedToken;
      } else if (!this.config.botToken && envToken) {
        this.config.botToken = envToken;
      }

      // Ensure backup files exist with valid token
      if (this.config.botToken) {
        this.persistTokenFile(this.config.botToken);
      }
    } catch (e) {
      console.warn('Could not load saved bot data, initializing defaults', e);
    }
  }

  private persistTokenFile(token: string) {
    if (!token) return;
    try {
      this.ensureDataDir();
      fs.writeFileSync(BACKUP_TOKEN_FILE, token.trim(), 'utf-8');
      fs.writeFileSync(ROOT_TOKEN_FILE, token.trim(), 'utf-8');
    } catch (err) {
      console.warn('Token file write warning:', err);
    }
  }

  public saveToDisk() {
    try {
      this.ensureDataDir();
      if (this.config.botToken) {
        this.persistTokenFile(this.config.botToken);
      }
      const payload = {
        config: this.config,
        lastUpdateId: this.lastUpdateId,
        users: Array.from(this.users.values()),
        groups: Array.from(this.groups.values()),
        groupRules: Array.from(this.groupRules.values()),
        contactTickets: this.contactTickets.slice(0, 100),
        broadcasts: this.broadcasts.slice(-50),
        logs: this.logs.slice(-this.maxLogs),
        updatedAt: new Date().toISOString()
      };
      fs.writeFileSync(DATA_FILE, JSON.stringify(payload, null, 2), 'utf-8');
    } catch (e) {
      console.error('Error saving bot data to disk:', e);
    }
  }

  public getConfig(): BotConfig {
    return { ...this.config };
  }

  public updateConfig(partial: Partial<BotConfig>): BotConfig {
    this.config = { ...this.config, ...partial };
    this.saveToDisk();
    return { ...this.config };
  }

  public getOwnerUsername(): string {
    return this.config.ownerUsername || process.env.OWNER_USERNAME || 'aaq_admin';
  }

  public getAdminIds(): number[] {
    const ids = new Set<number>(this.config.adminIds || []);
    const ownerName = this.getOwnerUsername().replace(/^@/, '').trim().toLowerCase();
    for (const u of this.users.values()) {
      if (u.username) {
        const uName = u.username.replace(/^@/, '').trim().toLowerCase();
        if (uName && uName === ownerName) {
          ids.add(u.id);
        }
      }
    }
    return Array.from(ids);
  }

  public addAdminId(id: number): boolean {
    if (!this.config.adminIds.includes(id)) {
      this.config.adminIds.push(id);
      this.saveToDisk();
      return true;
    }
    return false;
  }

  public removeAdminId(id: number): boolean {
    this.config.adminIds = this.config.adminIds.filter(x => x !== id);
    this.saveToDisk();
    return true;
  }

  public isOwner(from: any): boolean {
    if (!from) return false;
    const username = (from.username || '').replace(/^@/, '').trim().toLowerCase();
    const ownerName = this.getOwnerUsername().replace(/^@/, '').trim().toLowerCase();
    if (ownerName && username === ownerName) return true;
    const uid = Number(from.id);
    if (uid && this.config.adminIds.includes(uid)) return true;
    return false;
  }

  public verifyAdminSecret(secret: string): boolean {
    if (!secret) return false;
    const validSecret = (this.config.adminSecretKey || process.env.ADMIN_SECRET_KEY || '').trim();
    if (!validSecret) return false;
    return secret.trim() === validSecret;
  }

  public registerOrUpdateUser(userData: {
    id: number;
    username?: string;
    first_name?: string;
    last_name?: string;
  }): TelegramUser {
    const existing = this.users.get(userData.id);
    const now = new Date().toISOString();
    if (existing) {
      existing.username = userData.username || existing.username;
      existing.first_name = userData.first_name || existing.first_name;
      existing.last_name = userData.last_name || existing.last_name;
      existing.messageCount = (existing.messageCount || 0) + 1;
      existing.lastSeen = now;
      this.users.set(userData.id, existing);
      this.saveToDisk();
      return existing;
    } else {
      const newUser: TelegramUser = {
        id: userData.id,
        username: userData.username,
        first_name: userData.first_name,
        last_name: userData.last_name,
        messageCount: 1,
        firstSeen: now,
        lastSeen: now,
        acceptedTerms: false
      };
      this.users.set(userData.id, newUser);
      this.saveToDisk();
      return newUser;
    }
  }

  public acceptTerms(userId: number): boolean {
    const user = this.users.get(userId);
    if (user) {
      user.acceptedTerms = true;
      user.acceptedTermsAt = new Date().toISOString();
      this.saveToDisk();
      return true;
    }
    return false;
  }

  public registerOrUpdateGroup(groupData: {
    id: number;
    title: string;
    type: string;
    memberCount?: number;
  }): TelegramGroup {
    const existing = this.groups.get(groupData.id);
    const now = new Date().toISOString();
    if (existing) {
      existing.title = groupData.title || existing.title;
      existing.type = groupData.type || existing.type;
      if (groupData.memberCount) existing.memberCount = groupData.memberCount;
      existing.messageCount = (existing.messageCount || 0) + 1;
      existing.lastActive = now;
      this.groups.set(groupData.id, existing);
      this.saveToDisk();
      return existing;
    } else {
      const newGroup: TelegramGroup = {
        id: groupData.id,
        title: groupData.title || 'Qrup',
        type: groupData.type || 'group',
        memberCount: groupData.memberCount,
        joinedAt: now,
        lastActive: now,
        messageCount: 1,
        aiAlwaysActive: false
      };
      this.groups.set(groupData.id, newGroup);
      this.saveToDisk();
      return newGroup;
    }
  }

  public getGroup(chatId: number): TelegramGroup | undefined {
    return this.groups.get(chatId);
  }

  public setGroupAiAlwaysActive(chatId: number, active: boolean) {
    const existing = this.groups.get(chatId);
    if (existing) {
      existing.aiAlwaysActive = active;
      this.groups.set(chatId, existing);
      this.saveToDisk();
    }
  }

  public isGroupAiAlwaysActive(chatId: number): boolean {
    return this.groups.get(chatId)?.aiAlwaysActive === true;
  }

  public recordGroupMember(chatId: number, user: { id?: number; first_name?: string; username?: string; is_bot?: boolean }) {
    if (!chatId || !user?.id || user.is_bot) return;
    let map = this.groupMembers.get(chatId);
    if (!map) {
      map = new Map();
      this.groupMembers.set(chatId, map);
    }
    map.set(user.id, {
      id: user.id,
      first_name: user.first_name,
      username: user.username
    });
  }

  public getGroupMembers(chatId: number): Array<{ id: number; first_name?: string; username?: string }> {
    const map = this.groupMembers.get(chatId);
    return map ? Array.from(map.values()) : [];
  }

  public getUser(id: number): TelegramUser | undefined {
    return this.users.get(id);
  }

  public findUser(query: string | number): TelegramUser | undefined {
    if (typeof query === 'number') return this.users.get(query);
    const clean = String(query).trim().replace(/^@/, '').toLowerCase();
    const asNum = parseInt(clean, 10);
    if (!isNaN(asNum) && this.users.has(asNum)) {
      return this.users.get(asNum);
    }
    for (const u of this.users.values()) {
      if (u.username && u.username.toLowerCase() === clean) return u;
      if (String(u.id) === clean) return u;
      if (u.first_name && u.first_name.toLowerCase() === clean) return u;
    }
    return undefined;
  }

  public isUserBlocked(id: number): { isBlocked: boolean; reason?: string; until?: string } {
    const user = this.users.get(id);
    if (!user || !user.isBlocked) {
      return { isBlocked: false };
    }
    if (user.blockedUntil) {
      const expiry = new Date(user.blockedUntil).getTime();
      if (Date.now() > expiry) {
        user.isBlocked = false;
        user.blockReason = undefined;
        user.blockedUntil = undefined;
        this.saveToDisk();
        return { isBlocked: false };
      }
    }
    return { isBlocked: true, reason: user.blockReason, until: user.blockedUntil };
  }

  public getAllUsers(): TelegramUser[] {
    return Array.from(this.users.values()).sort((a, b) => 
      new Date(b.lastSeen).getTime() - new Date(a.lastSeen).getTime()
    );
  }

  public getAllGroups(): TelegramGroup[] {
    return Array.from(this.groups.values()).sort((a, b) => 
      new Date(b.lastActive).getTime() - new Date(a.lastActive).getTime()
    );
  }

  public blockUser(id: number, reason: string = 'Qaydaların pozulması', days?: number): TelegramUser | null {
    const user = this.users.get(id);
    if (user) {
      user.isBlocked = true;
      user.blockReason = reason;
      if (days && days > 0) {
        user.blockedUntil = new Date(Date.now() + days * 24 * 60 * 60 * 1000).toISOString();
      } else {
        user.blockedUntil = undefined;
      }
      this.saveToDisk();
      return user;
    }
    return null;
  }

  public unblockUser(id: number): boolean {
    const user = this.users.get(id);
    if (user) {
      user.isBlocked = false;
      user.blockReason = undefined;
      user.blockedUntil = undefined;
      this.saveToDisk();
      return true;
    }
    return false;
  }

  public getBlockedUsers(): TelegramUser[] {
    return Array.from(this.users.values()).filter(u => u.isBlocked);
  }

  public setGroupRules(chatId: number, rules: string, updatedBy: number) {
    this.groupRules.set(chatId, {
      chatId,
      rules,
      updatedBy,
      updatedAt: new Date().toISOString()
    });
    this.saveToDisk();
  }

  public getGroupRules(chatId: number): string | null {
    const rec = this.groupRules.get(chatId);
    return rec ? rec.rules : null;
  }

  // --- CONTACT TICKET SYSTEM ---
  public addContactTicket(ticket: Omit<ContactTicket, 'id' | 'createdAt' | 'status'>): ContactTicket {
    const newTicket: ContactTicket = {
      ...ticket,
      id: 'ticket_' + Math.random().toString(36).substring(2, 9),
      createdAt: new Date().toISOString(),
      status: 'pending'
    };
    this.contactTickets.unshift(newTicket);
    this.saveToDisk();
    return newTicket;
  }

  public getContactTickets(): ContactTicket[] {
    return [...this.contactTickets];
  }

  public updateContactTicketReply(ticketId: string, replyText: string, repliedBy: string = 'AAQ Rəhbərlik'): ContactTicket | null {
    const t = this.contactTickets.find(item => item.id === ticketId);
    if (t) {
      t.status = 'replied';
      t.replyText = replyText;
      t.repliedAt = new Date().toISOString();
      t.repliedBy = repliedBy;
      this.saveToDisk();
      return t;
    }
    return null;
  }

  public setContactPending(chatId: number, pending: boolean) {
    if (pending) {
      this.pendingContacts.set(chatId, true);
    } else {
      this.pendingContacts.delete(chatId);
    }
  }

  public isContactPending(chatId: number): boolean {
    return this.pendingContacts.get(chatId) === true;
  }

  public recordRelayedMessage(adminMessageId: number, userChatId: number) {
    this.relayedMessages.set(adminMessageId, userChatId);
  }

  public getTargetChatIdForReply(replyMessageId: number): number | undefined {
    return this.relayedMessages.get(replyMessageId);
  }

  public checkSpamRate(userId: number): boolean {
    if (!this.config.antiSpam) return false;
    const now = Date.now();
    let timestamps = this.spamRateTracker.get(userId) || [];
    timestamps = timestamps.filter(t => now - t < 60000); // last 1 minute
    timestamps.push(now);
    this.spamRateTracker.set(userId, timestamps);

    return timestamps.length > 12; // >12 msgs per minute triggers spam warning
  }

  public setUserPersona(userId: number, persona: string) {
    const user = this.users.get(userId);
    if (user) {
      user.roleplayPersona = persona;
      this.saveToDisk();
    }
  }

  public setUserModel(userId: number, modelId: string) {
    const user = this.users.get(userId);
    if (user) {
      user.selectedModel = modelId;
      this.saveToDisk();
    }
  }

  public getLastUpdateId(): number {
    return this.lastUpdateId;
  }

  public setLastUpdateId(id: number) {
    if (id > this.lastUpdateId) {
      this.lastUpdateId = id;
      this.saveToDisk();
    }
  }

  public addChatMessage(userId: number, role: 'user' | 'model', text: string) {
    let history = this.chatHistories.get(userId) || [];
    history.push({ role, text, timestamp: new Date().toISOString() });
    if (history.length > this.maxHistoryPerUser) {
      history = history.slice(-this.maxHistoryPerUser);
    }
    this.chatHistories.set(userId, history);
  }

  public getChatHistory(userId: number): ChatMessage[] {
    return this.chatHistories.get(userId) || [];
  }

  public clearChatHistory(userId: number) {
    this.chatHistories.delete(userId);
  }

  public addLog(type: ActivityLog['type'], message: string, metadata?: any) {
    const logItem: ActivityLog = {
      id: Math.random().toString(36).substring(2, 9),
      type,
      message,
      timestamp: new Date().toISOString(),
      metadata
    };
    this.logs.unshift(logItem);
    if (this.logs.length > this.maxLogs) {
      this.logs = this.logs.slice(0, this.maxLogs);
    }
    if (type === 'admin' || type === 'error' || type === 'moderation') {
      this.saveToDisk();
    }
  }

  public getLogs(): ActivityLog[] {
    return [...this.logs];
  }

  public clearLogs() {
    this.logs = [];
    this.saveToDisk();
  }

  public addBroadcast(record: BroadcastRecord) {
    this.broadcasts.unshift(record);
    this.saveToDisk();
  }

  public getBroadcasts(): BroadcastRecord[] {
    return [...this.broadcasts];
  }
}

export const storage = new StorageService();
