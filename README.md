# Langkah Mudah Membuat Discord RPC (Desktop)

## Bahan

1. Discord Desktop
2. Node.js (diperlukan untuk menjalankan perintah `npm` dan `node`)
3. Extrak discord-RPC.zip ini dan ambil Berkas `rpc.js`, `start-rpc.bat`, dan `start-rpc.vbs` hasil ekstrak

---

## A. Menyiapkan Application ID

1. Buka Discord Desktop.
2. Kunjungi https://discord.com/developers/applications.
3. Klik **New Application** atau pilih aplikasi yang sudah ada.
4. Pada bagian **General Information**, cari **Application ID**, lalu klik **Copy**.

---

## B. Memasang dan Menjalankan RPC

5. Buat folder `discord-rpc` di lokasi yang tidak memerlukan izin administrator, misalnya `D:\discord-rpc`.
6. Buka folder tersebut, ketik `cmd` pada bilah alamat, lalu tekan Enter.
7. Di Command Prompt, jalankan perintah berikut dan tunggu hingga selesai:
   ```
   npm install @xhayper/discord-rpc
   ```
   Di dalam folder akan muncul `package.json`, `package-lock.json`, dan `node_modules`.
8. Salin `rpc.js`, `start-rpc.bat`, dan `start-rpc.vbs`, dan pindahkan ke folder `discord-rpc`, sejajar dengan `package.json`.
9. Buka `rpc.js` dan edit ganti `APPLICATION_ID_KAMU` dengan Application ID Anda, lalu simpan.
10. Buka `start-rpc.bat` dan edit lokasi penyimpanan discord RPC
11. Buka `start-rpc.vbs` dan edit lokasi penyimpanan discord RPC
12. Di Command Prompt, jalankan perintah berikut:
    ```
    node rpc.js
    ```
13. Jika muncul tulisan `✅ RPC aktif`, periksa profil Discord Anda. Jika RPC tampil, berarti Anda berhasil.
14. Tekan **Ctrl + C** untuk menghentikan RPC, lalu tutup Command Prompt.

---

## C. Mengaktifkan RPC Secara Otomatis

13. Salin `start-rpc.bat` dan `start-rpc.vbs` ke folder `discord-rpc`, sejajar dengan `rpc.js`.
14. Jika folder Anda bukan `D:\discord-rpc`, sesuaikan lokasi folder di dalam kedua berkas tersebut.
15. Klik kanan `start-rpc.vbs`, lalu pilih **Send to → Desktop (create shortcut)**. Pada Windows 11, pilih **Show more options** terlebih dahulu jika menu **Send to** tidak terlihat.
16. Tekan **Win + R**, ketik `shell:startup`, lalu tekan Enter.
17. Pindahkan pintasan dari desktop ke folder Startup yang terbuka.
18. Mulai ulang (*restart*) PC, lalu periksa apakah RPC muncul di profil Discord Anda.

---

## Catatan

- Agar Discord terbuka otomatis, buka **User Settings → Windows Settings**, lalu aktifkan **Open Discord**.
- Agar RPC terlihat di profil, buka **User Settings → Activity Privacy**, lalu aktifkan **Share my activity**.
- Jeda 15 detik pada skrip memberikan waktu bagi Discord untuk terbuka terlebih dahulu.
- Cukup letakkan pintasan `start-rpc.vbs` di folder Startup. Pintasan `start-rpc.bat` tidak perlu dimasukkan agar RPC tidak berjalan dua kali.

Sekian dan terima gaji.
