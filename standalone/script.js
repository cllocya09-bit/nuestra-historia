/**
 * =========================================================================
 * NUESTRA HISTORIA - SCRIPT PRINCIPAL
 * =========================================================================
 * 
 * 📸 CÓMO PERSONALIZAR TUS FOTOGRAFÍAS:
 * Coloca tus fotos en la carpeta `fotos/` con los nombres correspondientes.
 * 
 * ✍️ CÓMO EDITAR LOS TEXTOS:
 * Edita directamente el arreglo `MEMORIAS`, `LINEA_TIEMPO` o `ULTIMOS_RECUERDOS` abajo.
 */

// 1. LISTA DE FOTOGRAFÍAS Y RECUERDOS (10 a 20 fotos configurables)
const MEMORIAS = [
  {
    numero: "01",
    titulo: "El primer instante",
    fecha: "El comienzo de todo",
    imagen: "fotos/foto01.jpg",
    imagenRespaldo: "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=1200&q=80",
    descripcion: "Un momento que quizá en su momento parecía pequeño, pero que hoy significa mucho.",
    estilo: "split-left" // Opciones: 'split-left', 'split-right', 'polaroid', 'cinematic'
  },
  {
    numero: "02",
    titulo: "Tardes de café y charlas largas",
    fecha: "Cualquier día ordinario",
    imagen: "fotos/foto02.jpg",
    imagenRespaldo: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1200&q=80",
    descripcion: "Cuando el tiempo pasaba volando y las palabras nunca faltaban. La sencillez de escucharnos.",
    estilo: "split-right"
  },
  {
    numero: "03",
    titulo: "Tu sonrisa espontánea",
    fecha: "Una tarde cualquiera",
    imagen: "fotos/foto03.jpg",
    imagenRespaldo: "https://images.unsplash.com/photo-1494774157365-9e04c6720e47?auto=format&fit=crop&w=1400&q=80",
    descripcion: "De todas las imágenes que guardo en la memoria, las más valiosas son aquellas donde la risa no estaba planeada.",
    estilo: "polaroid"
  },
  {
    numero: "04",
    titulo: "Los caminos recorridos",
    fecha: "Nuestras caminatas",
    imagen: "fotos/foto04.jpg",
    imagenRespaldo: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=1600&q=80",
    descripcion: "Caminar a tu lado siempre hizo que cualquier trayecto fuera más ligero y sincero.",
    estilo: "cinematic"
  },
  {
    numero: "05",
    titulo: "Detalles que no se olvidan",
    fecha: "Un día especial",
    imagen: "fotos/foto05.jpg",
    imagenRespaldo: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1200&q=80",
    descripcion: "Tu forma de cuidar, de estar atenta a cosas que otros no ven y de poner el corazón en lo que haces.",
    estilo: "split-left"
  },
  {
    numero: "06",
    titulo: "Las risas compartidas",
    fecha: "Momentos de complicidad",
    imagen: "fotos/foto06.jpg",
    imagenRespaldo: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=1200&q=80",
    descripcion: "Haber compartido tantas anécdotas y miradas que solo nosotros dos entendíamos.",
    estilo: "polaroid"
  },
  {
    numero: "07",
    titulo: "Atardeceres en silencio",
    fecha: "Al caer la tarde",
    imagen: "fotos/foto07.jpg",
    imagenRespaldo: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1600&q=80",
    descripcion: "Estar en silencio contemplando el cielo y sentir que no hacía falta decir nada más.",
    estilo: "cinematic"
  },
  {
    numero: "08",
    titulo: "Días de apoyo mutuo",
    fecha: "En los días difíciles",
    imagen: "fotos/foto08.jpg",
    imagenRespaldo: "https://images.unsplash.com/photo-1474552226712-ac0f0961a954?auto=format&fit=crop&w=1200&q=80",
    descripcion: "Tu presencia siempre fue un refugio en momentos de incertidumbre y cansancio.",
    estilo: "split-right"
  }
];

