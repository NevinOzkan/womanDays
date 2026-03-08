/**
 * 8 Mart Dünya Kadınlar Günü - Sayfa Etkileşimleri
 */

// DOM elementleri
const btnMesaj = document.getElementById('btn-mesaj');
const btnCicek = document.getElementById('btn-cicek');
const mesajSection = document.getElementById('mesaj');
const particlesContainer = document.getElementById('particles');
const flowerContainer = document.getElementById('flower-container');

// Çiçek emojileri
const FLOWER_EMOJIS = ['🌸', '🌺', '🌷', '🌹', '💐', '🪷', '🌼'];

/**
 * Particle efektini oluşturur
 */
function createParticles() {
  const particleCount = 25;

  for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    particle.style.left = `${Math.random() * 100}%`;
    particle.style.top = `${Math.random() * 100}%`;
    particle.style.animationDelay = `${Math.random() * 5}s`;
    particle.style.animationDuration = `${6 + Math.random() * 4}s`;
    particlesContainer.appendChild(particle);
  }
}

/**
 * Mesaj bölümüne yumuşak scroll
 */
function scrollToMesaj() {
  mesajSection.scrollIntoView({
    behavior: 'smooth',
    block: 'center'
  });
}

/**
 * Düşen çiçek oluşturur
 */
function createFallingFlower() {
  const flower = document.createElement('span');
  flower.className = 'falling-flower';
  flower.textContent = FLOWER_EMOJIS[Math.floor(Math.random() * FLOWER_EMOJIS.length)];

  const startX = Math.random() * 100;
  flower.style.left = `${startX}%`;
  flower.style.animationDuration = `${4 + Math.random() * 3}s`;
  flower.style.animationDelay = '0s';

  flowerContainer.appendChild(flower);

  // Animasyon bitince DOM'dan kaldır
  const duration = parseFloat(flower.style.animationDuration) * 1000;
  setTimeout(() => {
    flower.remove();
  }, duration);
}

/**
 * Çiçek yağmuru başlatır
 */
function startFlowerRain() {
  const flowerCount = 12;

  for (let i = 0; i < flowerCount; i++) {
    setTimeout(() => {
      createFallingFlower();
    }, i * 150);
  }
}

/**
 * Event listener'ları bağlar
 */
function initEventListeners() {
  btnMesaj.addEventListener('click', scrollToMesaj);
  btnCicek.addEventListener('click', startFlowerRain);
}

/**
 * Uygulama başlatılır
 */
function init() {
  createParticles();
  initEventListeners();
}

// DOM hazır olduğunda başlat
document.addEventListener('DOMContentLoaded', init);
