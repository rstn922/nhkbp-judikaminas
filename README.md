# Spatial Feed — Google Drive 3D Editorial Showcase (NATAL NHKBP MINAS 2026)

Salinan proyek `ig-perspective-carousel` yang diadaptasi penuh untuk menampilkan seluruh **607 foto berkualitas tinggi** langsung dari folder publik Google Drive:
`https://drive.google.com/drive/folders/17xeIINI5coDZSjtPEQ3f0XBCLvSwLgCL`

## Cara Membuka
Langsung buka `index.html` di browser modern (Chrome, Edge, Safari) — berjalan langsung secara lokal tanpa proses build dan tanpa perlu API Key Google Cloud.

## Fitur Utama
- **3D Wing & Flat View (120fps Virtualized Pool)**: Menampilkan ratusan foto Google Drive di dalam frame iPhone 18 Pro Max dengan performa ringan (hanya 9–11 kartu aktif di DOM agar tidak terkena rate-limit Google).
- **Galeri Grid + Pencarian Instan**: Klik tab **Galeri** (atau tombol **Semua** / tombol keyboard `G`) untuk melihat semua 607 foto secara *lazy-load*, mencari berdasarkan nama atau nomor foto (`IMG_0120` atau `120`), lalu langsung buka HD atau lompat ke 3D Wing.
- **Quick Scrubber & Chapter Stories**: Gunakan slider di dock bawah atau klik 5 lingkaran Story di bagian atas layar iPhone untuk melompat cepat ke bagian awal, 25%, 50%, 75%, atau akhir galeri.
- **Penampil Dual-Mode (`Foto HD` + `Editorial`)**:
  - **Klik foto** -> Menampilkan foto asli resolusi tinggi (`=w2048`) secara penuh tanpa terpotong (mendukung foto *landscape* maupun *portrait*), dilengkapi navigasi `←` / `→`, tombol **Unduh Asli**, dan tautan **Buka di Google Drive**.
  - **Klik tombol `Editorial`** pada kartu tengah (atau tab `Editorial` di modal) -> Menjalankan efek poster kolase *Pop-Art Halftone Glitch* khas Spatial Feed.

## Struktur Proyek
- `index.html` — Struktur halaman 3D stage, Galeri Grid, dan modal Dual-Mode (`Foto HD` & `Editorial`).
- `styles.css` — Styling iPhone 18 Pro Max, atmosfer studio, galeri grid, scrubber, dan animasi kolase editorial.
- `app.js` — Engine carousel virtual 11-slot, CDN multi-resolusi Google Drive (`w420` / `w720` / `w2048`) dengan fallback otomatis, pencarian grid, dan renderer halftone on-demand.
- `drive-data.js` — Indeks otomatis berisi 607 foto dari folder Google Drive `NATAL NHKBP MINAS 2026`.
- `sync-drive.js` & `sync-drive.bat` — Utilitas sinkronisasi ulang tanpa API Key apabila Anda menambah/menghapus foto di Google Drive atau ingin mengganti folder.

## Memperbarui Foto atau Mengganti Folder Google Drive
Jika ada foto baru ditambahkan ke folder Google Drive (atau Anda ingin memakai link folder publik lain):
1. Pastikan folder Google Drive disetel ke **"Siapa saja yang memiliki link" (Viewer)**.
2. Klik dua kali `sync-drive.bat`, atau jalankan lewat terminal:
   ```bash
   node sync-drive.js
   ```
   Atau untuk folder Google Drive lain:
   ```bash
   node sync-drive.js "https://drive.google.com/drive/folders/ID_FOLDER_BARU"
   ```
3. Muat ulang (`F5`) halaman `index.html` di browser.

*(Opsional)* Jika Anda memiliki **Google Drive API v3 Key**, Anda juga dapat mengisinya di properti `apiKey` pada `drive-data.js` (atau lewat parameter URL `?folder=FOLDER_ID&key=API_KEY`) agar browser menarik daftar foto terbaru secara otomatis setiap kali halaman dibuka.
