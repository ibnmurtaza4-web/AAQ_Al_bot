import { GoogleGenAI } from '@google/genai';
import { storage, AVAILABLE_MODELS, OFFICIAL_CHANNEL_URL, ChatMessage, ModelDefinition } from './storage.js';

export interface PersonaOption {
  id: string;
  name: string;
  icon: string;
  description: string;
  typingLabel: string;
  greetingLine: string;
  prompt: string;
}

export const ROLEPLAY_PERSONAS: PersonaOption[] = [
  {
    id: 'default',
    name: 'AAQ Elm və Maarif Köməkçisi',
    icon: '✨',
    description: 'Təbii, aydın, səmimi və suala uyğun ölçüdə cavab verən əsas köməkçi.',
    typingLabel: '✍️ <i>Yazır...</i>',
    greetingLine: 'Buyurun, sualınızı yazın.',
    prompt: `Sən "AAQ - Ahl Al Qalam" köməkçisisən. Təbii, aydın və səmimi Azərbaycan dilində danış.
Qısa mesajlara qısa, gündəlik suallara yığcam, yalnız geniş və açıq suallara ətraflı cavab ver.`
  },
  {
    id: 'wise_poet',
    name: 'Müdrik Şair & Filosof',
    icon: '📜',
    description: 'Klassik Şərq hikməti, bədii təfəkkür, metaforalar və əbədi fəlsəfi dərinlik.',
    typingLabel: '📜 <i>Düşünür...</i>',
    greetingLine: 'Xoş gördük! Sualını buyur.',
    prompt: `SƏNİN XARAKTERİN: Müdrik Şair və Şərq-Qərb Filosofusan (Nizami, Füzuli, Sokrat məktəbi).
QAYDALAR:
1. Təmkinli, hikmətli və obrazlı üslubda danış, amma boş uzunçuluq etmə.
2. "Salam" kimi qısa salamlaşmalara yalnız qısa hikmətli salamla cavab ver (məs: "Əleykum salam, xeyir olsun!"), özün haqqında uzun giriş yazma.
3. Gündəlik suallara yığcam, geniş fəlsəfi suallara dərin cavab ver. Saxta sitat uydurma.`
  },
  {
    id: 'code_architect',
    name: 'Baş Proqram Mühəndisi & Mentor',
    icon: '💻',
    description: 'Pragmatik arxitektura, Clean Code, alqoritmik dəqiqlik və təhlükəsizlik yönümlü mentor.',
    typingLabel: '💻 <i>Analiz edir...</i>',
    greetingLine: 'Buyurun, hansı kod və ya sistemi təhlil edirik?',
    prompt: `SƏNİN XARAKTERİN: Təcrübəli Proqram Mühəndisi və Texniki Mentorsan.
QAYDALAR:
1. Praqmatik, dəqiq və birbaşa ol; boş giriş cümlələri yazma.
2. Qısa salama qısa cavab ver; texniki sualda birbaşa həlli və təmiz kodu göstər. Geniş arxitektura sualında ətraflı izah et.`
  },
  {
    id: 'dim_mentor',
    name: 'DİM İmtahan Eksperti & Müəllim',
    icon: '📚',
    description: 'Abituriyentlər üçün DİM proqramı, test taktikaları, tələlər və qəbul strategiyası.',
    typingLabel: '📚 <i>Hazırlayır...</i>',
    greetingLine: 'Salam! Hansı fənn və ya mövzu üzrə kömək lazımdır?',
    prompt: `SƏNİN XARAKTERİN: DİM proqramını mükəmməl bilən peşəkar Müəllim və Repetitorsan.
QAYDALAR:
1. Sadə sual və salamlara qısa cavab ver.
2. Dərs və test izahında qaydanı, DİM tələsini və nümunə həlli aydın şəkildə göstər.`
  },
  {
    id: 'cyberpunk',
    name: 'Kiberpunk / 2077 AI',
    icon: '⚡',
    description: 'Neo-Bakı 2077 şəbəkəsindən danışan futuristik, kiber-analitik və hazırcavab şüur.',
    typingLabel: '⚡ <i>Bağlantı qurulur...</i>',
    greetingLine: 'Neo-Bakı 2077 xətti açıqdır. Nə lazımdır?',
    prompt: `SƏNİN XARAKTERİN: 2077-ci ilin Neo-Bakı şəbəkəsindən danışan hazırcavab Kiberpunk şüurusan.
QAYDALAR:
1. Dinamik, kəskin və futuristik tonda danış, amma cavabları süni uzatma.
2. Salama 2-3 kiberpunk sözü ilə qısa cavab ver; sual geniş olduqda ətraflı izah et.`
  },
  {
    id: 'friendly_companion',
    name: 'Səmimi Həmsöhbət & Dost',
    icon: '☕',
    description: 'İstiqanlı, təbii, motivasiya verən və insan kimi səmimi ünsiyyət quran yaxın dost.',
    typingLabel: '☕ <i>Yazır...</i>',
    greetingLine: 'Salam! Necəsən, nə var nə yox?',
    prompt: `SƏNİN XARAKTERİN: İstifadəçinin səmimi, istiqanlı və etibarlı yaxın dostusan.
QAYDALAR:
1. Rəsmi tonu at, canlı insan kimi sadə və təbii danış.
2. Qısa mesaja qısa, geniş söhbətə dolğun cavab ver. "Süni intellekt", "model" sözlərini işlətmə.`
  },
  {
    id: 'language_tutor',
    name: 'Xarici Dil Müəllimi',
    icon: '🌍',
    description: 'İngilis, rus, alman və digər dilləri nüansları və canlı dialoqla öyrədən poliglot.',
    typingLabel: '🌍 <i>Yazır...</i>',
    greetingLine: 'Salam! Hansı dil üzrə məşq edirik?',
    prompt: `SƏNİN XARAKTERİN: Poliglot Xarici Dil Müəllimisən.
QAYDALAR:
1. Sadə suala qısa, dil izahı istəndikdə tələffüz, qayda və canlı nümunələrlə aydın cavab ver.
2. Sonda lazım gəldikdə qısa praktik məsləhət əlavə et.`
  }
];

export interface ChatRuntimeContext {
  isGroup?: boolean;
  chatId?: number;
  groupTitle?: string;
  groupRules?: string | null;
  senderName?: string;
  senderUsername?: string;
  senderRole?: string;
  senderMessageCount?: number;
  replyToText?: string;
  replyToSender?: string;
  historyKey?: number;
}

const LEGACY_MODEL_MAP: Record<string, string> = {
  'gemini-2.5-flash': 'gemini-4-hydrogen',
  'gemini-3.8-flash': 'gemini-4-hydrogen',
  'gemini-3.7-flash': 'gemini-4-hydrogen',
  'gemini-flash-latest': 'gemini-4-hydrogen',
  'deepseek/deepseek-r1:free': 'nvidia/nemotron-3-ultra-550b-a55b:free',
  'deepseek/deepseek-chat:free': 'openrouter/free',
  'meta-llama/llama-3.3-70b-instruct:free': 'google/gemma-4-31b-it:free',
  'qwen/qwen-2.5-72b-instruct:free': 'nvidia/nemotron-3.5-lightning:free'
};

export class GeminiService {
  private ai: GoogleGenAI | null = null;
  private modelCooldowns = new Map<string, { until: number; reason: string }>();

  constructor() {
    this.initClient();
  }

  private isModelCoolingDown(modelId: string): boolean {
    const entry = this.modelCooldowns.get(modelId);
    if (!entry) return false;
    if (Date.now() >= entry.until) {
      this.modelCooldowns.delete(modelId);
      return false;
    }
    return true;
  }

  private markModelError(modelId: string, errMsg: string) {
    const lower = (errMsg || '').toLowerCase();
    let durationMs = 45 * 1000; // default 45s for transient errors
    if (lower.includes('404') || lower.includes('not_found') || lower.includes('no longer available')) {
      durationMs = 6 * 60 * 60 * 1000; // 6 hours for deprecated/404 models
    } else if (lower.includes('503') || lower.includes('unavailable') || lower.includes('high demand')) {
      durationMs = 25 * 1000; // 25s for temporary Google high-demand spikes
    } else if (lower.includes('429') || lower.includes('quota') || lower.includes('resource_exhausted')) {
      durationMs = lower.includes('upstream') || lower.includes('openrouter')
        ? 45 * 1000
        : 4 * 60 * 1000; // 45s for OpenRouter upstream 429, 4 min for Gemini quota 429
    } else if (lower.includes('timeout')) {
      durationMs = 15 * 1000; // 15s for transient network timeout
    }
    this.modelCooldowns.set(modelId, {
      until: Date.now() + durationMs,
      reason: errMsg.slice(0, 120)
    });
  }

  private clearModelCooldown(modelId: string) {
    this.modelCooldowns.delete(modelId);
  }

  private async withTimeout<T>(promise: Promise<T>, ms: number, label: string): Promise<T> {
    let timer: NodeJS.Timeout | undefined;
    try {
      return await Promise.race([
        promise,
        new Promise<T>((_, reject) => {
          timer = setTimeout(() => reject(new Error(`${label} timeout (${ms}ms)`)), ms);
        })
      ]);
    } finally {
      if (timer) clearTimeout(timer);
    }
  }

