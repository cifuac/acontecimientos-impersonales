/* ==========================================
   APP.JS — Rancière: Acontecimientos Impersonales
   ========================================== */
document.addEventListener('DOMContentLoaded', () => {

  // ========== LOADER ==========
  const loader = document.getElementById('loader');
  window.addEventListener('load', () => setTimeout(() => loader.classList.add('hidden'), 1000));
  setTimeout(() => loader.classList.add('hidden'), 2500);

  // ========== CANVAS PARTICLES ==========
  const canvas = document.getElementById('particles-canvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let particles = [];
    const colors = ['#f59e0b', '#ec4899', '#06b6d4', '#8b5cf6', '#10b981', '#ef4444'];

    function resizeCanvas() {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    class Particle {
      constructor() { this.reset(); }
      reset() {
        this.x = Math.random() * canvas.width;
        this.y = canvas.height + 10;
        this.vx = (Math.random() - 0.5) * 0.5;
        this.vy = -(0.3 + Math.random() * 1.2);
        this.radius = 1.5 + Math.random() * 2.5;
        this.opacity = 0;
        this.maxOpacity = 0.2 + Math.random() * 0.5;
        this.color = colors[Math.floor(Math.random() * colors.length)];
        this.life = 0;
        this.maxLife = 200 + Math.random() * 300;
      }
      update() {
        this.x += this.vx;
        this.y += this.vy;
        this.life++;
        const progress = this.life / this.maxLife;
        if (progress < 0.1) this.opacity = this.maxOpacity * (progress / 0.1);
        else if (progress > 0.7) this.opacity = this.maxOpacity * (1 - (progress - 0.7) / 0.3);
        else this.opacity = this.maxOpacity;
        if (this.life >= this.maxLife) this.reset();
      }
      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.globalAlpha = this.opacity;
        ctx.fill();
        // Glow
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius * 3, 0, Math.PI * 2);
        const grad = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, this.radius * 3);
        grad.addColorStop(0, this.color);
        grad.addColorStop(1, 'transparent');
        ctx.fillStyle = grad;
        ctx.globalAlpha = this.opacity * 0.3;
        ctx.fill();
        ctx.globalAlpha = 1;
      }
    }

    for (let i = 0; i < 60; i++) {
      const p = new Particle();
      p.life = Math.random() * p.maxLife;
      p.y = Math.random() * canvas.height;
      particles.push(p);
    }

    function animateParticles() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => { p.update(); p.draw(); });
      requestAnimationFrame(animateParticles);
    }
    animateParticles();
  }

  // ========== NAV SCROLL ==========
  const nav = document.getElementById('nav');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('.section');

  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 60);
    let cur = '';
    sections.forEach(s => {
      const r = s.getBoundingClientRect();
      if (r.top <= 200 && r.bottom > 200) cur = s.id;
    });
    navLinks.forEach(l => l.classList.toggle('active', l.dataset.section === cur));
  }, { passive: true });

  // ========== MOBILE NAV ==========
  const toggle = document.getElementById('nav-toggle');
  const navLinksEl = document.getElementById('nav-links');
  if (toggle) {
    toggle.addEventListener('click', () => navLinksEl.classList.toggle('open'));
    navLinks.forEach(l => l.addEventListener('click', () => navLinksEl.classList.remove('open')));
  }

  // ========== SCROLL ANIMATIONS ==========
  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const d = parseFloat(e.target.style.animationDelay || '0') * 1000;
        setTimeout(() => e.target.classList.add('visible'), d);
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
  document.querySelectorAll('.animate-in').forEach(el => observer.observe(el));

  // ========== SMOOTH SCROLL ==========
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      e.preventDefault();
      const t = document.querySelector(a.getAttribute('href'));
      if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  // ========== ÁTOMOS DE LO COTIDIANO ==========
  const atomsData = [
    {
      id: 1, title: 'Puertas de cristal', type: 'objeto', typeLabel: 'Objeto',
      passage: '\u00a1Qu\u00e9 placer! \u00a1Qu\u00e9 zambullida! Porque eso le hab\u00eda parecido siempre cuando, con un ligero chirrido de los goznes, que a\u00fan pod\u00eda o\u00edr ahora, abr\u00eda de golpe las puertas de cristal en Bourton y se zambull\u00eda en el aire libre.'
    },
    {
      id: 2, title: 'Bullicio de Londres', type: 'acontecimiento', typeLabel: 'Acontecimiento',
      passage: 'En los ojos de la gente, en su andar el\u00e1stico, o pesado, o fatigado, en los gritos y en el alboroto, en los carruajes, en los autom\u00f3viles, en los autobuses, en las camionetas, en los hombres-anuncio que se arrastraban balance\u00e1ndose, en las bandas de m\u00fasica, en los organillos, en el regocijo y en el tintineo, y en el extra\u00f1o canto de un aeroplano all\u00e1 en lo alto, estaba lo que ella amaba: la vida, Londres, ese momento de junio. Porque era mediados de junio.'
    },
    {
      id: 3, title: 'Joyas y broches', type: 'objeto', typeLabel: 'Objeto',
      passage: 'Los comerciantes colocaban nerviosamente en sus escaparates, manose\u00e1ndolos, sus estr\u00e1s y sus diamantes, sus encantadores broches antiguos de color verde agua con engastes del siglo xviii, con el fin de tentar a los americanos (pero hab\u00eda que economizar y no comprar nada precipitadamente para Elizabeth).'
    },
    {
      id: 4, title: 'Se\u00f1orita Pym y flores', type: 'mixto', typeLabel: 'Persona y Objeto',
      passage: 'Avanz\u00f3, ligera, alta, muy erguida y fue saludada inmediatamente por la se\u00f1orita Pym, con su cara de bot\u00f3n y cuyas manos ten\u00edan siempre un color rojo brillante, como si hubieran permanecido en el agua fr\u00eda junto con las flores. Hab\u00eda multitud de flores: espuelas de caballero, guisantes de olor, ramilletes de lilas, y claveles, montones de claveles.'
    },
    {
      id: 5, title: 'Explosi\u00f3n violenta', type: 'mixto', typeLabel: 'Acontecimiento y Objeto',
      passage: 'La violenta explosi\u00f3n que hab\u00eda sobresaltado a la se\u00f1ora Dalloway y hab\u00eda impulsado a la se\u00f1orita Pym a acercarse al escaparate y disculparse proced\u00eda de un veh\u00edculo que se hab\u00eda detenido junto a la acera exactamente enfrente del escaparate de Mulberry.'
    },
    {
      id: 6, title: 'Septimus Warren Smith', type: 'persona', typeLabel: 'Persona',
      passage: 'Septimus Warren Smith, de treinta a\u00f1os de edad, p\u00e1lido, de nariz aguile\u00f1a, zapatos marrones, gab\u00e1n ra\u00eddo y ojos de color avellana con una mirada de ansiedad que inspiraba una ansiedad igual en los desconocidos. El mundo hab\u00eda alzado su l\u00e1tigo; \u00bfsobre qui\u00e9n descender\u00eda?'
    },
    {
      id: 7, title: 'Palacio de Buckingham', type: 'objeto', typeLabel: 'Objeto',
      passage: 'Mientras tanto, una peque\u00f1a muchedumbre se hab\u00eda concentrado a las puertas del palacio de Buckingham. Formada por pobres gentes toda ella, esperaba indolente, aunque confiada; todos miraban al palacio, con la bandera ondeando al viento, y a Victoria, erguida sobre su pedestal, y admiraban las ca\u00eddas de agua del monumento, sus geranios...'
    },
    {
      id: 8, title: 'Aeroplano de humo', type: 'mixto', typeLabel: 'Objeto y Acontecimiento',
      passage: 'Qu\u00e9 extra\u00f1o; era silencioso. No se o\u00eda un solo ruido por encima del tr\u00e1fico. Parec\u00eda que nadie lo pilotara, que volaba por su propia voluntad. Y ahora, mientras sub\u00eda trazando m\u00e1s y m\u00e1s curvas y luego directo hacia lo alto, como si ascendiera en \u00e9xtasis, por puro gozo, un humo blanco surgi\u00f3 tras \u00e9l dibujando bucles en el aire y escribiendo una T, una O y una F.'
    },
    {
      id: 9, title: 'Recibidor-cripta', type: 'objeto', typeLabel: 'Objeto',
      passage: 'El recibidor estaba fresco como una cripta. La se\u00f1ora Dalloway se llev\u00f3 la mano a los ojos y, mientras la criada cerraba la puerta, oy\u00f3 el susurro de las faldas de Lucy y se sinti\u00f3 como una monja que ha dejado el mundo y siente en torno a ella los velos conocidos y la respuesta a antiguas oraciones. La cocinera silbaba en la cocina. Oy\u00f3 el teclear de la m\u00e1quina de escribir.'
    },
    {
      id: 10, title: 'Habitaci\u00f3n del \u00e1tico', type: 'objeto', typeLabel: 'Objeto',
      passage: 'Como una monja que vuelve a su retiro o como un ni\u00f1o que explora una torre, subi\u00f3 las escaleras, se detuvo junto a la ventana y entr\u00f3 en el ba\u00f1o. All\u00ed estaba el lin\u00f3leo verde y un grifo goteando. Un vac\u00edo en el coraz\u00f3n de la vida; una habitaci\u00f3n en el \u00e1tico.'
    },
    {
      id: 11, title: 'Peter Walsh llorando', type: 'persona', typeLabel: 'Persona',
      passage: 'Peter Walsh se hab\u00eda levantado, se hab\u00eda acercado a la ventana y se hab\u00eda quedado de pie de espaldas a ella, limpi\u00e1ndose las l\u00e1grimas con un pa\u00f1uelo. Parec\u00eda arrogante, y seco, y desolado, con sus delgados omoplatos levantando ligeramente su chaqueta y son\u00e1ndose la nariz violentamente.'
    },
    {
      id: 12, title: 'Soldados marchando', type: 'mixto', typeLabel: 'Personas y Acontecimiento',
      passage: 'Unos muchachos de uniforme, armados con fusiles, marchaban con la vista al frente, los brazos r\u00edgidos y en sus rostros una expresi\u00f3n que recordaba las inscripciones escritas al pie de una estatua y que ensalzan el deber, la gratitud, la fidelidad y el amor a Inglaterra.'
    },
    {
      id: 13, title: 'Ni\u00f1era tejiendo', type: 'persona', typeLabel: 'Persona',
      passage: 'La ni\u00f1era de cabello gris sigui\u00f3 haciendo punto mientras Peter Walsh, sentado en el banco caliente junto a ella, empez\u00f3 a roncar. Con su vestido gris y moviendo las manos infatigable pero silenciosamente, parec\u00eda la defensora de los derechos de los durmientes, como una de esas presencias espectrales que se elevan al anochecer en los bosques hechas de cielo y de ramas.'
    },
    {
      id: 14, title: 'Alucinaciones de Septimus', type: 'acontecimiento', typeLabel: 'Acontecimiento',
      passage: 'Luego, cuando llegaron a casa apenas pod\u00eda andar. Se ech\u00f3 en el sof\u00e1 e hizo que Rezia le cogiera de la mano para impedir que cayera m\u00e1s y m\u00e1s, exclam\u00f3, hasta caer en las llamas; ve\u00eda rostros que se re\u00edan de \u00e9l dirigi\u00e9ndole insultos horribles desde las paredes, y manos que surg\u00edan en torno a la pantalla de la chimenea y le se\u00f1alaban.'
    },
    {
      id: 15, title: 'Danza de la naturaleza', type: 'mixto', typeLabel: 'Acontecimiento y Objeto',
      passage: 'Contemplar c\u00f3mo una hoja se estremec\u00eda en una r\u00e1faga de aire constitu\u00eda un placer exquisito. Las golondrinas que se lanzaban en picado, revoloteando, girando y girando y sin embargo con un control perfecto, como sujetas por unas gomas el\u00e1sticas, y las moscas subiendo y bajando, y el sol centrado ahora en esta hoja, ahora en aquella...'
    },
    {
      id: 16, title: 'Sir William Bradshaw', type: 'persona', typeLabel: 'Persona',
      passage: 'All\u00ed, en aquella habitaci\u00f3n gris, rodeados de cuadros y muebles de gran valor, bajo la claraboya de vidrio, los enfermos se enteraban del alcance de sus transgresiones; acurrucados en sillones, contemplaban c\u00f3mo sir William practicaba, exclusivamente para ellos, un curioso ejercicio con los brazos, que primero extend\u00eda y luego volv\u00eda a apoyar bruscamente en sus caderas...'
    },
    {
      id: 17, title: 'Ritual del almuerzo', type: 'acontecimiento', typeLabel: 'Acontecimiento',
      passage: 'Y as\u00ed, a trav\u00e9s de puertas batientes, comenz\u00f3 un inaudible y exquisito trasiego de criadas con delantal y cofia blancos, criadas innecesarias pero versadas en un misterio o gran enga\u00f1o practicado por las anfitrionas de Mayfair desde la una y media hasta las dos de la tarde...'
    },
    {
      id: 18, title: 'La ambulancia', type: 'mixto', typeLabel: 'Objeto y Acontecimiento',
      passage: 'Es uno de los triunfos de la civilizaci\u00f3n, pens\u00f3 Peter Walsh. Es uno de los triunfos de la civilizaci\u00f3n, pens\u00f3 mientras sonaba estridente la sirena de la ambulancia. Veloz, limpiamente, la ambulancia corr\u00eda hacia el hospital despu\u00e9s de recoger con prontitud, humanamente, a alg\u00fan pobre diablo...'
    },
    {
      id: 19, title: 'Llegada a la fiesta', type: 'mixto', typeLabel: 'Acontecimiento y Objeto',
      passage: 'El cuerpo deb\u00eda contraerse al entrar en la casa, la casa iluminada con la puerta abierta y, ante ella, autom\u00f3viles detenidos de los que descend\u00edan mujeres lujosamente ataviadas; el esp\u00edritu deb\u00eda reunir valor para resistir. Abri\u00f3 la larga hoja de su navaja.'
    },
    {
      id: 20, title: 'El reloj', type: 'objeto', typeLabel: 'Objeto',
      passage: 'De alguna manera se sinti\u00f3 muy semejante al joven que se hab\u00eda suicidado. Se alegr\u00f3 de que lo hubiera hecho, de que se lo hubiera jugado todo mientras ellos segu\u00edan viviendo. El reloj daba las horas. Los c\u00edrculos de plomo se disolvieron en el aire. Pero ella deb\u00eda volver. Unirse a los dem\u00e1s.'
    }
  ];

  let currentCardId = null;
  let lastFocusedAtom = null;

  // Expose for 3D scene access
  window.atomsData = atomsData;

  function renderAtomsFallback() {
    var field = document.getElementById('atoms-field');
    if (!field) return;
    field.style.display = 'flex';

    atomsData.forEach(function (item, index) {
      var atom = document.createElement('div');
      atom.className = 'atom';
      atom.dataset.type = item.type;
      atom.dataset.id = item.id;
      atom.setAttribute('role', 'button');
      atom.setAttribute('tabindex', '0');
      atom.setAttribute('aria-label', 'Pasaje ' + item.id + ': ' + item.title);
      atom.style.setProperty('--float-delay', (Math.random() * 3).toFixed(2) + 's');

      atom.innerHTML =
        '<span class="atom-number">' + item.id + '</span>' +
        '<span class="atom-tooltip">' + item.title + '</span>';

      setTimeout(function () { atom.classList.add('atom-visible'); }, 60 * index);

      atom.addEventListener('click', function () {
        lastFocusedAtom = atom;
        openGlassCard(item.id);
      });
      atom.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          lastFocusedAtom = atom;
          openGlassCard(item.id);
        }
      });

      field.appendChild(atom);
    });
  }

  // ========== THREE.JS 3D ORBITING ATOMS ==========
  function initAtoms3D() {
    if (typeof THREE === 'undefined') { renderAtomsFallback(); return; }

    var container = document.getElementById('atoms-3d-container');
    var cvs = document.getElementById('atoms-3d-canvas');
    if (!container || !cvs) { renderAtomsFallback(); return; }

    try {
      buildScene(container, cvs);
    } catch (e) {
      console.warn('Three.js 3D scene failed, using fallback:', e);
      cvs.style.display = 'none';
      renderAtomsFallback();
    }
  }

  function buildScene(container, cvs) {
    var WIDTH = container.clientWidth;
    var HEIGHT = container.clientHeight;
    var htmlPortraitEl = container.querySelector('.atoms-center-portrait');
    var useHtmlPortraitOverlay = !!htmlPortraitEl;
    var rootStyles = window.getComputedStyle(document.documentElement);

    function cssVar(name, fallback) {
      var value = rootStyles.getPropertyValue(name);
      return (value && value.trim()) || fallback;
    }

    function cssVarToHex(name, fallback) {
      return new THREE.Color(cssVar(name, fallback)).getHex();
    }

    // --- Color Maps ---
    var COLOR_MAP = {
      objeto:         { main: cssVarToHex('--atom-objeto', '#e66100'), glow: cssVarToHex('--atom-objeto', '#e66100') },
      persona:        { main: cssVarToHex('--atom-persona', '#cc2e75'), glow: cssVarToHex('--atom-persona', '#cc2e75') },
      acontecimiento: { main: cssVarToHex('--atom-acontecimiento', '#0072b2'), glow: cssVarToHex('--atom-acontecimiento', '#0072b2') },
      mixto:          { main: cssVarToHex('--atom-mixto', '#009e73'), glow: cssVarToHex('--atom-mixto', '#009e73') }
    };

    // --- Scene ---
    var scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x0a0618, 0.04);

    // --- Camera ---
    var camera = new THREE.PerspectiveCamera(50, WIDTH / HEIGHT, 0.1, 200);
    camera.position.set(0, 1.5, 11);
    camera.lookAt(0, 0, 0);

    // --- Renderer ---
    var renderer = new THREE.WebGLRenderer({ canvas: cvs, antialias: true, alpha: true });
    renderer.setSize(WIDTH, HEIGHT);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.0;
    renderer.outputEncoding = THREE.sRGBEncoding;

    // --- Lighting ---
    var ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);

    var centralLight = new THREE.PointLight(0xffe4c4, 0.8, 25);
    centralLight.position.set(0, 0, 2);
    scene.add(centralLight);

    var topLight = new THREE.DirectionalLight(0xffffff, 0.3);
    topLight.position.set(5, 10, 5);
    scene.add(topLight);

    // --- Starfield Background ---
    var starsCount = 400;
    var starsGeo = new THREE.BufferGeometry();
    var starsPos = new Float32Array(starsCount * 3);
    for (var i = 0; i < starsCount; i++) {
      starsPos[i * 3]     = (Math.random() - 0.5) * 60;
      starsPos[i * 3 + 1] = (Math.random() - 0.5) * 60;
      starsPos[i * 3 + 2] = -15 - Math.random() * 30;
    }
    starsGeo.setAttribute('position', new THREE.BufferAttribute(starsPos, 3));
    var starsMat = new THREE.PointsMaterial({
      color: 0xffffff,
      size: 0.08,
      transparent: true,
      opacity: 0.6,
      sizeAttenuation: true
    });
    scene.add(new THREE.Points(starsGeo, starsMat));

    // --- Portrait (Central) ---
    var portraitGroup = new THREE.Group();
    portraitGroup.rotation.x = 0.18;
    scene.add(portraitGroup);

    // Create canvas-based portrait texture (fallback / placeholder)
    function createPortraitFallbackTexture() {
      var c = document.createElement('canvas');
      c.width = 512; c.height = 512;
      var cx = c.getContext('2d');
      // Dark circular gradient
      var g = cx.createRadialGradient(256, 256, 0, 256, 256, 256);
      g.addColorStop(0, '#2d1b4e');
      g.addColorStop(0.5, '#1a0f30');
      g.addColorStop(1, 'transparent');
      cx.fillStyle = g;
      cx.beginPath();
      cx.arc(256, 256, 256, 0, Math.PI * 2);
      cx.fill();
      // VW monogram
      cx.font = 'italic 120px Cormorant Garamond, serif';
      cx.textAlign = 'center';
      cx.textBaseline = 'middle';
      cx.fillStyle = 'rgba(251, 191, 36, 0.3)';
      cx.fillText('VW', 256, 240);
      // Subtitle
      cx.font = '24px Inter, sans-serif';
      cx.fillStyle = 'rgba(255, 255, 255, 0.15)';
      cx.fillText('Virginia Woolf', 256, 320);
      var fallbackTex = new THREE.CanvasTexture(c);
      fallbackTex.encoding = THREE.sRGBEncoding;
      return fallbackTex;
    }

    var portraitRadius = 2.0;
    var portraitGeo = new THREE.CircleGeometry(portraitRadius, 80);
    var portraitTexture = createPortraitFallbackTexture();
    var portraitFrontMat = new THREE.MeshBasicMaterial({
      map: portraitTexture,
      transparent: true,
      side: THREE.DoubleSide,
      depthWrite: false
    });
    var portraitBackMat = new THREE.MeshBasicMaterial({
      map: portraitTexture,
      transparent: true,
      side: THREE.DoubleSide,
      depthWrite: false
    });
    var portraitFrontMesh = new THREE.Mesh(portraitGeo, portraitFrontMat);
    portraitFrontMesh.position.z = 0.03;
    portraitGroup.add(portraitFrontMesh);

    var portraitBackMesh = new THREE.Mesh(portraitGeo, portraitBackMat);
    portraitBackMesh.position.z = -0.03;
    portraitBackMesh.rotation.y = Math.PI;
    portraitGroup.add(portraitBackMesh);

    var portraitEdgeGeo = new THREE.TorusGeometry(portraitRadius + 0.02, 0.03, 12, 120);
    var portraitEdgeMat = new THREE.MeshStandardMaterial({
      color: 0xfbbf24,
      emissive: 0xd97706,
      emissiveIntensity: 0.3,
      roughness: 0.45,
      metalness: 0.15
    });
    var portraitEdge = new THREE.Mesh(portraitEdgeGeo, portraitEdgeMat);
    portraitGroup.add(portraitEdge);

    function applyPortraitTexture(tex) {
      tex.encoding = THREE.sRGBEncoding;
      tex.minFilter = THREE.LinearMipmapLinearFilter;
      tex.magFilter = THREE.LinearFilter;
      tex.anisotropy = renderer.capabilities.getMaxAnisotropy();
      tex.needsUpdate = true;
      portraitFrontMat.map = tex;
      portraitBackMat.map = tex;
      portraitFrontMat.needsUpdate = true;
      portraitBackMat.needsUpdate = true;
    }

    function createTextureFromImageElement(imgEl) {
      var tex = new THREE.Texture(imgEl);
      tex.flipY = true;
      return tex;
    }

    function loadPortraitTextureFromUrls(urls) {
      var loader = new THREE.TextureLoader();
      var idx = 0;

      function tryLoad() {
        if (idx >= urls.length) return;
        loader.load(
          urls[idx],
          function (tex) { applyPortraitTexture(tex); },
          undefined,
          function () {
            idx += 1;
            tryLoad();
          }
        );
      }

      tryLoad();
    }

    function loadPortraitTexture() {
      var imgEl = document.getElementById('woolf-portrait-src');
      var fallbackUrls = ['images/virginia_woolf_portrait.jpg'];

      if (!imgEl) {
        loadPortraitTextureFromUrls(fallbackUrls);
        return;
      }

      function applyFromDOM() {
        if (imgEl.naturalWidth > 0 && imgEl.naturalHeight > 0) {
          applyPortraitTexture(createTextureFromImageElement(imgEl));
          return true;
        }
        return false;
      }

      if (imgEl.complete && applyFromDOM()) return;

      imgEl.addEventListener('load', function () {
        applyFromDOM();
      }, { once: true });

      imgEl.addEventListener('error', function () {
        loadPortraitTextureFromUrls(fallbackUrls);
      }, { once: true });

      // If browser already has src resolved, also attempt URL loading as backup.
      var resolved = imgEl.currentSrc || imgEl.src;
      if (resolved) {
        loadPortraitTextureFromUrls([resolved].concat(fallbackUrls));
      }
    }
    if (!useHtmlPortraitOverlay) {
      loadPortraitTexture();
    }

    var coreGlowGeo = new THREE.CircleGeometry(portraitRadius + 0.03, 80);
    var coreGlowMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.16,
      side: THREE.DoubleSide,
      depthWrite: false
    });
    var coreGlow = new THREE.Mesh(coreGlowGeo, coreGlowMat);
    coreGlow.position.z = -0.035;
    portraitGroup.add(coreGlow);

    // Glow ring behind portrait
    var glowRingGeo = new THREE.RingGeometry(portraitRadius, portraitRadius + 0.5, 64);
    var glowRingMat = new THREE.MeshBasicMaterial({
      color: 0xfbbf24,
      transparent: true,
      opacity: 0.08,
      side: THREE.DoubleSide,
      depthWrite: false
    });
    var glowRing = new THREE.Mesh(glowRingGeo, glowRingMat);
    glowRing.position.z = -0.05;
    portraitGroup.add(glowRing);

    // Second larger glow
    var outerGlowGeo = new THREE.RingGeometry(portraitRadius + 0.4, portraitRadius + 1.2, 64);
    var outerGlowMat = new THREE.MeshBasicMaterial({
      color: 0x8b5cf6,
      transparent: true,
      opacity: 0.04,
      side: THREE.DoubleSide,
      depthWrite: false
    });
    var outerGlow = new THREE.Mesh(outerGlowGeo, outerGlowMat);
    outerGlow.position.z = -0.1;
    portraitGroup.add(outerGlow);

    if (useHtmlPortraitOverlay) {
      // Hide the WebGL portrait disc and keep only halo rings; the visual portrait is rendered in HTML.
      portraitFrontMesh.visible = false;
      portraitBackMesh.visible = false;
      portraitEdge.visible = false;
      coreGlow.visible = false;
    }

    // --- Orbital Rings (visual paths) ---
    var orbits = [
      { radius: 3.2,  tiltX: 0.25,  tiltZ: 0.1,  speed: 0.18 },
      { radius: 4.0,  tiltX: -0.45, tiltZ: 0.35, speed: -0.12 },
      { radius: 4.9,  tiltX: 0.6,   tiltZ: -0.25, speed: 0.09 },
      { radius: 5.8,  tiltX: -0.15, tiltZ: 0.55, speed: -0.065 }
    ];

    // Distribute 20 atoms: 5 per orbit
    var atomsPerOrbit = 5;
    var orbitGroups = [];

    orbits.forEach(function (orb) {
      var group = new THREE.Group();
      group.rotation.x = orb.tiltX;
      group.rotation.z = orb.tiltZ;

      // Visual orbit ring (thin torus)
      var torusGeo = new THREE.TorusGeometry(orb.radius, 0.012, 8, 120);
      var torusMat = new THREE.MeshBasicMaterial({
        color: 0x8888aa,
        transparent: true,
        opacity: 0.07
      });
      group.add(new THREE.Mesh(torusGeo, torusMat));

      scene.add(group);
      orbitGroups.push(group);
    });

    // --- Create Atom Meshes ---
    var atomMeshes = [];
    var allSpheres = [];
    var sharedGeo = new THREE.SphereGeometry(0.25, 24, 24);

    // Glow sprite texture
    function createGlowTexture(color) {
      var c = document.createElement('canvas');
      c.width = 64; c.height = 64;
      var cx = c.getContext('2d');
      var g = cx.createRadialGradient(32, 32, 0, 32, 32, 32);
      var hexStr = '#' + new THREE.Color(color).getHexString();
      g.addColorStop(0, hexStr);
      g.addColorStop(0.4, hexStr + '66');
      g.addColorStop(1, 'transparent');
      cx.fillStyle = g;
      cx.fillRect(0, 0, 64, 64);
      return new THREE.CanvasTexture(c);
    }

    // Number sprite
    function createNumberSprite(num) {
      var c = document.createElement('canvas');
      c.width = 64; c.height = 64;
      var cx = c.getContext('2d');
      cx.font = 'bold 36px Outfit, sans-serif';
      cx.textAlign = 'center';
      cx.textBaseline = 'middle';
      cx.fillStyle = 'rgba(255,255,255,0.92)';
      cx.shadowColor = 'rgba(0,0,0,0.5)';
      cx.shadowBlur = 4;
      cx.fillText(String(num), 32, 32);
      var tex = new THREE.CanvasTexture(c);
      var mat = new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false });
      var sprite = new THREE.Sprite(mat);
      sprite.scale.set(0.3, 0.3, 1);
      sprite.raycast = function () {}; // prevent sprite from intercepting raycasts
      return sprite;
    }

    atomsData.forEach(function (data, idx) {
      var orbitIdx = Math.floor(idx / atomsPerOrbit);
      var posInOrbit = idx % atomsPerOrbit;
      var orb = orbits[orbitIdx];
      var colors = COLOR_MAP[data.type];

      // Sphere mesh
      var mat = new THREE.MeshBasicMaterial({
        color: colors.main,
        toneMapped: false
      });
      var sphere = new THREE.Mesh(sharedGeo, mat);

      // Initial position on orbit
      var baseAngle = (posInOrbit / atomsPerOrbit) * Math.PI * 2 + (Math.random() * 0.3);
      sphere.position.x = Math.cos(baseAngle) * orb.radius;
      sphere.position.z = Math.sin(baseAngle) * orb.radius;

      // Store data for raycasting
      sphere.userData = { atomId: data.id, type: data.type, title: data.title, typeLabel: data.typeLabel };

      // Add number label
      var numSprite = createNumberSprite(data.id);
      sphere.add(numSprite);

      // Add glow sprite behind sphere
      var glowTex = createGlowTexture(colors.glow);
      var glowMat = new THREE.SpriteMaterial({
        map: glowTex,
        transparent: true,
        opacity: 0.42,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        toneMapped: false
      });
      var glowSprite = new THREE.Sprite(glowMat);
      glowSprite.scale.set(1.2, 1.2, 1);
      glowSprite.raycast = function () {};
      sphere.add(glowSprite);

      orbitGroups[orbitIdx].add(sphere);
      allSpheres.push(sphere);

      atomMeshes.push({
        mesh: sphere,
        data: data,
        orbitIdx: orbitIdx,
        baseAngle: baseAngle,
        orbitRadius: orb.radius,
        orbitSpeed: orb.speed,
        originalScale: 1.0
      });
    });

    // --- Tooltip ---
    var tooltip = document.createElement('div');
    tooltip.className = 'atom-3d-tooltip';
    container.appendChild(tooltip);

    // --- Accessibility buttons ---
    var a11y = document.createElement('div');
    a11y.className = 'atoms-3d-a11y';
    a11y.setAttribute('role', 'group');
    a11y.setAttribute('aria-label', 'Átomos de lo cotidiano — 20 pasajes de La señora Dalloway');
    atomsData.forEach(function (item) {
      var btn = document.createElement('button');
      btn.className = 'atoms-3d-a11y-btn';
      btn.setAttribute('aria-label', 'Pasaje ' + item.id + ': ' + item.title);
      btn.textContent = item.id + '. ' + item.title;
      btn.addEventListener('click', function () { openGlassCard(item.id); });
      a11y.appendChild(btn);
    });
    container.appendChild(a11y);

    // --- Raycaster ---
    var raycaster = new THREE.Raycaster();
    var mouse = new THREE.Vector2();
    var hoveredAtom = null;

    function updateMouse(clientX, clientY) {
      var rect = cvs.getBoundingClientRect();
      mouse.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    }

    var rayThrottle = false;
    cvs.addEventListener('mousemove', function (e) {
      if (rayThrottle) return;
      rayThrottle = true;
      requestAnimationFrame(function () {
        rayThrottle = false;
        updateMouse(e.clientX, e.clientY);
        raycaster.setFromCamera(mouse, camera);
        var hits = raycaster.intersectObjects(allSpheres, false);

        if (hits.length > 0) {
          var obj = hits[0].object;
          cvs.style.cursor = 'pointer';

          if (hoveredAtom !== obj) {
            if (hoveredAtom) hoveredAtom.scale.setScalar(1);
            hoveredAtom = obj;
            hoveredAtom.scale.setScalar(1.35);
          }

          var rect = cvs.getBoundingClientRect();
          tooltip.textContent = obj.userData.title;
          tooltip.classList.add('visible');
          tooltip.style.left = (e.clientX - rect.left) + 'px';
          tooltip.style.top = (e.clientY - rect.top - 44) + 'px';
        } else {
          cvs.style.cursor = 'grab';
          if (hoveredAtom) { hoveredAtom.scale.setScalar(1); hoveredAtom = null; }
          tooltip.classList.remove('visible');
        }
      });
    });

    cvs.addEventListener('mouseleave', function () {
      if (hoveredAtom) { hoveredAtom.scale.setScalar(1); hoveredAtom = null; }
      tooltip.classList.remove('visible');
    });

    // --- Click detection (distinguish from drag) ---
    var pointerDown = { x: 0, y: 0 };
    cvs.addEventListener('mousedown', function (e) {
      pointerDown.x = e.clientX;
      pointerDown.y = e.clientY;
    });
    cvs.addEventListener('click', function (e) {
      var dx = e.clientX - pointerDown.x;
      var dy = e.clientY - pointerDown.y;
      if (Math.sqrt(dx * dx + dy * dy) > 6) return; // was a drag

      updateMouse(e.clientX, e.clientY);
      raycaster.setFromCamera(mouse, camera);
      var hits = raycaster.intersectObjects(allSpheres, false);
      if (hits.length > 0) {
        openGlassCard(hits[0].object.userData.atomId);
      }
    });

    // Touch support
    cvs.addEventListener('touchend', function (e) {
      if (!e.changedTouches.length) return;
      var touch = e.changedTouches[0];
      updateMouse(touch.clientX, touch.clientY);
      raycaster.setFromCamera(mouse, camera);
      var hits = raycaster.intersectObjects(allSpheres, false);
      if (hits.length > 0) {
        e.preventDefault();
        openGlassCard(hits[0].object.userData.atomId);
      }
    }, { passive: false });

    // --- Manual Camera Orbit ---
    var isDragging = false;
    var prevMouse = { x: 0, y: 0 };
    var cameraTheta = 0;   // horizontal angle
    var cameraPhi = 0.15;  // vertical angle (slight elevation)
    var cameraDistance = 11;
    var autoRotateSpeed = 0.08;
    var idleTime = 0;

    function updateCameraPosition() {
      camera.position.x = Math.sin(cameraTheta) * Math.cos(cameraPhi) * cameraDistance;
      camera.position.y = Math.sin(cameraPhi) * cameraDistance * 0.3 + 0.5;
      camera.position.z = Math.cos(cameraTheta) * Math.cos(cameraPhi) * cameraDistance;
      camera.lookAt(0, 0, 0);
    }
    updateCameraPosition();

    cvs.addEventListener('mousedown', function (e) {
      if (e.button === 0) { isDragging = true; prevMouse.x = e.clientX; prevMouse.y = e.clientY; }
    });
    window.addEventListener('mouseup', function () { isDragging = false; });
    window.addEventListener('mousemove', function (e) {
      if (!isDragging) return;
      var dx = e.clientX - prevMouse.x;
      var dy = e.clientY - prevMouse.y;
      cameraTheta -= dx * 0.005;
      cameraPhi = Math.max(-0.4, Math.min(0.6, cameraPhi + dy * 0.003));
      prevMouse.x = e.clientX;
      prevMouse.y = e.clientY;
      idleTime = 0;
      updateCameraPosition();
    });

    // Touch drag
    var touchStart = null;
    cvs.addEventListener('touchstart', function (e) {
      if (e.touches.length === 1) {
        touchStart = { x: e.touches[0].clientX, y: e.touches[0].clientY };
      }
    }, { passive: true });
    cvs.addEventListener('touchmove', function (e) {
      if (!touchStart || e.touches.length !== 1) return;
      var dx = e.touches[0].clientX - touchStart.x;
      var dy = e.touches[0].clientY - touchStart.y;
      cameraTheta -= dx * 0.005;
      cameraPhi = Math.max(-0.4, Math.min(0.6, cameraPhi + dy * 0.003));
      touchStart.x = e.touches[0].clientX;
      touchStart.y = e.touches[0].clientY;
      idleTime = 0;
      updateCameraPosition();
    }, { passive: true });

    // --- Resize ---
    function onResize() {
      WIDTH = container.clientWidth;
      HEIGHT = container.clientHeight;
      camera.aspect = WIDTH / HEIGHT;
      camera.updateProjectionMatrix();
      renderer.setSize(WIDTH, HEIGHT);
    }
    window.addEventListener('resize', onResize);

    // --- Pause when not visible ---
    var isVisible = true;
    var visObserver = new IntersectionObserver(function (entries) {
      isVisible = entries[0].isIntersecting;
    }, { threshold: 0.05 });
    visObserver.observe(container);

    // --- Reduced motion ---
    var prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // --- Animation Loop ---
    var clock = new THREE.Clock();

    function animate() {
      requestAnimationFrame(animate);
      if (!isVisible) return;

      var elapsed = clock.getElapsedTime();
      idleTime += 0.016;

      // Auto-rotate when idle
      if (!isDragging && idleTime > 2 && !prefersReduced) {
        cameraTheta += autoRotateSpeed * 0.016;
        updateCameraPosition();
      }

      // Update atom positions along orbits
      atomMeshes.forEach(function (entry) {
        var speed = prefersReduced ? 0 : entry.orbitSpeed;
        var angle = entry.baseAngle + elapsed * speed;
        entry.mesh.position.x = Math.cos(angle) * entry.orbitRadius;
        entry.mesh.position.z = Math.sin(angle) * entry.orbitRadius;
        // Subtle bobbing
        entry.mesh.position.y = Math.sin(elapsed * 0.6 + entry.baseAngle * 2) * 0.08;
      });

      // Gentle portrait pulsing
      var pScale = 1 + Math.sin(elapsed * 0.4) * 0.015;
      portraitGroup.scale.set(pScale, pScale, 1);
      if (!prefersReduced) {
        // Keep the portrait readable while still giving a clear 3D motion.
        portraitGroup.rotation.z = elapsed * 0.45;
        portraitGroup.rotation.y = Math.sin(elapsed * 0.55) * 0.35;
        portraitGroup.rotation.x = 0.18 + Math.sin(elapsed * 0.4) * 0.04;
      }

      if (useHtmlPortraitOverlay && htmlPortraitEl) {
        if (prefersReduced) {
          htmlPortraitEl.style.setProperty('--portrait-rot-x', '14deg');
          htmlPortraitEl.style.setProperty('--portrait-rot-y', '0deg');
          htmlPortraitEl.style.setProperty('--portrait-rot-z', '0deg');
          htmlPortraitEl.style.setProperty('--portrait-depth', '12px');
          htmlPortraitEl.style.setProperty('--portrait-scale', '1');
        } else {
          var rotX = 14 + Math.sin(elapsed * 0.4) * 2.8;
          var rotY = elapsed * 32;
          var rotZ = Math.sin(elapsed * 0.26) * 2.2;
          var depth = 12 + Math.sin(elapsed * 0.7) * 1.3;
          var scale = 1 + Math.sin(elapsed * 0.4) * 0.018;
          htmlPortraitEl.style.setProperty('--portrait-rot-x', rotX.toFixed(2) + 'deg');
          htmlPortraitEl.style.setProperty('--portrait-rot-y', rotY.toFixed(2) + 'deg');
          htmlPortraitEl.style.setProperty('--portrait-rot-z', rotZ.toFixed(2) + 'deg');
          htmlPortraitEl.style.setProperty('--portrait-depth', depth.toFixed(2) + 'px');
          htmlPortraitEl.style.setProperty('--portrait-scale', scale.toFixed(3));
        }
      }

      // Glow ring pulse
      glowRingMat.opacity = 0.06 + Math.sin(elapsed * 0.8) * 0.03;
      outerGlowMat.opacity = 0.03 + Math.sin(elapsed * 0.5 + 1) * 0.02;

      renderer.render(scene, camera);
    }

    animate();
  }

  function openGlassCard(id) {
    var item = atomsData.find(function (d) { return d.id === id; });
    if (!item) return;

    currentCardId = id;

    var overlay = document.getElementById('glass-overlay');
    var badge = document.getElementById('glass-badge');
    var title = document.getElementById('glass-title');
    var number = document.getElementById('glass-number');
    var passage = document.getElementById('glass-passage');

    var badgeClass = item.type === 'mixto' ? 'glass-badge-pill--mixto'
      : 'glass-badge-pill--' + item.type;
    badge.innerHTML = '<span class="glass-badge-pill ' + badgeClass + '">' + item.typeLabel + '</span>';

    title.textContent = item.title;
    number.textContent = 'Pasaje ' + String(item.id).padStart(2, '0') + ' de 20';
    passage.textContent = item.passage;

    var colorMap = {
      objeto: 'var(--amber)',
      persona: 'var(--rose)',
      acontecimiento: 'var(--cyan)',
      mixto: 'var(--teal)'
    };
    passage.style.borderLeftColor = colorMap[item.type] || 'var(--amber)';

    updateGlassNav();

    overlay.classList.add('is-open');
    overlay.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    document.getElementById('glass-close').focus();
  }

  function closeGlassCard() {
    var overlay = document.getElementById('glass-overlay');
    overlay.classList.remove('is-open');
    overlay.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    currentCardId = null;

    if (lastFocusedAtom) {
      lastFocusedAtom.focus();
      lastFocusedAtom = null;
    }
  }

  function updateGlassNav() {
    var prevBtn = document.getElementById('glass-prev');
    var nextBtn = document.getElementById('glass-next');
    prevBtn.disabled = currentCardId <= 1;
    nextBtn.disabled = currentCardId >= 20;
  }

  function navigateGlassCard(direction) {
    var nextId = currentCardId + direction;
    if (nextId >= 1 && nextId <= 20) {
      openGlassCard(nextId);
    }
  }

  function initGlassOverlay() {
    var closeBtn = document.getElementById('glass-close');
    var backdrop = document.getElementById('glass-backdrop');
    var prevBtn = document.getElementById('glass-prev');
    var nextBtn = document.getElementById('glass-next');

    if (closeBtn) closeBtn.addEventListener('click', closeGlassCard);
    if (backdrop) backdrop.addEventListener('click', closeGlassCard);
    if (prevBtn) prevBtn.addEventListener('click', function () { navigateGlassCard(-1); });
    if (nextBtn) nextBtn.addEventListener('click', function () { navigateGlassCard(1); });

    document.addEventListener('keydown', function (e) {
      if (currentCardId === null) return;
      if (e.key === 'Escape') closeGlassCard();
      if (e.key === 'ArrowLeft') navigateGlassCard(-1);
      if (e.key === 'ArrowRight') navigateGlassCard(1);
    });
  }

  initAtoms3D();
  initGlassOverlay();
  // Expose for external access
  window.openGlassCard = openGlassCard;

  // ========== PARALLAX GLOWS ==========
  window.addEventListener('scroll', () => {
    document.querySelectorAll('.section-glow').forEach(g => {
      const rect = g.parentElement.getBoundingClientRect();
      const p = -rect.top / window.innerHeight;
      g.style.transform = `translate(${p * 20}px, ${p * -30}px)`;
    });
  }, { passive: true });
});
