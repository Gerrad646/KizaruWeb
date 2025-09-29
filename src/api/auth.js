// src/api/auth.js

// Data dummy untuk admin
const DUMMY_USER = {
  nickname: 'admin',
  password: 'password123',
};

// Fungsi ini mensimulasikan panggilan API
export const loginWithCredentials = (nickname, password) => {
  return new Promise((resolve, reject) => {
    // Simulasi delay jaringan
    setTimeout(() => {
      if (nickname === DUMMY_USER.nickname && password === DUMMY_USER.password) {
        // Jika berhasil, kirim data user (tanpa password)
        resolve({ nickname: DUMMY_USER.nickname });
      } else {
        // Jika gagal, kirim pesan error
        reject('Invalid nickname or password');
      }
    }, 1000); // delay 1 detik
  });
};