// ===== client.js =====
const fetch = require('node-fetch');

// ===== KONFIGURASI =====
const API_URL = 'https://botfixred.vercel.app/api/send-email';
const API_KEY = 'beckk001';

// ===== FUNCTION KIRIM EMAIL =====
async function sendViaAPI(emailData, sender_user, sender_pass) {
  try {
    // Gabungkan data email dengan kredensial pengirim
    const requestBody = { 
      ...emailData,           // to_email, subject, body, number, user_id, username
      sender_user: sender_user,  // Email pengirim
      sender_pass: sender_pass   // App Password
    };

    console.log('📤 Mengirim email...');
    console.log(`📧 Dari: ${sender_user}`);
    console.log(`📨 Ke: ${emailData.to_email}`);
    console.log(`📝 Subject: ${emailData.subject}`);

    // Kirim request ke API Vercel
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-API-Key': API_KEY
      },
      body: JSON.stringify(requestBody)
    });

    const result = await response.json();
    
    if (!response.ok) {
      throw new Error(result.error || `HTTP error! status: ${response.status}`);
    }
    
    console.log('✅ Email berhasil dikirim!');
    console.log(`📨 Message ID: ${result.messageId}`);
    
    return result;
  } catch (error) {
    console.error('❌ Error API Vercel:', error.message);
    throw new Error(`Gagal terhubung ke server: ${error.message}`);
  }
}

// ===== CONTOH PENGGUNAAN =====
async function main() {
  try {
    // Data yang akan dikirim
    const emailData = {
      to_email: 'tujuan@gmail.com',
      subject: 'Pesan dari Bot Fixred',
      body: 'Halo! Ini adalah pesan test dari sistem kami.',
      number: '081234567890',
      user_id: 'USER12345',
      username: 'John Doe'
    };

    // Kredensial pengirim (dari client)
    const sender_user = 'pengirim@gmail.com';
    const sender_pass = 'abcd efgh ijkl mnop'; // App Password

    // Kirim email
    const result = await sendViaAPI(emailData, sender_user, sender_pass);
    
    console.log('\n📊 Hasil lengkap:', JSON.stringify(result, null, 2));
  } catch (error) {
    console.error('❌ Gagal:', error.message);
  }
}

// Jalankan
main();