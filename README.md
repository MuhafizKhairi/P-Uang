# Sistem Manajemen Keuangan Pribadi

Aplikasi web modern untuk mengelola keuangan pribadi dengan desain yang bersih dan responsif.

## 🚀 Fitur Utama

### 📊 Dashboard
- Ringkasan keuangan dengan kartu statistik
- Grafik arus kas bulanan
- Daftar transaksi terbaru
- Tampilan yang intuitif dan informatif

### 💰 Manajemen Transaksi
- Tambah, edit, dan hapus transaksi
- Kategorisasi transaksi (Makanan, Transportasi, Belanja, dll.)
- Pencarian dan filter transaksi
- Tabel transaksi yang responsif

### 📈 Laporan Keuangan
- Grafik pie chart untuk pengeluaran per kategori
- Grafik tren pemasukan vs pengeluaran
- Fitur cetak laporan dengan pratinjau
- Ekspor laporan dalam format yang rapi

### 🎯 Tujuan Keuangan
- Buat dan kelola tujuan tabungan
- Progress bar untuk setiap tujuan
- Perhitungan sisa waktu otomatis
- Visualisasi kemajuan yang menarik

### 👤 Profil Pengguna
- Informasi profil pengguna
- Foto profil yang dapat diubah
- Opsi ubah kata sandi

### ⚙️ Pengaturan
- Mode gelap/terang
- Pengaturan notifikasi
- Pilihan bahasa aplikasi

## 🎨 Desain

### Palet Warna
- **Primary**: Biru muda (#667eea) ke Ungu (#764ba2)
- **Success**: Hijau (#28a745)
- **Warning**: Orange (#fd7e14)
- **Danger**: Merah (#dc3545)
- **Info**: Biru (#007bff)

### Tipografi
- **Font**: Poppins (Google Fonts)
- **Weight**: 300, 400, 500, 600, 700

### Gaya Desain
- **Glassmorphism**: Efek kaca dengan backdrop blur
- **Flat Minimal**: Desain bersih dan sederhana
- **Responsive**: Optimal di desktop, tablet, dan mobile
- **Modern**: Animasi halus dan transisi yang smooth

## 📁 Struktur File

```
Sistem Manajemen Keuangan Pribadi/
├── index.html          # File HTML utama
├── css/
│   └── style.css       # File CSS dengan semua styling
├── js/
│   └── app.js          # File JavaScript dengan semua fungsi
└── README.md           # Dokumentasi ini
```

## 🛠️ Teknologi yang Digunakan

- **HTML5**: Struktur semantik dan modern
- **CSS3**: Styling dengan Flexbox, Grid, dan animasi
- **JavaScript ES6+**: Interaktivitas dan logika aplikasi
- **Chart.js**: Library untuk grafik dan chart
- **Font Awesome**: Ikon yang konsisten
- **Google Fonts**: Tipografi Poppins

## 🚀 Cara Menjalankan

1. **Download atau Clone** repository ini
2. **Buka file** `index.html` di browser web
3. **Mulai menggunakan** aplikasi dengan membuat akun atau login

### Persyaratan Browser
- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## 📱 Responsivitas

Aplikasi ini dirancang responsif untuk berbagai ukuran layar:

- **Desktop**: 1200px ke atas
- **Tablet**: 768px - 1199px
- **Mobile**: 320px - 767px

## 🎯 Fitur Interaktif

### Autentikasi
- Login dengan email dan kata sandi
- Registrasi akun baru
- Validasi form real-time
- Session management dengan localStorage

### Dashboard Dinamis
- Update otomatis saat transaksi ditambah/dihapus
- Grafik yang responsif dan interaktif
- Notifikasi toast untuk feedback pengguna

### Manajemen Data
- CRUD operations untuk transaksi dan tujuan
- Pencarian real-time
- Filter berdasarkan kategori dan tanggal
- Validasi input yang ketat

## 🎨 Komponen UI

### Cards
- Shadow yang lembut
- Hover effects
- Gradient backgrounds
- Rounded corners

### Buttons
- Gradient backgrounds
- Hover animations
- Icon integration
- Consistent sizing

### Forms
- Focus states yang jelas
- Validation feedback
- Responsive inputs
- Accessible design

### Modals
- Backdrop blur effect
- Smooth animations
- Responsive sizing
- Close on outside click

## 📊 Data Management

### Local Storage
- User authentication state
- Dark mode preference
- User profile data

### Sample Data
- Transaksi contoh untuk demo
- Tujuan keuangan sample
- Chart data untuk visualisasi

## 🔧 Kustomisasi

### Mengubah Warna
Edit variabel CSS di `css/style.css`:
```css
:root {
    --primary-color: #667eea;
    --secondary-color: #764ba2;
    --success-color: #28a745;
    --danger-color: #dc3545;
}
```

### Menambah Kategori Transaksi
Edit array kategori di `js/app.js`:
```javascript
const categories = {
    'food': 'Makanan',
    'transport': 'Transportasi',
    'shopping': 'Belanja',
    'income': 'Pemasukan',
    'entertainment': 'Hiburan'
};
```

## 🐛 Troubleshooting

### Chart Tidak Muncul
- Pastikan Chart.js library ter-load
- Check console untuk error JavaScript
- Pastikan canvas element ada di DOM

### Styling Tidak Sesuai
- Clear browser cache
- Check CSS file path
- Pastikan Font Awesome dan Google Fonts ter-load

### JavaScript Error
- Check browser console
- Pastikan semua function ter-export dengan benar
- Verify event listeners ter-attach

## 📈 Roadmap

### Fitur Mendatang
- [ ] Backend integration dengan API
- [ ] Database persistence
- [ ] Export ke Excel/PDF
- [ ] Multi-user support
- [ ] Budget planning
- [ ] Recurring transactions
- [ ] Mobile app (PWA)

### Improvements
- [ ] Unit testing
- [ ] Performance optimization
- [ ] Accessibility improvements
- [ ] Internationalization
- [ ] Advanced charts
- [ ] Data backup/restore

## 🤝 Kontribusi

1. Fork repository ini
2. Buat feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit perubahan (`git commit -m 'Add some AmazingFeature'`)
4. Push ke branch (`git push origin feature/AmazingFeature`)
5. Buat Pull Request

## 📄 Lisensi

Distributed under the MIT License. See `LICENSE` for more information.

## 👨‍💻 Developer

**Muhafiz Khairi**
- Email: muhafiz@example.com
- Project Link: [Sistem Manajemen Keuangan Pribadi](https://github.com/muhafiz/keuangan-pribadi)

## 🙏 Acknowledgments

- [Chart.js](https://www.chartjs.org/) untuk library grafik
- [Font Awesome](https://fontawesome.com/) untuk ikon
- [Google Fonts](https://fonts.google.com/) untuk tipografi
- [Poppins Font](https://fonts.google.com/specimen/Poppins) untuk desain yang modern

---

**Selamat menggunakan Sistem Manajemen Keuangan Pribadi! 🎉**