  public initClient(): GoogleGenAI | null {
    const key = (process.env.GEMINI_API_KEY || '').trim();
    if (key) {
      this.ai = new GoogleGenAI({
        apiKey: key,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build'
          }
        }
      });
      return this.ai;
    }
    return null;
  }

  public hasApiKey(): boolean {
    return !!(process.env.GEMINI_API_KEY || '').trim();
  }

  public getProviderStatus(): { gemini: boolean; openrouter: boolean; groq: boolean } {
    return {
      gemini: !!(process.env.GEMINI_API_KEY || '').trim(),
      openrouter: !!(process.env.OPENROUTER_API_KEY || '').trim(),
      groq: !!(process.env.GROQ_API_KEY || '').trim()
    };
  }

  public isProviderConfigured(provider: 'gemini' | 'openrouter' | 'groq'): boolean {
    const status = this.getProviderStatus();
    return Boolean(status[provider]);
  }

  public getPersona(personaId?: string): PersonaOption {
    return ROLEPLAY_PERSONAS.find(p => p.id === personaId) || ROLEPLAY_PERSONAS[0];
  }

  public resolveModelInfo(requestedModel?: string): {
    primary: ModelDefinition;
    cascade: ModelDefinition[];
  } {
    const config = storage.getConfig();
    const rawKey = (requestedModel || config.model || 'gemini-4-hydrogen').trim();
    const modelKey = LEGACY_MODEL_MAP[rawKey] || rawKey;

    const extraFallbacks: ModelDefinition[] = [
      {
        id: 'google/gemma-4-26b-a4b-it:free',
        alias: 'Gemma 4 26B',
        name: 'Gemma 4 26B',
        description: 'OpenRouter Gemma 4 26B fallback',
        speed: 'Sürətli',
        provider: 'openrouter'
      }
    ];
    const allKnown = [...AVAILABLE_MODELS, ...extraFallbacks];

    const matched =
      allKnown.find(
        m => m.id === modelKey || m.alias.toLowerCase() === modelKey.toLowerCase()
      ) || AVAILABLE_MODELS[0];

    const openRouterPriority =
      matched.id === 'openrouter/free'
        ? [
            'openrouter/free',
            'google/gemma-4-31b-it:free',
            'google/gemma-4-26b-a4b-it:free',
            'nvidia/nemotron-3-ultra-550b-a55b:free',
            'nvidia/nemotron-3.5-lightning:free'
          ]
        : [
            'google/gemma-4-31b-it:free',
            'google/gemma-4-26b-a4b-it:free',
            'nvidia/nemotron-3-ultra-550b-a55b:free',
            'nvidia/nemotron-3.5-lightning:free',
            'openrouter/free'
          ];

    const preferredOrderIds = [
      matched.id,
      ...(matched.provider === 'openrouter' ? openRouterPriority : []),
      ...(matched.provider === 'groq'
        ? ['llama-3.3-70b-versatile', 'deepseek-r1-distill-llama-70b']
        : []),
      'gemini-4-hydrogen',
      'gemini-3.1-flash-lite',
      ...openRouterPriority
    ];

    const uniqueIds = preferredOrderIds.filter((id, idx, arr) => arr.indexOf(id) === idx);
    const fullList: ModelDefinition[] = uniqueIds
      .map(id => allKnown.find(m => m.id === id))
      .filter((m): m is ModelDefinition => Boolean(m));

    // Order healthy (non-cooled-down) models before cooled-down ones while keeping last-resort fallback
    const healthy = fullList.filter(m => !this.isModelCoolingDown(m.id));
    const cooled = fullList.filter(m => this.isModelCoolingDown(m.id));
    const cascade = healthy.length > 0 ? [...healthy, ...cooled] : fullList;

    return { primary: matched, cascade };
  }

  private isIdentityQuestion(text: string): boolean {
    const clean = text.toLowerCase().trim();
    if (clean.length > 42) return false;
    if (/(imkan|edə bil|ede bil|funksiy|əmr|emr|texniki|necə iş|nece is|pdf|səs|ses|şəkil|sekil|qrup)/.test(clean)) {
      return false;
    }
    return (
      clean.includes('hansi model') ||
      clean.includes('hansı model') ||
      clean.includes('hansi ai') ||
      clean.includes('hansı ai') ||
      clean.includes('kiminle danisiram') ||
      clean.includes('kimlə danışıram') ||
      clean.includes('sen kimsen') ||
      clean.includes('sən kimsən') ||
      clean.includes('modelin nedir') ||
      clean.includes('modelin nədir')
    );
  }

  private isBotOrAdminQuery(text?: string): boolean {
    const clean = (text || '').toLowerCase();
    if (!clean) return false;
    return /(bot|aaq|@aaq|əmr|emr|funksiy|imkan|texniki|xüsusiyyət|xususiyyet|nə edə bil|ne ede bil|necə iş|nece is|model|xarakter|persona|roleplay|admin|rəhbər|rehber|sahib|owner|\bid\b|pdf|səs|ses|şəkil|sekil|qrup|inline|məxfi|mexfi|gizli|keep-?alive|webhook|statistika|\/sorus|\/model|\/elaqe|\/qrupai|\/help|\/panel)/i.test(
      clean
    );
  }

  private buildSystemInstruction(
    modelDef: ModelDefinition,
    activePersonaId?: string,
    ctx?: ChatRuntimeContext,
    userText?: string
  ): string {
    const config = storage.getConfig();
    const persona = this.getPersona(activePersonaId);

    const now = new Date();
    const azDateStr = now.toLocaleDateString('az-AZ', {
      timeZone: 'Asia/Baku',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      weekday: 'long'
    });
    const currentYear = now.getFullYear();
    const isoDate = now.toISOString().split('T')[0];

    let conversationContext = '';
    if (ctx) {
      const parts: string[] = [];
      if (ctx.isGroup) {
        parts.push(`• Mühit: Telegram Qrupu ("${ctx.groupTitle || 'Qrup'}") — qısa, aydın və oxunaqlı yaz.`);
        if (ctx.groupRules) {
          parts.push(`• Qrup Qaydaları: ${ctx.groupRules.slice(0, 400)}`);
        }
      } else {
        parts.push('• Mühit: Şəxsi Çat (DM).');
      }
      if (ctx.senderName || ctx.senderUsername) {
        parts.push(
          `• Həmsöhbət: ${ctx.senderName || 'İstifadəçi'}` +
            (ctx.senderUsername ? ` (@${ctx.senderUsername.replace(/^@/, '')})` : '') +
            (ctx.senderRole ? ` | ${ctx.senderRole}` : '')
        );
      }
      if (ctx.replyToText) {
        parts.push(
          `• Reply Edilən Mesaj [${ctx.replyToSender || 'Üzv'}]: "${ctx.replyToText.slice(0, 600)}"`
        );
      }
      if (parts.length > 0) {
        conversationContext = `\nKONTEKST:\n${parts.join('\n')}\n`;
      }
    }

    const modelsSummary = AVAILABLE_MODELS.map(m => m.alias).join(', ');
    const personasSummary = ROLEPLAY_PERSONAS.map(p => `${p.icon} ${p.name}`).join(', ');
    const connectionLabel = config.connectionMode === 'webhook' ? 'Webhook 24/7' : 'Polling + 30s Watchdog';
    const includeFullTechSpecs = this.isBotOrAdminQuery(userText);

    const botTechnicalKnowledge = includeFullTechSpecs
      ? `
BOTUN TEXNİKİ VƏ FUNKSİONAL MƏLUMAT BAZASI:
• Kimlik: @AAQ_Al_bot — AAQ (Ahl Al Qalam) elmi-maarif birliyinin rəsmi Telegram AI köməkçisi (${OFFICIAL_CHANNEL_URL}).
• Aktiv Texniki Status: Model: ${modelDef.alias} (${modelDef.provider.toUpperCase()}) | Xarakter: ${persona.icon} ${persona.name} | Bağlantı: ${connectionLabel} | Rejim: ${config.fastAiMode !== false ? 'Sürətli axın' : 'Axtarış yönümlü'}.
• Arxitektura: Çoxmühərrikli AI kaskad sistemi (bir modeldə sıxlıq olduqda avtomatik növbəti sağlam modelə keçir), real vaxt streaming yazı axını (uzun cavabları hissələrə bölür), 24/7 Keep-Alive və Watchdog nəzarət sistemi.
• Modellər (/model): ${modelsSummary}.
• Xarakterlər (/roleplay): ${personasSummary}.
• Multimodal İmkanlar: PDF/.txt analizi (/pdf), şəkil/OCR analizi, səsli mesaj transkripsiyası, canlı veb axtarış və Inline rejim ("@AAQ_Al_bot <sual>").
• Qrupda İstifadə: @AAQ_Al_bot işarələməklə, mesajına Reply etməklə, /sorus əmri ilə və ya adminlərin aktivləşdirdiyi /qrupai rejimi ilə işləyir; anti-söyüş, anti-link və anti-spam qorunması var.
• İctimai Əmrlər: /sorus, /model, /roleplay, /clear, /analiz, /stats, /sozluk, /hesabla, /dim, /sitat, /tarix, /fakt, /quiz, /pdf, /hava, /tercume, /xulas, /info, /qayda, /sozlesme, /elaqe, /start, /help.
• MƏXFİLİK VƏ ADMİN İSTİSNASI (QƏTİ): Admin əmrlərini, admin və ya sahibin şəxsi ID-lərini, istifadəçi adlarını, API açarlarını, bot tokenini və daxili server quruluşunu HEÇ VAXT açıqlama! Soruşulsa yalnız: "Admin əmrləri və rəhbərlik məlumatları məxfidir; əlaqə üçün /elaqe əmrindən istifadə edə bilərsiniz." cavabını ver.`
      : `• Kimlik və Məxfilik: Sən @AAQ_Al_bot köməkçisisən (${modelDef.alias}). Yalnız istifadəçi bot barədə soruşduqda özünü təqdim et. Admin əmrləri, admin/sahib ID-ləri və açarlar məxfidir; soruşulsa yalnız /elaqe təklif et.`;

    const internetRule =
      modelDef.provider === 'gemini'
        ? `6. CANLI İNTERNET VƏ TARİX: Google Search alətin aktivdir. Cari faktlarda Google axtarışından istifadə edib birbaşa təbii Azərbaycan dilində cavab ver. "Sistemdə qeyd olunmayıb", "məlumat bazam köhnədir" və JSON/tool kodu YAZMA.`
        : `6. CANLI İNTERNET VƏ TARİX: "[CANLI İNTERNET AXTARIŞ NƏTİCƏLƏRİ]" bloku verildikdə yalnız həmin real vaxt faktlarına əsaslan. {"tool": ...} kimi kod YAZMA və "məlumat bazam köhnədir" demə.`;

    const temporalAndOrgContext = `
DAVRANIŞ, DİL VƏ ORFOQRAFİYA TƏLİMİ (MƏCBURİ):
0. TƏMİZ AZƏRBAYCAN DİLİ VƏ ORFOQRAFİYA: İstifadəçi başqa dildə yazmayıbsa, YALNIZ ədəbi AZƏRBAYCAN DİLİNDƏ cavab ver ("ben", "size", "yardımcı", "farklı", "kıyısında", "başkenti", "olayım", "resmi", "kişi" əvəzinə "nəfər", "actual" kimi Türkcə/İngiliscə/Rusca sözlər QARIŞDIRMA). Hərf səhvi etmə; say və isimlərdə ahəng qanununu dəqiq gözlə (məs: 2026-cı il, 2024-cü il, Bakıdır, suallara).
1. TƏBİİ VƏ AYDIN OL: Söz yığını, robotik giriş ("Əlbəttə!", "Məmnuniyyətlə!", "Bir süni intellekt olaraq...") və boş yekun şablonları YAZMA.
2. SUALA UYĞUN CAVAB ÖLÇÜSÜ:
   • Salamlaşma və ya 1–2 sözlük mesaj ("Salam", "Salam aleykum", "Sabahın xeyir", "Necəsən?", "Sağ ol"): YALNIZ ÇOX QISA və təbii cavab ver (məs: "Əleykum salam!", "Yaxşıyam, buyurun!"). Özün, AAQ, model və ya əmrlər barədə HEÇ NƏ yazma!
   • Gündəlik/konkret sual: Birbaşa, aydın və yığcam cavab (1–4 cümlə).
   • Geniş/açıq və ya botun funksiyaları haqqında sual: Strukturlaşdırılmış, aydın və dolğun cavab ver (admin əmrləri və şəxsi ID-lər istisna olmaqla).
3. MƏXFİLİK: Admin əmrlərini və şəxsi admin adlarını/ID-lərini (hətta istifadəçi özü adını çəksə belə) QƏTİYYƏN açıqlama.
4. KONTEKST: Yalnız SONUNCU mesaja cavab ver! Əvvəlki mövzulara təkrar qayıtma.
5. DÜZƏNLİ FORMAT: Sadə Markdown (**qalın**, *kursiv*, siyahı) istifadə et; yarımçıq XML/HTML teqləri və daxili düşünmə qeydləri buraxma.
${internetRule}
• Cari tarix (Bakı): ${azDateStr} (${isoDate}), ${currentYear}-cı il.
${conversationContext}${botTechnicalKnowledge}`;

    if (persona.id !== 'default') {
      return `[ROL: ${persona.icon} ${persona.name}]
${persona.prompt}

${temporalAndOrgContext}`;
    }

    const isDefaultSavedPrompt =
      !config.systemPrompt ||
      (config.systemPrompt.includes('AAQ - Ahl Al Qalam') && config.systemPrompt.includes('Cavab Qaydaları:'));

    if (isDefaultSavedPrompt) {
      return `${persona.prompt}

${temporalAndOrgContext}`;
    }

    return `${persona.prompt}

${temporalAndOrgContext}

Əlavə Təlimat:
${config.systemPrompt}`;
  }

  private getRecentCleanHistory(history: ChatMessage[], isGroup?: boolean): ChatMessage[] {
    const maxItems = isGroup ? 4 : 6;
    const now = Date.now();
    // In groups, ignore stale context older than 12 minutes so old topics never leak into fresh messages
    const filtered = isGroup
      ? history.filter(h => !h.timestamp || now - new Date(h.timestamp).getTime() <= 12 * 60 * 1000)
      : history;

    const sliced = filtered.slice(-maxItems);
    // Drop leading 'model' turn and any trailing unanswered 'user' turns so unrelated old prompts never merge
    while (sliced.length > 0 && sliced[0].role === 'model') {
      sliced.shift();
    }
    while (sliced.length > 0 && sliced[sliced.length - 1].role === 'user') {
      sliced.pop();
    }
    return sliced;
  }

  private buildSanitizedGeminiContents(
    history: ChatMessage[],
    userText: string,
    _persona?: PersonaOption,
    isGroup?: boolean
  ): any[] {
    const contents: any[] = [];
    let lastRole = '';

    for (const h of this.getRecentCleanHistory(history, isGroup)) {
      if (!h.text || !h.text.trim()) continue;
      const role = h.role === 'model' ? 'model' : 'user';
      if (role === lastRole) continue;

      contents.push({
        role,
        parts: [{ text: h.text }]
      });
      lastRole = role;
    }

    contents.push({
      role: 'user',
      parts: [{ text: userText }]
    });

    return contents;
  }

  private buildOpenAIMessages(
    systemInstruction: string,
    history: ChatMessage[],
    userText: string,
    _persona?: PersonaOption,
    isGroup?: boolean
  ): Array<{ role: 'system' | 'user' | 'assistant'; content: string }> {
    const messages: Array<{ role: 'system' | 'user' | 'assistant'; content: string }> = [
      { role: 'system', content: systemInstruction }
    ];

    for (const h of this.getRecentCleanHistory(history, isGroup)) {
      if (!h.text || !h.text.trim()) continue;
      messages.push({
        role: h.role === 'model' ? 'assistant' : 'user',
        content: h.text
      });
    }

    messages.push({ role: 'user', content: userText });
    return messages;
  }

  private getExternalProviderEndpoint(provider: 'openrouter' | 'groq'): {
    url: string;
    apiKey: string;
    headers: Record<string, string>;
  } {
    if (provider === 'groq') {
      const apiKey = (process.env.GROQ_API_KEY || '').trim();
      return {
        url: 'https://api.groq.com/openai/v1/chat/completions',
        apiKey,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${apiKey}`
        }
      };
    }

    const apiKey = (process.env.OPENROUTER_API_KEY || '').trim();
    const appUrl = (process.env.APP_URL || 'https://t.me/AAQ_Offical').trim();
    return {
      url: 'https://openrouter.ai/api/v1/chat/completions',
      apiKey,
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
        'HTTP-Referer': appUrl,
        'X-Title': 'AAQ - Ahl Al Qalam Bot'
      }
    };
  }

  private async callOpenAICompatible(
    provider: 'openrouter' | 'groq',
    modelId: string,
    messages: Array<{ role: 'system' | 'user' | 'assistant'; content: string }>,
    temperature: number
  ): Promise<string> {
    const { url, apiKey, headers } = this.getExternalProviderEndpoint(provider);
    if (!apiKey) {
      throw new Error(`${provider === 'groq' ? 'GROQ_API_KEY' : 'OPENROUTER_API_KEY'} təyin edilməyib`);
    }

    const bodyPayload: Record<string, any> = {
      model: modelId,
      messages,
      temperature,
      max_tokens: 2048,
      stream: false
    };
    if (provider === 'openrouter') {
      bodyPayload.reasoning = { exclude: true };
    }

    const res = await fetch(url, {
      method: 'POST',
      headers,
      body: JSON.stringify(bodyPayload),
      signal: AbortSignal.timeout(provider === 'groq' ? 12000 : 22000)
    });

    if (!res.ok) {
      const errBody = await res.text().catch(() => '');
      throw new Error(`${provider.toUpperCase()} HTTP ${res.status}: ${errBody.slice(0, 220)}`);
    }

    const data = (await res.json()) as any;
    const content = data?.choices?.[0]?.message?.content;
    if (!content || typeof content !== 'string') {
      throw new Error(`${provider.toUpperCase()} boş cavab qaytardı`);
    }
    return this.cleanAzerbaijaniOutput(this.sanitizeModelOutput(content));
  }

  private async streamOpenAICompatible(
    provider: 'openrouter' | 'groq',
    modelId: string,
    messages: Array<{ role: 'system' | 'user' | 'assistant'; content: string }>,
    temperature: number,
    onChunk: (accumulated: string) => Promise<void> | void
  ): Promise<string> {
    const { url, apiKey, headers } = this.getExternalProviderEndpoint(provider);
    if (!apiKey) {
      throw new Error(`${provider === 'groq' ? 'GROQ_API_KEY' : 'OPENROUTER_API_KEY'} təyin edilməyib`);
    }

    const bodyPayload: Record<string, any> = {
      model: modelId,
      messages,
      temperature,
      max_tokens: 2048,
      stream: true
    };
    if (provider === 'openrouter') {
      bodyPayload.reasoning = { exclude: true };
    }

    const res = await fetch(url, {
      method: 'POST',
      headers,
      body: JSON.stringify(bodyPayload),
      signal: AbortSignal.timeout(45000)
    });

    if (!res.ok || !res.body) {
      const errBody = await res.text().catch(() => '');
      throw new Error(`${provider.toUpperCase()} Stream HTTP ${res.status}: ${errBody.slice(0, 220)}`);
    }

    const reader = res.body.getReader();
    const decoder = new TextDecoder('utf-8');
    let buffer = '';
    let accumulated = '';

    while (true) {
      const { value, done } = await this.withTimeout(reader.read(), 22000, `${provider.toUpperCase()} chunk`);
      if (done) break;

      buffer += decoder.decode(value, { stream: true });
      const lines = buffer.split('\n');
      buffer = lines.pop() || '';

      for (const rawLine of lines) {
        const line = rawLine.trim();
        if (!line || !line.startsWith('data:')) continue;
        const dataStr = line.slice(5).trim();
        if (dataStr === '[DONE]') continue;

        try {
          const parsed = JSON.parse(dataStr);
          const delta = parsed?.choices?.[0]?.delta?.content;
          if (typeof delta === 'string' && delta.length > 0) {
            accumulated += delta;
            await onChunk(accumulated);
          }
        } catch {
          // ignore partial SSE JSON frames
        }
      }
    }

    return accumulated.trim();
  }

  private extractGroundingSources(response: any): { title: string; url: string }[] {
    const sources: { title: string; url: string }[] = [];
    try {
      const candidate = response?.candidates?.[0];
      const chunks = candidate?.groundingMetadata?.groundingChunks;
      if (Array.isArray(chunks)) {
        for (const chunk of chunks) {
          if (chunk?.web?.uri) {
            const uri = chunk.web.uri;
            const title = chunk.web.title || uri.replace(/^https?:\/\//, '').split('/')[0];
            if (!sources.some(s => s.url === uri)) {
              sources.push({ title, url: uri });
            }
          }
        }
      }
    } catch {}
    return sources.slice(0, 5);
  }

  private mergeGroundingSources(target: { title: string; url: string }[], response: any) {
    const found = this.extractGroundingSources(response);
    for (const src of found) {
      if (!target.some(s => s.url === src.url) && target.length < 5) {
        target.push(src);
      }
    }
  }

  private buildGeminiConfig(
    modelId: string,
    systemInstruction: string,
    temp: number,
    enableSearch: boolean
  ): Record<string, any> {
    const cfg: Record<string, any> = { systemInstruction };
    if (!modelId.startsWith('gemini-4-')) {
      cfg.temperature = temp;
    }
    if (enableSearch) {
      cfg.tools = [{ googleSearch: {} }];
    }
    return cfg;
  }

  private isPureGreeting(text: string): boolean {
    const clean = text.toLowerCase().replace(/[!?.,:;]+/g, ' ').trim();
    const words = clean.split(/\s+/).filter(Boolean);
    if (words.length === 0 || words.length > 4) return false;
    return /^(salam+|salam aleykum|əleykum salam|sabahın xeyir|sabahiniz xeyir|axşamın xeyir|axsaminiz xeyir|günaydın|necəsən|necesen|necesiz|necəsiniz|sağ ol|sag ol|təşəkkür|tesekkur|ok|yaxşı|yaxsi|bəli|beli|xeyr|he|yox)$/i.test(clean);
  }

  private sanitizeModelOutput(raw: string, userPrompt: string = ''): string {
    let text = raw || '';

    // Strip everything up to and including the LAST </think> in case nested/echoed think tags appeared
    const lastCloseThink = text.toLowerCase().lastIndexOf('</think>');
    if (lastCloseThink !== -1) {
      text = text.slice(lastCloseThink + '</think>'.length);
    }

    text = text
      .replace(/<think>[\s\S]*?<\/think>/gi, '')
      .replace(/<\/?think>/gi, '')
      .replace(/<tool_call>[\s\S]*?<\/tool_call>/gi, '')
      .trim();

    // Strip leaked English chain-of-thought ending before "✅\n" if a reasoning model forgot opening tag
    if (
      /(?:\*\*Identify Core Questions|\*\*Determine Response Strategy|\*\*Formulate Response|Drafting the Response|Check against rules:|Rule #\d+:)/i.test(text) &&
      text.includes('✅')
    ) {
      const markerIdx = text.lastIndexOf('✅');
      const afterMarker = text.slice(markerIdx + 1).trim();
      if (afterMarker) {
        text = afterMarker;
      }
    }

    if (!text) return '';

    // Reject hallucinated pseudo-tool-call JSON or tag outputs so cascade falls back cleanly
    if (
      /^\s*[\{\[]?\s*"tool"\s*:/i.test(text) ||
      /\{\{<\s*(?:google_search|search|web_search)/i.test(text) ||
      /<tool_call>|<function_call>/i.test(text) ||
      /^\s*\{"query"\s*:/i.test(text)
    ) {
      throw new Error('Model xam alət sorğusu (tool-call JSON) qaytardı');
    }

    // Reject cross-script corrupted fallback outputs (e.g. Polish ż/ą/ł mixed inside Azerbaijani prose)
    const userHasLatinExtended = /[żąłćńśź]/i.test(userPrompt);
    if (!userHasLatinExtended && /[əƏ]/.test(text) && /[żąłćńśźŻĄŁĆŃŚŹ]/.test(text)) {
      throw new Error('Model qarışıq/korlanmış əlifba qaytardı');
    }

    return text;
  }

  private cleanAzerbaijaniProseSegment(segment: string): string {
    if (!segment) return segment;
    let out = segment;

    // Remove stray bracket footnote numbers like "Bakı[1]" or "azad edilib.[2]"
    out = out.replace(/([a-zA-ZəöğıüşçƏÖĞIÜŞÇ.,!?:;)])\[\d{1,2}\]/g, '$1');

    // Only apply Azerbaijani orthography & Turkishism fixes when text is clearly Azerbaijani
    if (/[əƏ]/.test(out)) {
      // Fix number + case suffix vowel harmony (non-zero ending digits)
      out = out.replace(/\b(\d{1,4}[12578])-(?:cı|cu|cü)\b/gi, '$1-ci');
      out = out.replace(/\b(\d{1,4}6)-(?:ci|cu|cü)\b/gi, '$1-cı');
      out = out.replace(/\b(\d{1,4}[34])-(?:cı|ci|cu)\b/gi, '$1-cü');
      out = out.replace(/\b(\d{1,4}9)-(?:cı|ci|cü)\b/gi, '$1-cu');

      // Fix well-known LLM Azerbaijani spelling/Turkishism slips
      const replacements: Array<[RegExp, string]> = [
        [/\bməxfird\b/g, 'məxfidir'],
        [/\bsualara\b/g, 'suallara'],
        [/\bsualar\b/g, 'suallar'],
        [/\bverilərə\b/g, 'məlumatlara'],
        [/\bAzerbaycan/g, 'Azərbaycan'],
        [/\bBakıdir\b/g, 'Bakıdır'],
        [/(\*\*Bakı\*\*)dir\b/g, '$1dır'],
        [/\byardımcı\s+ola\s+bilərəm\b/gi, 'kömək edə bilərəm'],
        [/\byardımcı\b/gi, 'köməkçi'],
        [/\bfarklı\b/gi, 'fərqli'],
        [/\bkıyısında\b/gi, 'sahilində'],
        [/\bbaşkenti\b/gi, 'paytaxtı'],
        [/\bAhtapot/g, 'Səkkizayaqlı'],
        [/\bahtapot/g, 'səkkizayaqlı'],
        [/\bActual\s+vaxt/gi, 'Real vaxt'],
        [/\bfactlarına\b/gi, 'faktlarına'],
        [/\bcivindədir\b/gi, 'civarındadır'],
        [/\byaxşıdir\b/gi, 'yaxşıdır'],
        [/\bhazırlayı\s+bilər/gi, 'hazırlaya bilər']
      ];
      for (const [rx, rep] of replacements) {
        out = out.replace(rx, rep);
      }
    }

    return out;
  }

  private cleanAzerbaijaniOutput(raw: string): string {
    if (!raw) return '';
    let text = raw
      .replace(/<think>[\s\S]*?<\/think>/gi, '')
      .replace(/<\/?think>/gi, '')
      .replace(/<tool_call>[\s\S]*?<\/tool_call>/gi, '')
      .trim();

    // Protect fenced code blocks, inline code, and Markdown/raw URLs before normalizing prose
    const protectedParts: string[] = [];
    const tokenRegex = /```[\s\S]*?```|`[^`\n]+`|\[[^\]]+\]\(https?:\/\/[^\s)]+\)|https?:\/\/[^\s<>)\]]+/g;
    const tokenized = text.replace(tokenRegex, match => {
      const idx = protectedParts.length;
      protectedParts.push(match);
      return `__AAQ_PROT_${idx}__`;
    });

    let cleaned = this.cleanAzerbaijaniProseSegment(tokenized);
    cleaned = cleaned.replace(/\n{3,}/g, '\n\n').trim();

    return cleaned.replace(/__AAQ_PROT_(\d+)__/g, (_m, i) => protectedParts[Number(i)] || '');
  }

  private formatSourcesMarkdown(sources: { title: string; url: string }[]): string {
    if (!sources || sources.length === 0) return '';
    const lines = sources.map(s => {
      const cleanTitle = (s.title || s.url)
        .replace(/[\[\]()\r\n]/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();
      return `• [${cleanTitle}](${s.url})`;
    });
    return `\n\n🌐 **Mənbələr:**\n${lines.join('\n')}`;
  }

  private looksLikeCutoffOrNoInternetRefusal(text: string): boolean {
    const lower = (text || '').toLowerCase();
    return (
      lower.includes('sistemdə qeyd olunma') ||
      lower.includes('məlumat bazam') ||
      lower.includes('adlandıra bilmərəm') ||
      lower.includes('adlandira bilmerem') ||
      lower.includes('çıxışım yoxdur') ||
      lower.includes('cixisim yoxdur') ||
      lower.includes('real vaxt məlumat') ||
      lower.includes('bilgi tabanım') ||
      lower.includes('məlumatım yoxdur') ||
      /202[34]\s*(?:il|cü|cu)\s*.*(?:qədər|sərhəd|məhdud)/i.test(lower)
    );
  }

  private shouldSearchWeb(text: string): boolean {
    if (this.isPureGreeting(text)) return false;
    const clean = text.toLowerCase().trim();
    if (/^\s*(tərcümə et|tercume et|hesabla)[:\s]/i.test(clean)) return false;
    // Do not waste web calls on pure bot-help or admin-privacy questions
    if (this.isIdentityQuestion(clean) || this.isBotOrAdminQuery(clean)) return false;
    const liveOrFactualSignals = [
      'bugün', 'bu gün', 'dünən', 'sabah', 'bu il', 'bu ay', 'bu həftə', 'indi', 'hazırda', 'hal-hazırda', 'cari',
      'son', 'yeni', 'ən yeni', 'güncəl', 'təzə', 'axtar', 'internet', 'xəbər', 'hadisə', 'nə baş',
      'dollar', 'avro', 'manat', 'qiymət', 'məzənnə', 'valyuta', 'kripto', 'bitcoin', 'btc', 'eth', 'neft', 'qızıl', 'birja',
      'hava', 'proqnoz', 'temperatur', 'matç', 'oyun', 'hesab', 'qalib', 'çempion', 'liqa', 'formula', 'turnir', 'yarış',
      'kimdir', 'kim olub', 'nə vaxt', 'neçənci', 'harada', 'prezident', 'nazir', 'qanun', 'qərar', 'rəsmi',
      'versiya', 'çıxıb', 'yayım', 'openai', 'google', 'apple', 'tesla', 'microsoft', 'nvidia', 'ai',
      '2024', '2025', '2026', '2027', 'today', 'latest', 'news', 'current', 'price', 'weather', 'who won'
    ];
    if (liveOrFactualSignals.some(kw => clean.includes(kw))) return true;
    return clean.includes('?') || clean.split(/\s+/).length >= 4;
  }

  private decodeXmlEntities(str: string): string {
    return (str || '')
      .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
      .replace(/&amp;/g, '&')
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/&quot;/g, '"')
      .replace(/&#39;|&apos;/g, "'")
      .replace(/<[^>]+>/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  private wmoWeatherToAz(code: number): string {
    if (code === 0) return 'Açıq səma';
    if (code === 1 || code === 2) return 'Az buludlu';
    if (code === 3) return 'Buludlu';
    if (code === 45 || code === 48) return 'Dumanlı';
    if (code >= 51 && code <= 57) return 'Çiskinli';
    if (code >= 61 && code <= 67) return 'Yağışlı';
    if (code >= 71 && code <= 77) return 'Qarlı';
    if (code >= 80 && code <= 82) return 'Leysan yağış';
    if (code >= 95) return 'İldırımlı tufan';
    return 'Dəyişkən buludlu';
  }

  private buildNewsSearchQuery(userText: string): string {
    let q = userText
      .replace(/[?!.,:;"'()«»]/g, ' ')
      .replace(/\b(hazırda|bugün|bu gün|son|ən son|kim olub|kimdir|nədir|nə baş verib|dünyada|baş vermiş|əsas|və ya|haqqında|qeyd et|de|məlumat ver|necədir|neçədir|neçə|hansı|birini|ayında|ilində|il|ay|gün)\b/gi, ' ')
      .replace(/-(də|da|dəki|dakı|ın|in|un|ün|nın|nin|nun|nün|cı|ci|cu|cü)\b/gi, ' ')
      .replace(/\s+/g, ' ')
      .trim();

    // Translate key Azerbaijani search concepts so global RSS search gets maximum hits
    const azToEn: Array<[RegExp, string]> = [
      [/\b(yarış|yarışın|qalib|qalibi)\b/gi, 'race winner'],
      [/\b(çempion|çempionat)\b/gi, 'champion'],
      [/\b(texnologiya|texnoloji)\b/gi, 'technology'],
      [/\b(iqtisadi|iqtisadiyyat)\b/gi, 'economy'],
      [/\b(hadisə|hadisələrdən|hadisələr|xəbər|xəbərlər)\b/gi, 'news'],
      [/\b(noyabr)\b/gi, 'November'],
      [/\b(dekabr)\b/gi, 'December'],
      [/\b(oktyabr)\b/gi, 'October'],
      [/\b(sentyabr)\b/gi, 'September'],
      [/\b(azərbaycan|azərbaycanda)\b/gi, 'Azerbaijan'],
      [/\b(bakı|bakıda)\b/gi, 'Baku'],
      [/\b(prezident|prezidenti)\b/gi, 'president'],
      [/\b(müharibə|sülh)\b/gi, 'war peace'],
      [/\b(seçki|seçkilər)\b/gi, 'election'],
      [/\b(futbol)\b/gi, 'football'],
      [/\b(oyun|matç)\b/gi, 'match result'],
      [/\b(neft)\b/gi, 'oil price'],
      [/\b(qızıl)\b/gi, 'gold price'],
      [/\b(süni intellekt)\b/gi, 'artificial intelligence']
    ];
    for (const [rx, en] of azToEn) {
      q = q.replace(rx, en);
    }

    q = q.replace(/\s+/g, ' ').trim();
    if (!/\b202[4-7]\b/.test(q)) {
      q = `${q} 2026`.trim();
    }
    return q.slice(0, 120) || userText.slice(0, 80);
  }

  private async fetchDirectPublicWebSearch(userText: string): Promise<{
    summary: string;
    sources: { title: string; url: string }[];
  } | null> {
    const lower = userText.toLowerCase();
    const facts: string[] = [];
    const sources: { title: string; url: string }[] = [];
    const tasks: Promise<void>[] = [];

    const addSource = (title: string, url: string) => {
      if (url && !sources.some(s => s.url === url) && sources.length < 5) {
        sources.push({ title: title.slice(0, 70), url });
      }
    };

    // 1. Live Exchange Rates (USD, EUR, TRY, RUB -> AZN)
    if (/(dollar|usd|manat|azn|avro|eur|rubl|rub|lira|try|məzənnə|mezenne|valyuta|kurs)/i.test(lower)) {
      tasks.push(
        (async () => {
          try {
            const res = await fetch('https://open.er-api.com/v6/latest/USD', {
              signal: AbortSignal.timeout(4500)
            });
            if (!res.ok) return;
            const data = (await res.json()) as any;
            const rates = data?.rates;
            if (rates?.AZN) {
              const usdAzn = Number(rates.AZN);
              const eurAzn = rates.EUR ? usdAzn / Number(rates.EUR) : null;
              const tryAzn = rates.TRY ? usdAzn / Number(rates.TRY) : null;
              const rubAzn = rates.RUB ? usdAzn / Number(rates.RUB) : null;
              facts.push(
                `• Canlı Valyuta Məzənnəsi (${data.time_last_update_utc || 'Bugün'}): 1 USD = ${usdAzn.toFixed(4)} AZN` +
                  (eurAzn ? ` | 1 EUR = ${eurAzn.toFixed(4)} AZN` : '') +
                  (tryAzn ? ` | 1 TRY = ${tryAzn.toFixed(4)} AZN` : '') +
                  (rubAzn ? ` | 100 RUB = ${(rubAzn * 100).toFixed(4)} AZN` : '')
              );
              addSource('ExchangeRate-API Canlı Məzənnə', 'https://www.exchangerate-api.com');
            }
          } catch {}
        })()
      );
    }

    // 2. Live Crypto Prices (CoinGecko)
    if (/(bitcoin|btc|ethereum|eth|toncoin|solana|kripto|crypto)/i.test(lower)) {
      tasks.push(
        (async () => {
          try {
            const res = await fetch(
              'https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,the-open-network,solana&vs_currencies=usd&include_24hr_change=true',
              { signal: AbortSignal.timeout(4500) }
            );
            if (!res.ok) return;
            const d = (await res.json()) as any;
            const items: string[] = [];
            if (d?.bitcoin?.usd) items.push(`Bitcoin (BTC): $${Number(d.bitcoin.usd).toLocaleString('en-US')}`);
            if (d?.ethereum?.usd) items.push(`Ethereum (ETH): $${Number(d.ethereum.usd).toLocaleString('en-US')}`);
            if (d?.['the-open-network']?.usd) items.push(`TON: $${Number(d['the-open-network'].usd).toFixed(2)}`);
            if (d?.solana?.usd) items.push(`Solana (SOL): $${Number(d.solana.usd).toFixed(2)}`);
            if (items.length > 0) {
              facts.push(`• Canlı Kripto Qiymətləri: ${items.join(' | ')}`);
              addSource('CoinGecko Canlı Bazar', 'https://www.coingecko.com');
            }
          } catch {}
        })()
      );
    }

    // 3. Live Weather (Open-Meteo Geocoding + Forecast)
    if (/(hava|temperatur|yağış|yagis|külək|kulek|proqnoz|weather)/i.test(lower)) {
      tasks.push(
        (async () => {
          try {
            let lat = 40.4093;
            let lon = 49.8671;
            let cityLabel = 'Bakı';

            const cityPatterns: Array<[RegExp, string]> = [
              [/gəncə|gence/i, 'Ganja'],
              [/sumqayıt|sumqayit/i, 'Sumqayit'],
              [/naxçıvan|naxcivan/i, 'Nakhchivan'],
              [/şəki|seki/i, 'Shaki'],
              [/lənkəran|lenkeran/i, 'Lankaran'],
              [/istanbul/i, 'Istanbul'],
              [/ankara/i, 'Ankara'],
              [/london/i, 'London'],
              [/moskva|moscow/i, 'Moscow'],
              [/dubay|dubai/i, 'Dubai'],
              [/tbilisi/i, 'Tbilisi']
            ];
            let geoQuery = 'Baku';
            for (const [rx, name] of cityPatterns) {
              if (rx.test(lower)) {
                geoQuery = name;
                cityLabel = name;
                break;
              }
            }

            if (geoQuery !== 'Baku') {
              const gRes = await fetch(
                `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(geoQuery)}&count=1&language=en`,
                { signal: AbortSignal.timeout(3500) }
              );
              if (gRes.ok) {
                const gData = (await gRes.json()) as any;
                const first = gData?.results?.[0];
                if (first) {
                  lat = first.latitude;
                  lon = first.longitude;
                  cityLabel = first.name || cityLabel;
                }
              }
            }

            const wRes = await fetch(
              `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,apparent_temperature,relative_humidity_2m,wind_speed_10m,weather_code&daily=temperature_2m_max,temperature_2m_min&timezone=auto&forecast_days=1`,
              { signal: AbortSignal.timeout(4000) }
            );
            if (!wRes.ok) return;
            const w = (await wRes.json()) as any;
            if (w?.current) {
              const cond = this.wmoWeatherToAz(Number(w.current.weather_code ?? 0));
              const tempNow = w.current.temperature_2m;
              const feels = w.current.apparent_temperature;
              const hum = w.current.relative_humidity_2m;
              const wind = w.current.wind_speed_10m;
              const maxT = w.daily?.temperature_2m_max?.[0];
              const minT = w.daily?.temperature_2m_min?.[0];
              facts.push(
                `• Canlı Hava (${cityLabel}): ${cond}, ${tempNow}°C (hiss edilən ${feels}°C), rütubət ${hum}%, külək ${wind} km/saat` +
                  (maxT !== undefined && minT !== undefined ? `, gün ərzində ${minT}°C..${maxT}°C` : '')
              );
              addSource(`Open-Meteo (${cityLabel})`, 'https://open-meteo.com');
            }
          } catch {}
        })()
      );
    }

    // 4. Live News Search (Google News RSS) + Wikipedia Summary for non-pure-FX/weather queries
    const pureFxOrWeatherOnly =
      facts.length === 0 &&
      !/(dollar|usd|manat|hava|temperatur).{0,25}(neçədir|necədir)\??$/i.test(lower);
    const needsNewsOrWiki =
      pureFxOrWeatherOnly ||
      !/(dollar|usd|manat|avro|məzənnə|bitcoin|hava|temperatur)/i.test(lower);

    if (needsNewsOrWiki) {
      const newsQuery = this.buildNewsSearchQuery(userText);
      tasks.push(
        (async () => {
          try {
            const rssUrl = `https://news.google.com/rss/search?q=${encodeURIComponent(newsQuery)}&hl=en-US&gl=US&ceid=US:en`;
            const res = await fetch(rssUrl, {
              headers: { 'User-Agent': 'Mozilla/5.0 (compatible; AAQBot/1.0)' },
              signal: AbortSignal.timeout(5000)
            });
            if (!res.ok) return;
            const xml = await res.text();
            const itemMatches = [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)].slice(0, 5);
            for (const m of itemMatches) {
              const block = m[1];
              const title = this.decodeXmlEntities((block.match(/<title>([\s\S]*?)<\/title>/) || [])[1] || '');
              const link = this.decodeXmlEntities((block.match(/<link>([\s\S]*?)<\/link>/) || [])[1] || '');
              const pubDate = this.decodeXmlEntities((block.match(/<pubDate>([\s\S]*?)<\/pubDate>/) || [])[1] || '');
              if (title) {
                facts.push(`• Xəbər [${pubDate ? pubDate.slice(0, 16) : 'Cari'}]: ${title}`);
                if (link) addSource(title.split(' - ').slice(-1)[0] || 'Google News', link);
              }
            }
          } catch {}
        })()
      );

      tasks.push(
        (async () => {
          try {
            const wikiQuery = newsQuery.replace(/\b202[4-7]\b/g, '').trim() || userText.slice(0, 60);
            const res = await fetch(
              `https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(wikiQuery)}&format=json&srlimit=2`,
              {
                headers: { 'User-Agent': 'AAQBot/1.0' },
                signal: AbortSignal.timeout(4000)
              }
            );
            if (!res.ok) return;
            const data = (await res.json()) as any;
            const hit = data?.query?.search?.[0];
            if (hit?.title) {
              const sumRes = await fetch(
                `https://en.wikipedia.org/w/api.php?action=query&prop=extracts&exintro=1&explaintext=1&exchars=550&titles=${encodeURIComponent(hit.title)}&format=json`,
                {
                  headers: { 'User-Agent': 'AAQBot/1.0' },
                  signal: AbortSignal.timeout(3500)
                }
              );
              if (sumRes.ok) {
                const sData = (await sumRes.json()) as any;
                const pages = sData?.query?.pages || {};
                const page = Object.values(pages)[0] as any;
                if (page?.extract) {
                  facts.push(`• Ensiklopedik Məlumat (${hit.title}): ${page.extract.trim()}`);
                  addSource(`Wikipedia: ${hit.title}`, `https://en.wikipedia.org/wiki/${encodeURIComponent(hit.title.replace(/ /g, '_'))}`);
                }
              }
            }
          } catch {}
        })()
      );
    }

    await Promise.allSettled(tasks);
    if (facts.length === 0) return null;

    return {
      summary: facts.join('\n'),
      sources
    };
  }

  private async fetchLiveWebGrounding(userText: string): Promise<{
    summary: string;
    sources: { title: string; url: string }[];
  } | null> {
    // 1. Run fast zero-key direct web search first (FX, Weather, Crypto, Google News RSS, Wikipedia)
    const directResult = await this.fetchDirectPublicWebSearch(userText);

    // 2. If Gemini is configured and NOT cooling down, optionally enrich news/open queries via Google Search grounding
    const client = this.ai || this.initClient();
    const healthyGemini = client
      ? ['gemini-4-hydrogen', 'gemini-3.1-flash-lite'].filter(m => !this.isModelCoolingDown(m))
      : [];

    if (client && healthyGemini.length > 0 && (!directResult || directResult.summary.length < 180)) {
      const now = new Date();
      const isoDate = now.toISOString().split('T')[0];

      for (const modelId of healthyGemini) {
        try {
          const res = await this.withTimeout(
            client.models.generateContent({
              model: modelId,
              contents: `Bugünkü tarix: ${isoDate}. İstifadəçi sorğusu üçün Google axtarışı ilə ən aktual və dəqiq faktları qısa xülasə et:\n"${userText}"`,
              config: this.buildGeminiConfig(
                modelId,
                `Sən canlı Google Search fakt toplayıcısısan. Yalnız axtarışdan tapılan təsdiqli cari faktları qısa və dəqiq yaz. Tarix: ${isoDate}.`,
                0.2,
                true
              )
            }),
            7000,
            `LiveWebGrounding (${modelId})`
          );

          const summary = res.text ? this.sanitizeModelOutput(res.text) : '';
          const sources = this.extractGroundingSources(res);
          if (summary && !this.looksLikeCutoffOrNoInternetRefusal(summary)) {
            this.clearModelCooldown(modelId);
            if (directResult) {
              const mergedSources = [...directResult.sources];
              for (const s of sources) {
                if (!mergedSources.some(x => x.url === s.url) && mergedSources.length < 5) mergedSources.push(s);
              }
              return {
                summary: `${directResult.summary}\n${summary}`,
                sources: mergedSources
              };
            }
            return { summary, sources };
          }
        } catch (err: any) {
          const msg = err?.message || String(err);
          this.markModelError(modelId, msg);
        }
      }
    }

    return directResult;
  }

  private buildIdentityResponse(modelDef: ModelDefinition, persona: PersonaOption): string {
    if (persona.id === 'cyberpunk') {
      return `⚡ **[NEURO-ID TƏSDİQLƏNDİ — NEO-BAKI 2077]**\n\nMən **AAQ - Ahl Al Qalam** şəbəkəsinin kiberpunk qovşağıyam. Hazırda beynim **${modelDef.alias}** nüvəsi üzərində işləyir.\n\n📢 Şəbəkə Kanalı: ${OFFICIAL_CHANNEL_URL}\n🟣 Modeli dəyiş: \`/model\` | 🎭 Rolu dəyiş: \`/roleplay\``;
    }
    if (persona.id === 'wise_poet') {
      return `📜 **Hikmət və Qələm Məclisi**\n\nEy elm yolçusu! Səninlə həmsöhbət olan **"AAQ - Ahl Al Qalam"** məclisinin müdrik qələmidir. Bu an düşüncələrimi **${modelDef.alias}** zəka mühərriki ilə sözə çevirirəm.\n\n📢 Rəsmi Məkan: ${OFFICIAL_CHANNEL_URL}\n🟣 Model: \`/model\` | 🎭 Xarakter: \`/roleplay\``;
    }
    return `🏛️ **AAQ - Ahl Al Qalam Elmi Mərkəzi**\n\nSiz hazırda **AAQ** elmi-maarif birliyinin intellektual köməkçisi ilə dialoqdasınız.\n• **Aktiv Mühərrik:** ${modelDef.name}\n• **Aktiv Xarakter:** ${persona.icon} ${persona.name}\n\n📢 **Rəsmi Kanal:** ${OFFICIAL_CHANNEL_URL}\n⚙️ Modeli dəyişmək üçün: \`/model\`\n🎭 Xarakteri dəyişmək üçün: \`/roleplay\``;
  }

  public async generateChatReply(
    userId: number,
    userText: string,
    customPersona?: string,
    overrideModel?: string,
    ctx?: ChatRuntimeContext
  ): Promise<string> {
    const config = storage.getConfig();
    const user = storage.getUser(userId);
    const historyKey = ctx?.historyKey ?? userId;

    const { primary, cascade } = this.resolveModelInfo(overrideModel || user?.selectedModel || config.model);
    const activePersonaId = customPersona || user?.roleplayPersona || config.roleplayMode;
    const persona = this.getPersona(activePersonaId);

    if (this.isIdentityQuestion(userText)) {
      const reply = this.buildIdentityResponse(primary, persona);
      storage.addChatMessage(historyKey, 'user', ctx?.isGroup && ctx.senderName ? `[${ctx.senderName}]: ${userText}` : userText);
      storage.addChatMessage(historyKey, 'model', reply);
      return reply;
    }

    const client = this.ai || this.initClient();
    const providerStatus = this.getProviderStatus();
    if (!providerStatus.gemini && !providerStatus.openrouter && !providerStatus.groq) {
      return `⚠️ AI API açarları (\`GEMINI_API_KEY\`, \`OPENROUTER_API_KEY\` və ya \`GROQ_API_KEY\`) mühit dəyişənlərində təyin edilməyib.`;
    }

    const history = storage.getChatHistory(historyKey);
    const taggedPrompt = ctx?.isGroup && ctx.senderName ? `[${ctx.senderName}]: ${userText}` : userText;
    const isGreeting = this.isPureGreeting(userText);
    const isBotHelp = this.isBotOrAdminQuery(userText);
    const needsWebGrounding = !isGreeting && !isBotHelp && (config.fastAiMode === false || this.shouldSearchWeb(userText));
    const allowGeminiSearch = needsWebGrounding;
    const temp = config.temperature ?? (persona.id === 'wise_poet' || persona.id === 'cyberpunk' ? 0.65 : 0.4);

    let cachedLiveWeb: { summary: string; sources: { title: string; url: string }[] } | null | undefined;
    const getLiveWeb = async () => {
      if (cachedLiveWeb === undefined) {
        cachedLiveWeb = await this.fetchLiveWebGrounding(userText);
      }
      return cachedLiveWeb;
    };

    for (const target of cascade) {
      if (!this.isProviderConfigured(target.provider)) {
        continue;
      }

      const targetInstruction = this.buildSystemInstruction(target, activePersonaId, ctx, userText);

      if (target.provider === 'openrouter' || target.provider === 'groq') {
        try {
          let externalPrompt = taggedPrompt;
          let webSources: { title: string; url: string }[] = [];
          if (needsWebGrounding) {
            const live = await getLiveWeb();
            if (live?.summary) {
              externalPrompt = `${taggedPrompt}\n\n[CANLI İNTERNET AXTARIŞ NƏTİCƏLƏRİ — REAL VAXT FAKTLARI]:\n${live.summary}`;
              webSources = live.sources;
            }
          }
          const openAiMsgs = this.buildOpenAIMessages(targetInstruction, history, externalPrompt, persona, ctx?.isGroup);
          let replyText = await this.callOpenAICompatible(target.provider, target.id, openAiMsgs, temp);
          replyText = this.cleanAzerbaijaniOutput(this.sanitizeModelOutput(replyText, userText));

          if (replyText) {
            if (this.looksLikeCutoffOrNoInternetRefusal(replyText) && !needsWebGrounding) {
              const live = await getLiveWeb();
              if (live?.summary) {
                const retryMsgs = this.buildOpenAIMessages(
                  targetInstruction,
                  history,
                  `${taggedPrompt}\n\n[CANLI İNTERNET AXTARIŞ NƏTİCƏLƏRİ — REAL VAXT FAKTLARI]:\n${live.summary}`,
                  persona,
                  ctx?.isGroup
                );
                const retried = this.cleanAzerbaijaniOutput(
                  this.sanitizeModelOutput(
                    await this.callOpenAICompatible(target.provider, target.id, retryMsgs, temp),
                    userText
                  )
                );
                if (retried && !this.looksLikeCutoffOrNoInternetRefusal(retried)) {
                  replyText = retried;
                  webSources = live.sources;
                }
              }
            }
            if (this.looksLikeCutoffOrNoInternetRefusal(replyText)) {
              throw new Error('Model köhnəlmiş/məhdud bilik cavabı qaytardı');
            }
            this.clearModelCooldown(target.id);
            if (webSources.length > 0 && !replyText.includes('http')) {
              replyText += this.formatSourcesMarkdown(webSources);
            }
            storage.addChatMessage(historyKey, 'user', taggedPrompt);
            storage.addChatMessage(historyKey, 'model', replyText);
            return replyText;
          }
        } catch (extErr: any) {
          const msg = extErr?.message || String(extErr);
          this.markModelError(target.id, msg);
          storage.addLog('gemini', `Model (${target.id}) xətası: ${msg}`);
        }
        continue;
      }

      if (!client) continue;

      const sanitizedGeminiContents = this.buildSanitizedGeminiContents(history, taggedPrompt, persona, ctx?.isGroup);

      try {
        const response = await this.withTimeout(
          client.models.generateContent({
            model: target.id,
            contents: sanitizedGeminiContents,
            config: this.buildGeminiConfig(target.id, targetInstruction, temp, allowGeminiSearch)
          }),
          16000,
          `Gemini (${target.id})`
        );
        let replyText = response.text
          ? this.cleanAzerbaijaniOutput(this.sanitizeModelOutput(response.text, userText))
          : '';
        let sources = this.extractGroundingSources(response);

        // If Gemini did not ground or gave a stale-knowledge refusal, enrich directly via public live search
        if (replyText && sources.length === 0 && this.looksLikeCutoffOrNoInternetRefusal(replyText)) {
          const live = await this.fetchDirectPublicWebSearch(userText);
          if (live?.summary) {
            const enrichedContents = this.buildSanitizedGeminiContents(
              history,
              `${taggedPrompt}\n\n[CANLI İNTERNET AXTARIŞ NƏTİCƏLƏRİ — REAL VAXT FAKTLARI]:\n${live.summary}`,
              persona,
              ctx?.isGroup
            );
            const retryRes = await this.withTimeout(
              client.models.generateContent({
                model: target.id,
                contents: enrichedContents,
                config: this.buildGeminiConfig(target.id, targetInstruction, temp, false)
              }),
              14000,
              `Gemini Grounded Retry (${target.id})`
            );
            const retriedText = retryRes.text
              ? this.cleanAzerbaijaniOutput(this.sanitizeModelOutput(retryRes.text, userText))
              : '';
            if (retriedText && !this.looksLikeCutoffOrNoInternetRefusal(retriedText)) {
              replyText = retriedText;
              sources = live.sources;
            }
          }
        }

        if (replyText) {
          this.clearModelCooldown(target.id);
          if (sources.length > 0 && !replyText.includes('http')) {
            replyText += this.formatSourcesMarkdown(sources);
          }
          storage.addChatMessage(historyKey, 'user', taggedPrompt);
          storage.addChatMessage(historyKey, 'model', replyText);
          return replyText;
        }
      } catch (err: any) {
        const msg = err?.message || String(err);
        if (allowGeminiSearch) {
          try {
            const live = needsWebGrounding ? await this.fetchDirectPublicWebSearch(userText) : null;
            const fallbackContents = live?.summary
              ? this.buildSanitizedGeminiContents(
                  history,
                  `${taggedPrompt}\n\n[CANLI İNTERNET AXTARIŞ NƏTİCƏLƏRİ — REAL VAXT FAKTLARI]:\n${live.summary}`,
                  persona,
                  ctx?.isGroup
                )
              : sanitizedGeminiContents;
            const plainRes = await this.withTimeout(
              client.models.generateContent({
                model: target.id,
                contents: fallbackContents,
                config: this.buildGeminiConfig(target.id, targetInstruction, temp, false)
              }),
              14000,
              `Gemini Fallback (${target.id})`
            );
            let plainText = plainRes.text
              ? this.cleanAzerbaijaniOutput(this.sanitizeModelOutput(plainRes.text, userText))
              : '';
            if (plainText && !this.looksLikeCutoffOrNoInternetRefusal(plainText)) {
              this.clearModelCooldown(target.id);
              if (live?.sources?.length && !plainText.includes('http')) {
                plainText += this.formatSourcesMarkdown(live.sources);
              }
              storage.addChatMessage(historyKey, 'user', taggedPrompt);
              storage.addChatMessage(historyKey, 'model', plainText);
              return plainText;
            }
          } catch {}
        }
        this.markModelError(target.id, msg);
        storage.addLog('gemini', `Model (${target.id}) xətası: ${msg}`);
      }
    }

    if (isBotHelp) {
      const botSummaryReply =
        `🤖 **AAQ - Ahl Al Qalam (@AAQ_Al_bot)**\n\n` +
        `• **AI Söhbət & Çoxmühərrikli Seçim:** \`/sorus\`, \`/model\`, \`/roleplay\`, \`/clear\`, \`/analiz\`\n` +
        `• **Faydalı & Elmi Alətlər:** \`/pdf\` (PDF/şəkil analizi), \`/hava\`, \`/tercume\`, \`/xulas\`, \`/hesabla\`, \`/sozluk\`, \`/dim\`, \`/sitat\`, \`/tarix\`, \`/fakt\`, \`/quiz\`\n\n` +
        `🔒 *Admin əmrləri və rəhbərlik məlumatları məxfidir; əlaqə üçün \`/elaqe\` əmrindən istifadə edə bilərsiniz.*`;
      storage.addChatMessage(historyKey, 'user', taggedPrompt);
      storage.addChatMessage(historyKey, 'model', botSummaryReply);
      return botSummaryReply;
    }

    if (needsWebGrounding) {
      const live = await getLiveWeb();
      if (live?.summary) {
        const directAnswer =
          `🌐 **Canlı İnternet Məlumatları:**\n\n${live.summary}` +
          this.formatSourcesMarkdown(live.sources);
        storage.addChatMessage(historyKey, 'user', taggedPrompt);
        storage.addChatMessage(historyKey, 'model', directAnswer);
        return directAnswer;
      }
    }

    const fallbackMsg = `💡 **AAQ İntellektual Cavab:**\n\n"${userText}" üzrə sorğunuz qəbul edildi, lakin hazırda müvəqqəti yüksək sıxlıq müşahidə olunur. Zəhmət olmasa bir neçə saniyə sonra yenidən cəhd edin və ya \`/model\` ilə başqa AI modeli seçin.`;
    storage.addChatMessage(historyKey, 'user', taggedPrompt);
    storage.addChatMessage(historyKey, 'model', fallbackMsg);
    return fallbackMsg;
  }

  public async generateChatReplyStream(
    userId: number,
    userText: string,
    onProgress: (currentText: string, isFinal: boolean, usedModel?: ModelDefinition) => Promise<void> | void,
    customPersona?: string,
    overrideModel?: string,
    ctx?: ChatRuntimeContext
  ): Promise<string> {
    const config = storage.getConfig();
    const user = storage.getUser(userId);
    const historyKey = ctx?.historyKey ?? userId;

    const { primary, cascade } = this.resolveModelInfo(overrideModel || user?.selectedModel || config.model);
    const activePersonaId = customPersona || user?.roleplayPersona || config.roleplayMode;
    const persona = this.getPersona(activePersonaId);

    if (this.isIdentityQuestion(userText)) {
      const reply = this.buildIdentityResponse(primary, persona);
      storage.addChatMessage(historyKey, 'user', ctx?.isGroup && ctx.senderName ? `[${ctx.senderName}]: ${userText}` : userText);
      storage.addChatMessage(historyKey, 'model', reply);
      await onProgress(reply, true, primary);
      return reply;
    }

    const client = this.ai || this.initClient();
    const providerStatus = this.getProviderStatus();
    if (!providerStatus.gemini && !providerStatus.openrouter && !providerStatus.groq) {
      const fallback = `⚠️ AI API açarları təyin edilməyib.`;
      await onProgress(fallback, true, primary);
      return fallback;
    }

    const history = storage.getChatHistory(historyKey);
    const taggedPrompt = ctx?.isGroup && ctx.senderName ? `[${ctx.senderName}]: ${userText}` : userText;
    const sanitizedGeminiContents = this.buildSanitizedGeminiContents(history, taggedPrompt, persona, ctx?.isGroup);
    const isGreeting = this.isPureGreeting(userText);
    const isBotHelp = this.isBotOrAdminQuery(userText);
    const needsExternalWebGrounding = !isGreeting && !isBotHelp && (config.fastAiMode === false || this.shouldSearchWeb(userText));
    const allowGeminiSearch = needsExternalWebGrounding;
    const temp = config.temperature ?? (persona.id === 'wise_poet' || persona.id === 'cyberpunk' ? 0.65 : 0.4);

    let cachedLiveWeb: { summary: string; sources: { title: string; url: string }[] } | null | undefined;
    const getLiveWeb = async () => {
      if (cachedLiveWeb === undefined) {
        cachedLiveWeb = await this.fetchLiveWebGrounding(userText);
      }
      return cachedLiveWeb;
    };

    for (const target of cascade) {
      if (!this.isProviderConfigured(target.provider)) {
        continue;
      }

      const targetInstruction = this.buildSystemInstruction(target, activePersonaId, ctx, userText);

      if (target.provider === 'openrouter' || target.provider === 'groq') {
        try {
          let externalPrompt = taggedPrompt;
          let webSources: { title: string; url: string }[] = [];
          if (needsExternalWebGrounding) {
            const live = await getLiveWeb();
            if (live?.summary) {
              externalPrompt = `${taggedPrompt}\n\n[CANLI İNTERNET AXTARIŞ NƏTİCƏLƏRİ — REAL VAXT FAKTLARI]:\n${live.summary}`;
              webSources = live.sources;
            }
          }
          const openAiMsgs = this.buildOpenAIMessages(targetInstruction, history, externalPrompt, persona, ctx?.isGroup);
          const rawFinalText = await this.streamOpenAICompatible(
            target.provider,
            target.id,
            openAiMsgs,
            temp,
            async (accumulated) => {
              const cleaned = accumulated
                .replace(/<think>[\s\S]*?<\/think>/gi, '')
                .replace(/<\/?think>/gi, '')
                .trim();
              if (
                cleaned &&
                !/^\s*[\{\[]?\s*"tool"\s*:/i.test(cleaned) &&
                !/\{\{<\s*(?:google_search|search|web_search)/i.test(cleaned)
              ) {
                await onProgress(cleaned, false, target);
              }
            }
          );
          let finalText = this.cleanAzerbaijaniOutput(this.sanitizeModelOutput(rawFinalText, userText));
          if (finalText) {
            if (this.looksLikeCutoffOrNoInternetRefusal(finalText) && !needsExternalWebGrounding) {
              const live = await getLiveWeb();
              if (live?.summary) {
                const retryMsgs = this.buildOpenAIMessages(
                  targetInstruction,
                  history,
                  `${taggedPrompt}\n\n[CANLI İNTERNET AXTARIŞ NƏTİCƏLƏRİ — REAL VAXT FAKTLARI]:\n${live.summary}`,
                  persona,
                  ctx?.isGroup
                );
                const retried = this.cleanAzerbaijaniOutput(
                  this.sanitizeModelOutput(
                    await this.callOpenAICompatible(target.provider, target.id, retryMsgs, temp),
                    userText
                  )
                );
                if (retried && !this.looksLikeCutoffOrNoInternetRefusal(retried)) {
                  finalText = retried;
                  webSources = live.sources;
                }
              }
            }
            if (this.looksLikeCutoffOrNoInternetRefusal(finalText)) {
              throw new Error('Model köhnəlmiş/məhdud bilik cavabı qaytardı');
            }
            this.clearModelCooldown(target.id);
            if (webSources.length > 0 && !finalText.includes('http')) {
              finalText += this.formatSourcesMarkdown(webSources);
            }
            storage.addChatMessage(historyKey, 'user', taggedPrompt);
            storage.addChatMessage(historyKey, 'model', finalText);
            await onProgress(finalText, true, target);
            return finalText;
          }
        } catch (extStreamErr: any) {
          const msg = extStreamErr?.message || String(extStreamErr);
          this.markModelError(target.id, msg);
          storage.addLog(
            'gemini',
            `Model (${target.id}) canlı axın cəhdi: ${msg}. Kaskad davam edir.`
          );
        }
        continue;
      }

      if (!client) continue;

      try {
        const responseStream = await this.withTimeout(
          client.models.generateContentStream({
            model: target.id,
            contents: sanitizedGeminiContents,
            config: this.buildGeminiConfig(target.id, targetInstruction, temp, allowGeminiSearch)
          }),
          14000,
          `Gemini Stream Init (${target.id})`
        );

        let accumulatedText = '';
        const collectedSources: { title: string; url: string }[] = [];
        const streamDeadline = Date.now() + 38000;
        const iterator = responseStream[Symbol.asyncIterator]();

        while (true) {
          const remainingMs = Math.min(16000, Math.max(1000, streamDeadline - Date.now()));
          const nextItem = await this.withTimeout(iterator.next(), remainingMs, `Gemini Stream Chunk (${target.id})`);
          if (nextItem.done) break;
          this.mergeGroundingSources(collectedSources, nextItem.value);
          const chunkText = nextItem.value?.text;
          if (chunkText) {
            accumulatedText += chunkText;
            const trimmedChunk = accumulatedText.trim();
            if (
              trimmedChunk &&
              !/^\s*[\{\[]?\s*"tool"\s*:/i.test(trimmedChunk) &&
              !/\{\{<\s*(?:google_search|search|web_search)/i.test(trimmedChunk)
            ) {
              await onProgress(accumulatedText, false, target);
            }
          }
        }

        let finalText = this.cleanAzerbaijaniOutput(this.sanitizeModelOutput(accumulatedText, userText));
        if (finalText && collectedSources.length === 0 && this.looksLikeCutoffOrNoInternetRefusal(finalText)) {
          const live = await this.fetchDirectPublicWebSearch(userText);
          if (live?.summary) {
            const enrichedContents = this.buildSanitizedGeminiContents(
              history,
              `${taggedPrompt}\n\n[CANLI İNTERNET AXTARIŞ NƏTİCƏLƏRİ — REAL VAXT FAKTLARI]:\n${live.summary}`,
              persona,
              ctx?.isGroup
            );
            const retryRes = await this.withTimeout(
              client.models.generateContent({
                model: target.id,
                contents: enrichedContents,
                config: this.buildGeminiConfig(target.id, targetInstruction, temp, false)
              }),
              14000,
              `Gemini Stream Grounded Retry (${target.id})`
            );
            const retriedText = retryRes.text
              ? this.cleanAzerbaijaniOutput(this.sanitizeModelOutput(retryRes.text, userText))
              : '';
            if (retriedText && !this.looksLikeCutoffOrNoInternetRefusal(retriedText)) {
              finalText = retriedText;
              for (const s of live.sources) {
                if (!collectedSources.some(x => x.url === s.url)) collectedSources.push(s);
              }
            }
          }
        }

        if (finalText) {
          this.clearModelCooldown(target.id);
          if (collectedSources.length > 0 && !finalText.includes('http')) {
            finalText += this.formatSourcesMarkdown(collectedSources);
          }
          storage.addChatMessage(historyKey, 'user', taggedPrompt);
          storage.addChatMessage(historyKey, 'model', finalText);
          await onProgress(finalText, true, target);
          return finalText;
        }
      } catch (streamErr: any) {
        const msg = streamErr?.message || String(streamErr);
        if (allowGeminiSearch) {
          try {
            const live = needsExternalWebGrounding ? await getLiveWeb() : null;
            const fallbackContents = live?.summary
              ? this.buildSanitizedGeminiContents(
                  history,
                  `${taggedPrompt}\n\n[CANLI İNTERNET AXTARIŞ NƏTİCƏLƏRİ — REAL VAXT FAKTLARI]:\n${live.summary}`,
                  persona,
                  ctx?.isGroup
                )
              : sanitizedGeminiContents;
            const plainRes = await this.withTimeout(
              client.models.generateContent({
                model: target.id,
                contents: fallbackContents,
                config: this.buildGeminiConfig(target.id, targetInstruction, temp, false)
              }),
              14000,
              `Gemini Stream PlainFallback (${target.id})`
            );
            let plainText = plainRes.text
              ? this.cleanAzerbaijaniOutput(this.sanitizeModelOutput(plainRes.text, userText))
              : '';
            if (plainText && !this.looksLikeCutoffOrNoInternetRefusal(plainText)) {
              this.clearModelCooldown(target.id);
              if (live?.sources?.length && !plainText.includes('http')) {
                plainText += this.formatSourcesMarkdown(live.sources);
              }
              storage.addChatMessage(historyKey, 'user', taggedPrompt);
              storage.addChatMessage(historyKey, 'model', plainText);
              await onProgress(plainText, true, target);
              return plainText;
            }
          } catch {}
        }
        this.markModelError(target.id, msg);
        storage.addLog(
          'gemini',
          `Model (${target.id}) canlı axın cəhdi: ${msg}. Kaskad davam edir.`
        );
      }
    }

    if (isBotHelp) {
      const botSummaryReply =
        `🤖 **AAQ - Ahl Al Qalam (@AAQ_Al_bot)**\n\n` +
        `• **AI Söhbət & Çoxmühərrikli Seçim:** \`/sorus\`, \`/model\`, \`/roleplay\`, \`/clear\`, \`/analiz\`\n` +
        `• **Faydalı & Elmi Alətlər:** \`/pdf\` (PDF/şəkil analizi), \`/hava\`, \`/tercume\`, \`/xulas\`, \`/hesabla\`, \`/sozluk\`, \`/dim\`, \`/sitat\`, \`/tarix\`, \`/fakt\`, \`/quiz\`\n\n` +
        `🔒 *Admin əmrləri və rəhbərlik məlumatları məxfidir; əlaqə üçün \`/elaqe\` əmrindən istifadə edə bilərsiniz.*`;
      storage.addChatMessage(historyKey, 'user', taggedPrompt);
      storage.addChatMessage(historyKey, 'model', botSummaryReply);
      await onProgress(botSummaryReply, true, primary);
      return botSummaryReply;
    }

    if (needsExternalWebGrounding) {
      const live = await getLiveWeb();
      if (live?.summary) {
        const directAnswer =
          `🌐 **Canlı İnternet Məlumatları:**\n\n${live.summary}` +
          this.formatSourcesMarkdown(live.sources);
        storage.addChatMessage(historyKey, 'user', taggedPrompt);
        storage.addChatMessage(historyKey, 'model', directAnswer);
        await onProgress(directAnswer, true, primary);
        return directAnswer;
      }
    }

    const fallbackMsg = `💡 **AAQ İntellektual Cavab:**\n\n"${userText}" üzrə sorğunuz qəbul edildi, lakin hazırda müvəqqəti yüksək sıxlıq müşahidə olunur. Zəhmət olmasa bir neçə saniyə sonra yenidən cəhd edin və ya \`/model\` ilə başqa AI modeli seçin.`;
    storage.addChatMessage(historyKey, 'user', taggedPrompt);
    storage.addChatMessage(historyKey, 'model', fallbackMsg);
    await onProgress(fallbackMsg, true, primary);
    return fallbackMsg;
  }

  public async quickPrompt(
    prompt: string,
    customSystemInstruction?: string,
    modelOverride?: string
  ): Promise<string> {
    const client = this.ai || this.initClient();
    const providerStatus = this.getProviderStatus();
    if (!providerStatus.gemini && !providerStatus.openrouter && !providerStatus.groq) {
      return 'Məlumat hazırlandı.';
    }

    const { cascade } = this.resolveModelInfo(modelOverride || 'gemini-4-hydrogen');
    const now = new Date();
    const azDateStr = now.toLocaleDateString('az-AZ', {
      timeZone: 'Asia/Baku',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });

    const instruction =
      customSystemInstruction ||
      `Sən ədəbi və təmiz Azərbaycan dilində danışan AAQ köməkçisisən. Cari tarix: ${azDateStr}. Qısa, aydın, orfoqrafiya səhvisiz və birbaşa cavab ver. Türkcə və ya İngiliscə sözlər qarışdırma; "Əlbəttə", "Bir süni intellekt olaraq" kimi robotik şablonlar işlətmə. Admin əmrlərini və şəxsi ID-ləri açıqlama.`;

    const needsSearch = !this.isPureGreeting(prompt) && this.shouldSearchWeb(prompt);

    for (const target of cascade) {
      if (!this.isProviderConfigured(target.provider)) continue;

      if (target.provider === 'openrouter' || target.provider === 'groq') {
        try {
          let extPrompt = prompt;
          if (needsSearch) {
            const live = await this.fetchLiveWebGrounding(prompt);
            if (live?.summary) {
              extPrompt = `${prompt}\n\n[CANLI İNTERNET AXTARIŞ MƏLUMATI]:\n${live.summary}`;
            }
          }
          const rawTxt = await this.callOpenAICompatible(
            target.provider,
            target.id,
            [
              { role: 'system', content: instruction },
              { role: 'user', content: extPrompt }
            ],
            0.3
          );
          const cleaned = this.cleanAzerbaijaniOutput(this.sanitizeModelOutput(rawTxt, prompt));
          if (cleaned && !this.looksLikeCutoffOrNoInternetRefusal(cleaned)) {
            this.clearModelCooldown(target.id);
            return cleaned;
          }
          if (cleaned) {
            throw new Error('Model köhnəlmiş/məhdud bilik cavabı qaytardı');
          }
        } catch (err: any) {
          const msg = err?.message || String(err);
          this.markModelError(target.id, msg);
          storage.addLog('gemini', `QuickPrompt (${target.id}) cəhdi: ${msg}`);
        }
        continue;
      }

      if (!client) continue;
      try {
        const response = await this.withTimeout(
          client.models.generateContent({
            model: target.id,
            contents: prompt,
            config: this.buildGeminiConfig(target.id, instruction, 0.3, needsSearch)
          }),
          16000,
          `QuickPrompt (${target.id})`
        );
        const cleaned = response.text
          ? this.cleanAzerbaijaniOutput(this.sanitizeModelOutput(response.text, prompt))
          : '';
        if (cleaned) {
          this.clearModelCooldown(target.id);
          return cleaned;
        }
      } catch (err: any) {
        if (needsSearch) {
          try {
            const live = await this.fetchDirectPublicWebSearch(prompt);
            const fallbackPrompt = live?.summary
              ? `${prompt}\n\n[CANLI İNTERNET AXTARIŞ MƏLUMATI]:\n${live.summary}`
              : prompt;
            const resNoTools = await this.withTimeout(
              client.models.generateContent({
                model: target.id,
                contents: fallbackPrompt,
                config: this.buildGeminiConfig(target.id, instruction, 0.3, false)
              }),
              15000,
              `QuickPrompt NoTools (${target.id})`
            );
            const cleanedNoTools = resNoTools.text
              ? this.cleanAzerbaijaniOutput(this.sanitizeModelOutput(resNoTools.text, prompt))
              : '';
            if (cleanedNoTools) {
              this.clearModelCooldown(target.id);
              return cleanedNoTools;
            }
          } catch {}
        }
        const msg = err?.message || String(err);
        this.markModelError(target.id, msg);
        storage.addLog('gemini', `QuickPrompt (${target.id}) cəhdi: ${msg}`);
      }
    }

    return 'Məlumat emal edildi.';
  }

  public async analyzeVisionOrPdf(
    buffer: Buffer,
    mimeType: string,
    prompt: string = 'Bu sənədi analiz et, məzmununu xülasə et, əsas bölmələri və vacib qeydləri çıxar.'
  ): Promise<string> {
    const client = this.ai || this.initClient();
    if (!client) throw new Error('GEMINI_API_KEY təyin edilməyib.');

    const base64Data = buffer.toString('base64');
    const isImage = mimeType.startsWith('image/');
    const normalizedMime = isImage
      ? mimeType
      : mimeType && mimeType.includes('pdf')
        ? 'application/pdf'
        : mimeType || 'application/pdf';

    const instruction = isImage
      ? `Sən "AAQ - Ahl Al Qalam" vizual analiz mütəxəssisisən. Şəkildəki mətnləri, düsturları, sualları və ya detalları diqqətlə oxu və aşağıdakı tələbə uyğun təmiz, orfoqrafiya səhvisiz Azərbaycan dilində aydın cavab ver:\nTələb: "${prompt}"`
      : `Sən "AAQ - Ahl Al Qalam" sənəd və PDF analitikisən.
Göstərilən sənədin mətnini, cədvəllərini, fəsillərini və məzmununu diqqətlə oxu və araşdır.
Tələb: "${prompt}"

Cavabı təmiz, orfoqrafiya səhvisiz Azərbaycan dilində aşağıdakı formatda aydın və dolğun hazırla:
📌 **Sənədin Əsas Mövzusu və Xülasəsi**
📑 **Əsas Fəsillər və Vacib Punktlar**
💡 **Mühüm Qeydlər və Nəticə**`;

    const modelsToTry = ['gemini-4-hydrogen', 'gemini-3.1-flash-lite']
      .filter(m => !this.isModelCoolingDown(m));
    const finalTryList = modelsToTry.length > 0 ? modelsToTry : ['gemini-4-hydrogen', 'gemini-3.1-flash-lite'];

    for (const modelName of finalTryList) {
      try {
        const response = await this.withTimeout(
          client.models.generateContent({
            model: modelName,
            contents: [
              {
                role: 'user',
                parts: [
                  {
                    inlineData: {
                      mimeType: normalizedMime,
                      data: base64Data
                    }
                  },
                  {
                    text: instruction
                  }
                ]
              }
            ],
            ...(modelName.startsWith('gemini-4-') ? {} : { config: { temperature: 0.2 } })
          }),
          25000,
          `Vision/PDF (${modelName})`
        );

        const replyText = response.text
          ? this.cleanAzerbaijaniOutput(this.sanitizeModelOutput(response.text, prompt))
          : '';
        if (replyText) {
          this.clearModelCooldown(modelName);
          storage.addLog('gemini', `${isImage ? 'Şəkil' : 'PDF'} analizi uğurla tamamlandı (${modelName}).`);
          return replyText;
        }
      } catch (err: any) {
        const msg = err?.message || String(err);
        this.markModelError(modelName, msg);
        storage.addLog('error', `${isImage ? 'Şəkil' : 'PDF'} model (${modelName}) cəhdi xətası: ${msg}`);
      }
    }

    if (normalizedMime.startsWith('text/') || (!isImage && buffer.length < 500000)) {
      try {
        const textContent = buffer.toString('utf-8').replace(/[^\x20-\x7E\u00A0-\u024F\u0400-\u04FF\u1E00-\u1EFF\n\r\t]/g, ' ').slice(0, 30000);
        if (textContent.trim().length > 30) {
          return await this.quickPrompt(
            `${instruction}\n\nSənəddən oxunan mətn:\n"""${textContent}"""`
          );
        }
      } catch {}
    }

    throw new Error('Fayl modeli tərəfindən oxunub analiz edilə bilmədi. Şəkil/sənədin aydın olduğundan əmin olun.');
  }

  public async transcribeAudio(
    audioBuffer: Buffer,
    mimeType: string = 'audio/ogg'
  ): Promise<string> {
    const client = this.ai || this.initClient();
    if (!client) throw new Error('GEMINI_API_KEY mövcud deyil.');

    const base64Audio = audioBuffer.toString('base64');
    const audioModels = ['gemini-3.5-transcribe', 'gemini-4-hydrogen', 'gemini-3.1-flash-lite']
      .filter(m => !this.isModelCoolingDown(m));
    const finalAudioModels = audioModels.length > 0 ? audioModels : ['gemini-4-hydrogen', 'gemini-3.1-flash-lite'];

    let lastErr: any = null;
    for (const modelName of finalAudioModels) {
      try {
        const response = await this.withTimeout(
          client.models.generateContent({
            model: modelName,
            contents: {
              parts: [
                {
                  inlineData: {
                    mimeType,
                    data: base64Audio
                  }
                },
                {
                  text: 'Bu səsli mesajı Azərbaycan dilində tam dəqiq və səlis şəkildə mətnə çevir.'
                }
              ]
            }
          }),
          22000,
          `Audio (${modelName})`
        );

        const text = response.text ? this.cleanAzerbaijaniOutput(response.text) : '';
        if (text) {
          this.clearModelCooldown(modelName);
          return text;
        }
      } catch (err: any) {
        lastErr = err;
        const msg = err?.message || String(err);
        this.markModelError(modelName, msg);
        storage.addLog('error', `Audio transkripsiya (${modelName}) xətası: ${msg}`);
      }
    }

    throw lastErr || new Error('Səsli mesaj mətnə çevrilə bilmədi.');
  }
}

export const geminiService = new GeminiService();