// 2. LÍNEA DE TIEMPO
const LINEA_TIEMPO = [
  { numero: "01", titulo: "El comienzo", descripcion: "El día en que dos caminos distintos coincidieron y encontramos un motivo común para sonreír." },
  { numero: "02", titulo: "Primeros recuerdos", descripcion: "Aprender los gustos del otro, las canciones favoritas y la forma de ver el mundo." },
  { numero: "03", titulo: "Momentos simples", descripcion: "Los instantes más valiosos nunca necesitaron grandes planes: una charla, una comida o un café." },
  { numero: "04", titulo: "Aventuras", descripcion: "Explorar sitios nuevos, salir de la rutina y guardar postales que aún permanecen intactas." },
  { numero: "05", titulo: "Sonrisas", descripcion: "Risas sinceras en los días buenos y abrazos que reconfortaban cuando hacía falta." },
  { numero: "06", titulo: "Momentos difíciles", descripcion: "Cuando las responsabilidades y exigencias del estudio y el trabajo ocuparon demasiado espacio en mi mente." },
  { numero: "07", titulo: "Todo lo que aprendí", descripcion: "Entender que lo valioso no se cuida solo en los planes del mañana, sino en la atención del presente." }
];

// 3. ÚLTIMOS RECUERDOS (Cinematográficos)
const ULTIMOS_RECUERDOS = [
  {
    numero: "I",
    titulo: "La luz de un buen recuerdo",
    imagen: "fotos/foto_final01.jpg",
    imagenRespaldo: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80",
    pensamiento: "Hay instantes que no se borran, porque estuvieron llenos de verdad."
  },
  {
    numero: "II",
    titulo: "La gratitud por lo vivido",
    imagen: "fotos/foto_final02.jpg",
    imagenRespaldo: "https://images.unsplash.com/photo-1508672019048-805b876b67e2?auto=format&fit=crop&w=1200&q=80",
    pensamiento: "Cada conversación, cada risa y cada aprendizaje valió completamente la pena."
  },
  {
    numero: "III",
    titulo: "El respeto por tu tiempo",
    imagen: "fotos/foto_final03.jpg",
    imagenRespaldo: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=1200&q=80",
    pensamiento: "Lo más valioso que una persona puede dar es su tiempo y su presencia sincera."
  }
];

// INICIALIZACIÓN
document.addEventListener('DOMContentLoaded', () => {
  renderMemories();
  renderTimeline();
  renderLastMemories();
  initAudio();
  initScrollAnimations();
  initFinalScreenObserver();

  // Botón Comenzar
  const btnComenzar = document.getElementById('btn-comenzar');
  if (btnComenzar) {
    btnComenzar.addEventListener('click', () => {
      startAmbientAudio();
      document.getElementById('introduccion').scrollIntoView({ behavior: 'smooth' });
    });
  }
});

// Renderizador de recuerdos
function renderMemories() {
  const container = document.getElementById('memories-container');
  if (!container) return;

  container.innerHTML = MEMORIAS.map((m) => {
    if (m.estilo === 'cinematic') {
      return `
        <div class="memory-item memory-cinematic reveal">
          <img src="${m.imagen}" alt="${m.titulo}" onerror="this.src='${m.imagenRespaldo}'" loading="lazy">
          <div class="memory-cinematic-content">
            <span class="badge">Recuerdo ${m.numero}</span>
            <h3 class="memory-title">${m.titulo}</h3>
            <p class="memory-caption">${m.descripcion}</p>
          </div>
        </div>
      `;
    }

    if (m.estilo === 'polaroid') {
      return `
        <div class="memory-item memory-polaroid reveal">
          <div class="polaroid-frame">
            <img src="${m.imagen}" alt="${m.titulo}" onerror="this.src='${m.imagenRespaldo}'" loading="lazy">
            <div class="polaroid-caption">
              <h4>${m.titulo}</h4>
              <p>${m.descripcion}</p>
            </div>
          </div>
        </div>
      `;
    }

    const isReverse = m.estilo === 'split-right';
    return `
      <div class="memory-item memory-split ${isReverse ? 'reverse' : ''} reveal">
        <div class="memory-img-wrapper">
          <img src="${m.imagen}" alt="${m.titulo}" onerror="this.src='${m.imagenRespaldo}'" loading="lazy">
        </div>
        <div class="memory-text">
          <div class="memory-header">
            <span class="memory-number">${m.numero}</span>
            <span class="memory-date">• ${m.fecha}</span>
          </div>
          <h3 class="memory-title">${m.titulo}</h3>
          <p class="memory-caption">${m.descripcion}</p>
        </div>
      </div>
    `;
  }).join('');
}

