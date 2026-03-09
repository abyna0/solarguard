# 📋 SETUP LENGKAP - SolarGuard Deployment

## ✅ Status Setup

- ✓ Dependencies terinstall (tanpa error)
- ✓ Build produksi berhasil
- ✓ Git repository sudah siap
- ✓ Vercel configuration file sudah ada (.vercel.json)
- ✓ Environment variables sudah setup (.env.local)

---

## 🎯 Langkah Deployment ke Vercel (5 Menit)

### Step 1: Create GitHub Repository

```bash
# Dari dalam folder project
git remote add origin https://github.com/USERNAME/solarguard.git
git branch -M main
git push -u origin main
```

Ganti `USERNAME` dengan username GitHub Anda.

**Atau** jika belum punya repository:
1. Buka https://github.com/new
2. Buat repository baru dengan nama `solarguard`
3. Ikuti instruksi untuk push code

---

### Step 2: Setup di Vercel

1. **Buka https://vercel.com**
2. **Klik tombol "Sign Up"** dan pilih "Continue with GitHub"
3. **Authorize Vercel** untuk access GitHub account Anda
4. **Klik "Add New" → "Project"**
5. **Pilih repository `solarguard`** dari list
6. **Klik "Import"**

---

### Step 3: Configure Environment Variables

Di halaman import Vercel:

1. **Expand "Environment Variables"**
2. **Tambahkan variable:**
   - **Name:** `GEMINI_API_KEY`
   - **Value:** [Paste API key Anda]
   - **Environments:** Production, Preview, Development

3. **Klik "Deploy"** ✨

---

### Step 4: Dapatkan Gemini API Key

Jika belum punya:

1. Buka https://aistudio.google.com/app/apikey
2. Klik **"Create API Key"** → **"Create API Key in New Project"**
3. Copy key yang di-generate
4. Paste di Vercel environment variables

---

## 🌐 Setelah Deploy

- **URL aplikasi:** Akan ditampilkan di Vercel dashboard (contoh: `solarguard-123.vercel.app`)
- **Auto-deploy:** Setiap push ke `main` branch akan auto-deploy
- **Domain custom:** Settings → Domains untuk menambah domain sendiri

---

## 🔧 Local Development

```bash
# Start dev server
npm run dev

# Buka browser ke http://localhost:3000
```

---

## 📦 Build & Preview Produksi Lokal

```bash
# Build untuk produksi
npm run build

# Preview hasil build
npm run preview

# Buka browser ke http://localhost:4173
```

---

## 🚨 Troubleshooting

### ❌ Error: "Cannot find GEMINI_API_KEY"
- Pastikan environment variable sudah di-set di Vercel
- Redeploy project di Vercel dashboard

### ❌ Error: "Build failed"
- Cek Vercel build logs
- Pastikan `npm run build` berjalan lokal tanpa error

### ❌ Aplikasi loading lambat
- Ini normal untuk first load karena bundle size (216 KB gzipped)
- Dapat dioptimalkan dengan code splitting nanti

---

## ✨ Next Steps (Optional)

1. **Custom Domain**
   - Vercel Settings → Domains
   - Setup DNS records sesuai instruksi

2. **Database (jika perlu)**
   - Setup PostgreSQL, MongoDB, atau Firebase
   - Update `.env` dengan connection string

3. **Email Notifications**
   - Integrate dengan SendGrid, Nodemailer, dll

4. **Analytics**
   - Add Vercel Analytics di project settings

---

## 📞 Support

Jika ada error:
1. Cek Vercel dashboard → Deployments → Logs
2. Cek `npm run build` output lokal
3. Cek `.env.local` sudah ada GEMINI_API_KEY

**Happy deploying! 🚀**
