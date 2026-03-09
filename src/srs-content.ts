export const SRS_MARKDOWN = `
# Software Requirement Specification (SRS): SolarGuard

**Versi:** 1.0.0  
**Status:** Draft  
**Target Pengguna:** Rumah Tangga & Bisnis Kecil (Indonesia)

---

## 1. Overview (Ringkasan)
**SolarGuard** adalah aplikasi mobile berbasis IoT yang dirancang untuk memberikan kendali penuh dan pemantauan real-time terhadap sistem panel surya. Aplikasi ini bertujuan untuk meningkatkan efisiensi penggunaan energi terbarukan, memantau kesehatan perangkat (baterai/inverter), dan memberikan analisis penghematan biaya listrik secara akurat bagi pengguna di Indonesia.

---

## 2. Fitur Utama (Features)

### 2.1 Dashboard Real-time Monitoring
*   **Live Data:** Menampilkan Voltase (V), Arus (A), Daya (W), dan Energi Harian (kWh).
*   **Energy Flow:** Visualisasi aliran energi antara Panel -> Baterai -> Inverter -> Beban/PLN.
*   **Grafik Interaktif:** Line chart produksi vs konsumsi (24 jam, 7 hari, 30 hari).
*   **Status Baterai:** Persentase SOC (State of Charge), suhu (°C), dan estimasi waktu (Time-to-Full / Time-to-Empty).

### 2.2 Kontrol Manual & Otomatis
*   **Virtual Switch:** On/Off beban (Lampu, AC, Pompa) dari jarak jauh.
*   **Mode Prioritas:** 
    *   *Solar First:* Gunakan energi matahari maksimal.
    *   *Battery First:* Simpan energi untuk cadangan malam hari.
    *   *Grid-Tie:* Sinkronisasi dengan PLN.
*   **MPPT Configuration:** Pengaturan parameter teknis seperti cut-off voltage dan boost charging.

### 2.3 Tracking & Optimasi
*   **Auto-Tracking:** Integrasi dengan sensor LDR/GPS untuk menggerakkan motor servo panel ke arah matahari.
*   **Solar Calculator:** Perhitungan posisi matahari (Azimuth & Elevation) spesifik untuk lokasi **Jember, Indonesia** (Lat: -8.17, Long: 113.70).
*   **Maintenance Alert:** Notifikasi otomatis jika efisiensi turun di bawah 80% (indikasi debu/kotoran).

### 2.4 Data Historis & Analisis
*   **Export Data:** Format CSV/PDF untuk laporan bulanan.
*   **Economic Analysis:** Prediksi penghematan berdasarkan tarif PLN (Rp1.500/kWh).
*   **Environmental Impact:** Laporan reduksi emisi CO2 (kg) dan perhitungan ROI (Return on Investment).

### 2.5 Alert & Notifikasi
*   **Critical Alerts:** Baterai <20%, Overcharge, Inverter Fault.
*   **Scheduled Reports:** Laporan harian/mingguan via Push Notification, Email, atau SMS.

---

## 3. Wireframes (Deskripsi Mockup)

| Layar | Deskripsi Visual |
| :--- | :--- |
| **Login** | Minimalis dengan opsi Fingerprint/PIN dan tombol "Lupa PIN". |
| **Dashboard** | Card-based design. Bagian atas menampilkan "Current Power (W)" dengan gauge melingkar. Di bawahnya terdapat grafik produksi. |
| **Control** | Grid tombol untuk On/Off beban dengan ikon Lucide (Lamp, Fan, AC). Slider untuk pengaturan MPPT. |
| **Analytics** | Tab untuk harian/mingguan/bulanan. Tabel penghematan biaya dan grafik batang CO2. |
| **Settings** | Pengaturan bahasa (ID/EN), Mode Gelap, dan konfigurasi hardware (MQTT/WiFi). |

---

## 4. Tech Stack (Teknologi)

*   **Frontend:** React Native / Flutter (Material You Design).
*   **Backend:** Node.js (Express) / Firebase Cloud Functions.
*   **Database:** PostgreSQL (Data Historis) & MongoDB (Konfigurasi User).
*   **Hardware Integration:** ESP32/ESP8266 (Firmware C++), MQTT Protocol, Bluetooth LE.
*   **Security:** AES-256 Encryption, JWT Auth, Firebase Auth (OTP).

---

## 5. Timeline Development (6 Bulan)

1.  **Bulan 1:** Riset, UI/UX Design (Figma), & Arsitektur Database.
2.  **Bulan 2:** Pengembangan Backend & Integrasi Protokol MQTT.
3.  **Bulan 3:** Pengembangan Frontend (Dashboard & Control).
4.  **Bulan 4:** Integrasi Hardware (ESP32) & Fitur Tracking GPS.
5.  **Bulan 5:** Fitur Analisis, Export Data, & Notifikasi.
6.  **Bulan 6:** Beta Testing, Bug Fixing, & Deployment (Play Store/App Store).

---

## 6. Perbandingan Fitur (Competitor Analysis)

| Fitur | **SolarGuard** | SolarKita | LiTime Solar |
| :--- | :---: | :---: | :---: |
| Real-time Monitoring | ✅ (High Res) | ✅ | ✅ |
| Auto-Tracking Support | ✅ | ❌ | ❌ |
| Kalkulator ROI | ✅ | ✅ | ❌ |
| Offline Mode Sync | ✅ | ❌ | ✅ |
| Bahasa Indonesia | ✅ | ✅ | ❌ |
| Kontrol MPPT Remote | ✅ | ❌ | ✅ |

---

## 7. Mockup Teks (Dashboard Preview)
\`\`\`text
[ ⚡ SolarGuard Dashboard ]
---------------------------
Status: Online (Jember, ID)
Produksi Saat Ini: 450W
Konsumsi Beban: 120W
Baterai: 85% (Suhu: 32°C)
---------------------------
[ Grafik Produksi 24 Jam ]
   ^
W  |    _--_
   |  _/    \\_
   +-----------> Jam
---------------------------
[ Kontrol Cepat ]
(💡 Lampu: ON) (❄️ AC: OFF)
\`\`\`
`;
