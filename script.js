// AOS Animatsiyalarini ishga tushirish
AOS.init({
  duration: 800,
  once: true
});

// Elementlarni olish
const loginForm = document.getElementById('login-form');
const loginSection = document.getElementById('login-section');
const mainSection = document.getElementById('main-section');
const userPhoneSpan = document.getElementById('user-phone');

let currentUserPhone = "";

// Login muvaffaqiyatli o'tganda
loginForm.addEventListener('submit', function(e) {
  e.preventDefault();
  const phoneInput = document.getElementById('phone').value.trim();
  
  if (phoneInput !== '') {
    currentUserPhone = phoneInput;
    userPhoneSpan.textContent = currentUserPhone;
    
    // Sahifalarni almashtirish animatsiyasi
    loginSection.classList.add('hidden');
    mainSection.classList.remove('hidden');
    AOS.refresh();
  }
});

// Buyurtma tugmasi bosilganda to'g'ridan-to'g'ri Telegramga yo'naltirish
function sendOrder(serviceName, servicePrice) {
  const telegramUsername = "Muslim_42";
  const message = `Assalomu alaykum! KAMAZ PRO saytidan buyurtma bermoqchiman:%0A%0A📞 Telefon: ${currentUserPhone}%0A🚜 Xizmat: ${serviceName}%0A💰 Narxi: ${servicePrice}`;
  
  const telegramUrl = `https://t.me/${telegramUsername}?text=${message}`;
  window.open(telegramUrl, '_blank');
}