// Renderizador de timeline
function renderTimeline() {
  const container = document.getElementById('timeline-container');
  if (!container) return;

  container.innerHTML = LINEA_TIEMPO.map((t) => `
    <div class="timeline-step reveal">
      <div class="timeline-node">${t.numero}</div>
      <div class="timeline-card">
        <h3 class="timeline-title">${t.numero} — ${t.titulo}</h3>
        <p class="timeline-desc">${t.descripcion}</p>
      </div>
    </div>
  `).join('');
}

// Renderizador de últimos recuerdos
function renderLastMemories() {
  const container = document.getElementById('last-memories-container');
  if (!container) return;

  container.innerHTML = ULTIMOS_RECUERDOS.map((item) => `
    <div class="last-memory-card reveal">
      <div class="last-memory-img-box">
        <img src="${item.imagen}" alt="${item.titulo}" onerror="this.src='${item.imagenRespaldo}'" loading="lazy">
      </div>
      <h3 class="memory-title">${item.titulo}</h3>
      <p class="last-memory-thought">&ldquo;${item.pensamiento}&rdquo;</p>
    </div>
  `).join('');
}

// Observador de scroll para animaciones suaves
function initScrollAnimations() {
  const elements = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
      }
    });
  }, { threshold: 0.15 });

  elements.forEach((el) => observer.observe(el));
}

// Observador para la pantalla final (Secuencia temporizada)
function initFinalScreenObserver() {
  const finalSec = document.getElementById('pantalla-final');
  if (!finalSec) return;

  let triggered = false;
  const observer = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting && !triggered) {
      triggered = true;
      
      const p1 = document.getElementById('final-part-1');
      const p2 = document.getElementById('final-part-2');
      const p3 = document.getElementById('final-part-3');
      const sig = document.getElementById('final-signature');

      if (p1) p1.classList.add('visible');
      setTimeout(() => { if (p2) p2.classList.add('visible'); }, 2200);
      setTimeout(() => { if (p3) p3.classList.add('visible'); }, 4600);
      setTimeout(() => { if (sig) sig.classList.add('visible'); }, 6200);
    }
  }, { threshold: 0.3 });

  observer.observe(finalSec);
}

// Sistema de Audio ambiental
let audioCtx = null;
let isAudioPlaying = false;
let audioInterval = null;

function initAudio() {
  const toggleBtn = document.getElementById('audio-toggle-btn');
  const infoToggle = document.getElementById('audio-info-toggle');

  if (toggleBtn) toggleBtn.addEventListener('click', toggleAudio);
  if (infoToggle) infoToggle.addEventListener('click', toggleAudio);
}

function toggleAudio() {
  const audioElement = document.getElementById('bg-audio');
  const icon = document.getElementById('audio-icon');
  const status = document.getElementById('audio-sub-status');

  if (isAudioPlaying) {
    if (audioElement && !audioElement.paused) audioElement.pause();
    stopSynth();
    isAudioPlaying = false;
    if (icon) icon.innerText = '▶';
    if (status) status.innerText = 'Pausado';
  } else {
    startAmbientAudio();
    isAudioPlaying = true;
    if (icon) icon.innerText = '⏸';
    if (status) status.innerText = 'Sonando';
  }
}

function startAmbientAudio() {
  const audioElement = document.getElementById('bg-audio');
  const icon = document.getElementById('audio-icon');
  const status = document.getElementById('audio-sub-status');

  if (audioElement) {
    audioElement.play().then(() => {
      isAudioPlaying = true;
      if (icon) icon.innerText = '⏸';
      if (status) status.innerText = 'Sonando';
    }).catch(() => {
      // Si no hay archivo mp3 o está bloqueado, usar sintetizador web audio
      startSynth();
      isAudioPlaying = true;
      if (icon) icon.innerText = '⏸';
      if (status) status.innerText = 'Piano ambiental';
    });
  } else {
    startSynth();
  }
}

