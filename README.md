# AAQ - Ahl Al Qalam (AAQ Əhl-ül Qələm) Telegram Bot & Web Engine

Müxtəlif süni intellekt modelləri (Google Gemini, DeepSeek R1/V3, Meta Llama 3.3, Qwen 2.5, Groq LPU) ilə təchiz olunmuş, Telegram qruplarını idarə edən, PDF sənədlərini analiz edən, 24/7 Hibrid Webhook + Watchdog ilə oyaq qalan və canlı Veb İdarəetmə Panelinə malik çoxfunksiyalı sistem.

Rəsmi Təşkilat Kanalı: [t.me/AAQ_Offical](https://t.me/AAQ_Offical)

---

## 🌟 Əsas Xüsusiyyətlər

### 1. ⚡ Çoxmühərrikli Süni İntellekt (Multi-Provider AI Engine)
- **Google Gemini Modelləri:** `gemini-4-hydrogen` (Gemini 4 Flash — Defolt), `gemini-3.1-flash-lite` (canlı Google axtarışı ilə).
- **OpenRouter Modelləri:** `OpenRouter Auto Router`, `Nvidia Nemotron 3 Ultra`, `Google Gemma 4 31B`, `Nvidia Nemotron 3.5 Lightning`.
- **Groq LPU Modelləri:** `Groq Llama 3.3 70B`, `Groq DeepSeek R1 70B`.
- **İtiksiz Kaskad (Auto-Failover) & Circuit Breaker:** Xəta verən və ya limiti dolan modellər müvəqqəti kənara qoyularaq sistem dərhal digər aktiv modelə keçir.
- **Dərin Xarakter İmmersiyası:** Müdrik Filosof, Baş Proqramçı, DİM Eksperti, Kiberpunk 2077, Səmimi Dost və Xarici Dil Müəllimi.

### 2. 📄 Qrup AI İnteqrasiyası & Multimodal Analiz
- **Tam Qrup İnteqrasiyası:** Qruplarda `@bot_adı <sual>`, bota **Reply (Cavab)**, `/sorus`, `/tercume`, `/xulas`, `/hesabla`, `/sozluk`, `/quiz`, `/analiz`, `/tagall` və adminlər üçün `/qrupai ac/bagla` dəstəklənir.
- **Şəkil, PDF və Səs Analizi:** Həm DM-də, həm də qruplarda bota yönəldilən (tag/Reply) şəkil, PDF, `.txt` və səsli mesajlar tam kontekstlə analiz edilir.

### 3. ⚡ 24/7 Oyaq Qalma (Keep-Alive 2.0 & Ağıllı Hibrid Webhook)
- **Ağıllı Telegram Webhook:** İctimai HTTPS ünvanını avtomatik yoxlayır (`max_connections: 40`), serveri anında oyadır və xəta olduqda mesaj itkisi olmaması üçün Polling rejiminə ehtiyat keçid edir.
- **30s Watchdog & 180s Socket Keep-Alive:** HTTP TCP Keep-Alive vaxtı 180 saniyəyə qədər uzadılıb; Watchdog hər 30 saniyədən bir həm bot bağlantısını, həm də webhook sağlamlığını nəzarətdə saxlayır.

### 4. 🛡️ Qrup Qoruma & Moderasiya
- **Anti-Söyüş (Profanity Filter):** Azərbaycan, rus və ingilis dillərində qeyri-etik sözləri aşkar edir və avtomatik silir.
- **Anti-Link:** İcazəsiz reklam və xarici keçidləri ləğv edir.
- **Anti-Spam:** Təkrarlanan və flood mesajları bloklayır.

### 5. 📊 Müasir Veb İdarə Paneli
- Bot statistikası (İstifadəçilər, Qruplar, Biletlər, Oyanma loqları).
- Canlı qrup idarəsi, istifadəçi bloklama və elan yayımı (`/elan`).
- Dəstək biletləri və rəhbərlik müraciət sistemi.

---

## 🔐 Gizli Dəyişənlər (Environment Secrets)

Bu layihədə bütün gizli açarlar koddan tam təcrid edilib. Reponun və ya serverinizin mühit dəyişənlərinə (**GitHub Settings → Secrets and variables → Actions** və ya `.env`) aşağıdakı açarları əlavə edin:

| Dəyişən Adı | İzah | Nümunə Dəyər |
| :--- | :--- | :--- |
| `BOT_TOKEN` | Telegram BotFather tokeni | `1234567890:ABC-DEF1234ghIkl-zyx57W2v1u123ew11` |
| `GEMINI_API_KEY` | Google Gemini AI Model Açarı | `AIzaSy...` |
| `OPENROUTER_API_KEY` | OpenRouter Model Açarı (DeepSeek, Llama, Qwen) | `sk-or-...` |
| `GROQ_API_KEY` | Groq LPU Model Açarı (Llama 3.3, DeepSeek R1) | `gsk_...` |
| `ADMIN_SECRET_KEY`| AAQ İdarə Paneli və Admin Parolu | `your_secret_admin_key` |
| `APP_URL` | Serverin canlı HTTPS ünvanı (Webhook üçün) | `https://your-domain.run.app` |
| `OWNER_USERNAME` | Baş Rəhbərin Telegram istifadəçi adı | `your_telegram_username` |
| `PORT` | Daxili server portu | `3000` |

---

## 🚀 Quraşdırma & İşə Salma

### 1. Layihəni klonlayın
```bash
git clone https://github.com/ibnmurtaza4-web/AAQ_Al_bot.git
cd AAQ_Al_bot
```

### 2. Asılılıqları quraşdırın
```bash
npm install
```

### 3. Mühit dəyişənlərini təyin edin
`.env.example` faylını `.env` kimi kopyalayın və açarlarınızı daxil edin:
```bash
cp .env.example .env
```

### 4. İnkişaf Rejimində Başladın
```bash
npm run dev
```
Brauzerdə açın: `http://localhost:3000`

### 5. Production Qurulumu & Başlama
```bash
npm run build
npm start
```

---

## 📋 Bot Əmrləri

- `/start` - Əsas interaktiv menyu və bələdçi
- `/sorus <sual>` - Gemini Flash süni intellekti ilə sürətli cavab
- `/pdf` - PDF faylı göndərmək üçün təlimat (yalnız şəxsi çatda)
- `/sozluk <söz>` - Azərbaycan dilinin izahlı lüğəti
- `/tarix` - Tarixdə bu gün və əlamətdar hadisələr
- `/sitat` - Dahi mütəfəkkirlərdən hikmətli kəlamlar
- `/hava <şəhər>` - Real vaxt hava proqnozu
- `/dim` - DİM imtahan bələdçisi
- `/elaqe <mesaj>` - AAQ Rəhbərliyinə birbaşa müraciət
- `/panel` - Rəhbərlik idarəetmə mərkəzi (Yalnız adminlər)
- `/elan <mətn>` - Bütün qruplara rəsmi bildiriş yayımı (Yalnız adminlər)

---

## ⚖️ Lisenziya & Müəlliflik Hüququ

Layihə **AAQ - Ahl Al Qalam** təşkilatının rəhbərliyi altında hazırlanmışdır.  
Rəsmi Kanal: [https://t.me/AAQ_Offical](https://t.me/AAQ_Offical)
