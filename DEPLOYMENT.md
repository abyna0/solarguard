# SolarGuard - Solar Panel Control & Monitoring App

Aplikasi monitoring dan kontrol panel surya berbasis AI menggunakan Gemini API.

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- Gemini API Key (dari https://aistudio.google.com/app/apikey)

### Setup Local

```bash
# Install dependencies
npm install

# Buat .env.local dan isi GEMINI_API_KEY Anda
echo "GEMINI_API_KEY=your_key_here" > .env.local

# Run development server
npm run dev
```

Aplikasi akan berjalan di `http://localhost:3000`

## 📦 Build untuk Production

```bash
npm run build
npm run preview
```

## 🌐 Deploy ke Vercel

### Langkah-langkah:

1. **Push ke GitHub**
   ```bash
   git add .
   git commit -m "Setup SolarGuard deployment"
   git push origin main
   ```

2. **Login ke Vercel**
   - Buka https://vercel.com
   - Klik "Add New" → "Project"
   - Connect GitHub account Anda
   - Select repository ini

3. **Setup Environment Variables**
   - Di Vercel dashboard, pergi ke "Settings" → "Environment Variables"
   - Tambahkan:
     - Name: `GEMINI_API_KEY`
     - Value: API key Anda dari Google AI Studio
   - Klik "Deploy"

4. **Done!** 🎉
   - Aplikasi akan ter-deploy di URL seperti: `https://solarguard.vercel.app`
   - Setiap push ke GitHub akan auto-deploy

## 📝 Environment Variables

- `GEMINI_API_KEY` - Google Gemini API key (Required)
- `APP_URL` - URL aplikasi (auto-set oleh Vercel)

## 🛠️ Tech Stack

- React 19
- Vite 6
- TypeScript
- Tailwind CSS
- Recharts (untuk visualisasi data)
- Google Gemini AI
- Motion (animasi)

## 📄 Lisensi

MIT