// Sintetizador Web Audio API de respaldo
function startSynth() {
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    audioCtx = new AudioContextClass();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }

  const chords = [
    [220.00, 277.18, 329.63, 440.00],
    [185.00, 220.00, 277.18, 370.00],
    [196.00, 246.94, 293.66, 392.00],
    [164.81, 220.00, 246.94, 329.63]
  ];

  let chordIdx = 0;
  playChord(chords[chordIdx]);

  audioInterval = setInterval(() => {
    chordIdx = (chordIdx + 1) % chords.length;
    playChord(chords[chordIdx]);
  }, 2800);
}

function playChord(frequencies) {
  if (!audioCtx) return;
  const now = audioCtx.currentTime;

  frequencies.forEach((freq, i) => {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    const filter = audioCtx.createBiquadFilter();

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(850, now);

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now + i * 0.3);

    const noteStart = now + i * 0.3;
    gain.gain.setValueAtTime(0.001, noteStart);
    gain.gain.exponentialRampToValueAtTime(0.06, noteStart + 0.1);
    gain.gain.exponentialRampToValueAtTime(0.0001, noteStart + 3.0);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(audioCtx.destination);

    osc.start(noteStart);
    osc.stop(noteStart + 3.2);
  });
}

function stopSynth() {
  if (audioInterval) {
    clearInterval(audioInterval);
    audioInterval = null;
  }
}

// 7. EFECTO DE DESTELLOS Y CORAZONES AL TOCAR LA PANTALLA
(function setupSparkleTap() {
  const colors = ['#7dd3fc', '#38bdf8', '#bae6fd', '#ffffff', '#60a5fa'];
  
  function createParticle(x, y) {
    const p = document.createElement('div');
    const isHeart = Math.random() > 0.45;
    const color = colors[Math.floor(Math.random() * colors.length)];
    const size = isHeart ? 14 + Math.random() * 8 : 8 + Math.random() * 8;
    const angle = Math.random() * Math.PI * 2;
    const speed = 25 + Math.random() * 45;
    const destX = Math.cos(angle) * speed;
    const destY = Math.sin(angle) * speed - 20;

    p.style.position = 'fixed';
    p.style.left = `${x}px`;
    p.style.top = `${y}px`;
    p.style.pointerEvents = 'none';
    p.style.zIndex = '9999';
    p.style.transform = 'translate(-50%, -50%)';
    p.style.transition = 'all 0.85s cubic-bezier(0.2, 0.8, 0.2, 1)';
    p.style.opacity = '1';

    if (isHeart) {
      p.innerHTML = `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="${color}" style="filter: drop-shadow(0 0 6px rgba(56,189,248,0.8));"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>`;
    } else {
      p.innerHTML = `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="${color}" style="filter: drop-shadow(0 0 8px rgba(125,211,252,0.9));"><path d="M12 0L14.59 9.41L24 12L14.59 14.59L12 24L9.41 14.59L0 12L9.41 9.41L12 0Z"/></svg>`;
    }

    document.body.appendChild(p);

    requestAnimationFrame(() => {
      p.style.transform = `translate(calc(-50% + ${destX}px), calc(-50% + ${destY}px)) scale(0.3) rotate(${Math.random() * 60 - 30}deg)`;
      p.style.opacity = '0';
    });

    setTimeout(() => {
      if (p.parentNode) p.parentNode.removeChild(p);
    }, 900);
  }

  function handleTap(e) {
    const x = e.clientX || (e.touches && e.touches[0] ? e.touches[0].clientX : null);
    const y = e.clientY || (e.touches && e.touches[0] ? e.touches[0].clientY : null);
    if (x === null || y === null) return;

    const count = 6 + Math.floor(Math.random() * 4);
    for (let i = 0; i < count; i++) {
      createParticle(x, y);
    }
  }

  window.addEventListener('click', handleTap);
  window.addEventListener('touchstart', handleTap, { passive: true });
})();
