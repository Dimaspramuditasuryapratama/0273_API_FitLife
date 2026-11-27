# API Repository - FitLife

Backend API untuk aplikasi mobile **FitLife** (Kalkulator IMT & Pelacak Kalori Harian).
Dibangun menggunakan Node.js, Express, PostgreSQL, dan JWT untuk keamanan autentikasi.

## 📌 Informasi Proyek
*   **Nama Mahasiswa:** Dimas Pramudita Surya Pratama
*   **NIM:** 0273
*   **Mata Kuliah:** Pengembangan Aplikasi Mobile
*   **Platform:** API (Node.js + PostgreSQL)

## 🚀 Fitur Utama
1.  **Autentikasi:** Register dan Login menggunakan JWT (JSON Web Token).
2.  **Kalkulator IMT:** Menghitung Indeks Massa Tubuh (IMT) dan memberikan kategori (Kurus, Normal, Gemuk, Obesitas).
3.  **Pencatat Kalori:** Menambahkan, melihat, dan menghapus catatan kalori makanan harian.
4.  **Riwayat:** Menyimpan riwayat perhitungan IMT dan kalori ke database PostgreSQL.

---

## 4. Progress Mingguan (Weekly Progress)

Berikut adalah linimasa pengembangan API FitLife yang direkonstruksi berdasarkan riwayat git commit:

### 📅 Minggu 1 (27 Nov 2026 - 30 Nov 2026)
*   **Inisialisasi & Setup Lingkungan**: Setup proyek Node.js, konfigurasi environment `.env`, instalasi dependencies (express, pg, jwt, bcrypt), dan konfigurasi `.gitignore`.
*   **Skema Database**: Pembuatan skema tabel `users`, `bmi_records`, dan `calorie_records` di PostgreSQL.
*   **Sistem Autentikasi**: Implementasi endpoint Register (dengan enkripsi password bcrypt) dan Login (dengan generate JWT Token).
*   **Fitur Kalkulator IMT**: Implementasi endpoint hitung IMT beserta logic kategori dan penyimpanan riwayat.
*   **Fitur Pencatat Kalori**: Implementasi endpoint CRUD (Create, Read, Delete) untuk pencatatan kalori makanan harian.
*   **Middleware Keamanan**: Pembuatan middleware untuk memproteksi endpoint IMT dan Kalori dengan verifikasi JWT Token.

*(Minggu berikutnya akan diperbarui seiring berjalannya pengerjaan Mobile App)*