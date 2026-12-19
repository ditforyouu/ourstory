A LITTLE GALLERY OF US — PETUNJUK

1. Buka script.js.
2. Cari baris:
   const GALLERY_PASSWORD = "ganti-password-lu";
   Ganti teks password dengan password yang kalian mau.
3. Masukkan foto ke folder assets/photos dengan nama file:
   - first-photo.jpg  (foto pertama kalian)
   - her-1.jpg        (foto dia)
   - us-2.jpg         (foto kalian)
   - her-2.jpg        (foto dia yang lain)
   Gunakan format JPG/JPEG dan pertahankan nama file.
4. Masukkan lagu pilihan kalian ke assets/music lalu beri nama:
   our-song.mp3
   Kalau file lagu formatnya bukan MP3, konversi secara legal ke MP3 atau ubah src di index.html.
5. Tes dengan membuka index.html di browser.
6. Untuk Netlify: upload/drag seluruh folder hasil extract ZIP ini ke Netlify.

PENTING TENTANG PASSWORD:
Password di versi ini hanya gerbang sederhana di sisi browser. Ini BUKAN keamanan sungguhan:
password bisa dilihat dari source code JavaScript dan konten situs masih bisa diakses oleh orang yang paham teknis. Jangan taruh foto atau informasi yang sangat pribadi di versi ini.
Kalau ingin benar-benar private, gunakan autentikasi server-side seperti Supabase Auth + aturan Storage/RLS. Jangan mengandalkan menyembunyikan halaman dengan JavaScript.

EDIT ISI:
- Timeline dan surat bisa diedit langsung di index.html.
- Desain warna dan tampilan ada di style.css.
- Interaksi ada di script.js.
