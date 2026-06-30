/**
 * Mi Álbum de Informática — Lógica del juego
 */

(function () {
  'use strict';

  const STORAGE_KEY = 'albumInformatica_progreso';
  const TEMA_KEY = 'albumInformatica_tema';
  const SONIDO_KEY = 'albumInformatica_sonido';

  // ── Estado ──
  let progreso = cargarProgreso();
  let categoriaActiva = 'todas';
  let figuritaActual = null;
  let sonidoActivo = localStorage.getItem(SONIDO_KEY) !== 'false';

  const sonidos = {
    correcto: new Audio('sonidos/correcto.wav'),
    incorrecto: new Audio('sonidos/incorrecto.wav'),
    figurita: new Audio('sonidos/figurita.wav'),
    categoria: new Audio('sonidos/categoria.wav'),
    album: new Audio('sonidos/album.wav')
  };

  // ── Logros ──
  const logrosDef = [
    { id: 'primera', icono: '🌟', titulo: 'Primera figurita', desc: 'Conseguí tu primera figurita', check: () => progreso.desbloqueadas.length >= 1 },
    { id: 'cinco', icono: '⭐', titulo: 'Coleccionista', desc: 'Conseguí 5 figuritas', check: () => progreso.desbloqueadas.length >= 5 },
    { id: 'diez', icono: '✨', titulo: 'Super coleccionista', desc: 'Conseguí 10 figuritas', check: () => progreso.desbloqueadas.length >= 10 },
    { id: 'mitad', icono: '🎯', titulo: 'A mitad de camino', desc: 'Completaste el 50% del álbum', check: () => progreso.desbloqueadas.length >= 15 },
    { id: 'hardware', icono: '🔧', titulo: 'Experto en Hardware', desc: 'Completaste la categoría Hardware', check: () => categoriaCompleta('Hardware') },
    { id: 'perifericos', icono: '🖱️', titulo: 'Maestro de Periféricos', desc: 'Completaste Periféricos', check: () => categoriaCompleta('Perifericos') },
    { id: 'internet', icono: '🌐', titulo: 'Navegante web', desc: 'Completaste Internet', check: () => categoriaCompleta('Internet') },
    { id: 'almacenamiento', icono: '💾', titulo: 'Guardián de datos', desc: 'Completaste Almacenamiento', check: () => categoriaCompleta('Almacenamiento') },
    { id: 'software', icono: '💿', titulo: 'Programador junior', desc: 'Completaste Software', check: () => categoriaCompleta('Software') },
    { id: 'dispositivos', icono: '📱', titulo: 'Fan de la Scaloneta', desc: 'Completaste Dispositivos', check: () => categoriaCompleta('Dispositivos') },
    { id: 'legendaria', icono: '👑', titulo: 'Cazador legendario', desc: 'Conseguí una figurita legendaria', check: () => tieneRareza('Legendaria') },
    { id: 'album', icono: '🏆', titulo: 'Álbum completo', desc: 'Completaste las 30 figuritas', check: () => progreso.desbloqueadas.length >= figuritas.length }
  ];

  // ── Elementos DOM ──
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => document.querySelectorAll(sel);

  const pantallaInicio = $('#pantalla-inicio');
  const pantallaAlbum = $('#pantalla-album');
  const pantallaFinal = $('#pantalla-final');
  const albumGrilla = $('#album-grilla');
  const categoriasNav = $('#categorias-nav');
  const confetiCanvas = $('#confeti-canvas');

  // ── Inicialización ──
  function init() {
    aplicarTema();
    actualizarBotonSonido();
    vincularEventos();
    renderizarCategorias();

    if (progreso.desbloqueadas.length > 0) {
      mostrarPantalla('album');
      renderizarAlbum();
      actualizarProgreso();
    }
  }

  function vincularEventos() {
    $('#btn-comenzar').addEventListener('click', () => {
      mostrarPantalla('album');
      renderizarAlbum();
      actualizarProgreso();
    });

    $('#btn-sonido').addEventListener('click', toggleSonido);
    $('#btn-tema').addEventListener('click', toggleTema);
    $('#btn-logros').addEventListener('click', mostrarLogros);
    $('#btn-borrar').addEventListener('click', borrarProgreso);
    $('#btn-responder').addEventListener('click', verificarRespuesta);
    $('#btn-volver-jugar').addEventListener('click', reiniciarJuego);

    $('#respuesta-input').addEventListener('keydown', (e) => {
      if (e.key === 'Enter') verificarRespuesta();
    });

    $$('[data-cerrar]').forEach(btn => {
      btn.addEventListener('click', cerrarModales);
    });

    $$('.modal').forEach(modal => {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) cerrarModales();
      });
    });
  }

  // ── Persistencia ──
  function cargarProgreso() {
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      if (data) {
        const parsed = JSON.parse(data);
        return {
          desbloqueadas: parsed.desbloqueadas || [],
          logros: parsed.logros || [],
          categoriasCompletadas: parsed.categoriasCompletadas || []
        };
      }
    } catch (e) { /* usar default */ }
    return { desbloqueadas: [], logros: [], categoriasCompletadas: [] };
  }

  function guardarProgreso() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progreso));
  }

  function borrarProgreso() {
    if (confirm('¿Estás seguro de que querés borrar todo tu progreso? Esta acción no se puede deshacer.')) {
      progreso = { desbloqueadas: [], logros: [], categoriasCompletadas: [] };
      guardarProgreso();
      renderizarAlbum();
      actualizarProgreso();
      renderizarCategorias();
      mostrarPantalla('inicio');
    }
  }

  function reiniciarJuego() {
    if (confirm('¿Querés empezar de nuevo? Se borrará todo tu progreso.')) {
      progreso = { desbloqueadas: [], logros: [], categoriasCompletadas: [] };
      guardarProgreso();
      mostrarPantalla('inicio');
    }
  }

  // ── Pantallas ──
  function mostrarPantalla(nombre) {
    $$('.pantalla').forEach(p => p.classList.remove('activa'));
    if (nombre === 'inicio') pantallaInicio.classList.add('activa');
    if (nombre === 'album') pantallaAlbum.classList.add('activa');
    if (nombre === 'final') pantallaFinal.classList.add('activa');
  }

  // ── Categorías ──
  function renderizarCategorias() {
    categoriasNav.innerHTML = '';

    const btnTodas = crearBotonCategoria('todas', '📒 Todas');
    btnTodas.classList.add('activa');
    categoriasNav.appendChild(btnTodas);

    categorias.forEach(cat => {
      const nombre = nombresCategoria[cat] || cat;
      const btn = crearBotonCategoria(cat, nombre);
      if (categoriaCompleta(cat)) btn.classList.add('completa');
      categoriasNav.appendChild(btn);
    });
  }

  function crearBotonCategoria(id, nombre) {
    const btn = document.createElement('button');
    btn.className = 'btn-categoria';
    btn.textContent = nombre;
    btn.dataset.categoria = id;
    btn.addEventListener('click', () => {
      categoriaActiva = id;
      $$('.btn-categoria').forEach(b => b.classList.remove('activa'));
      btn.classList.add('activa');
      renderizarAlbum();
    });
    return btn;
  }

  function categoriaCompleta(cat) {
    const delCat = figuritas.filter(f => f.categoria === cat);
    return delCat.every(f => progreso.desbloqueadas.includes(f.id));
  }

  // ── Álbum ──
  function renderizarAlbum() {
    albumGrilla.innerHTML = '';
    const lista = categoriaActiva === 'todas'
      ? figuritas
      : figuritas.filter(f => f.categoria === categoriaActiva);

    lista.forEach(fig => {
      const desbloqueada = progreso.desbloqueadas.includes(fig.id);
      const card = document.createElement('div');
      card.className = `figurita-card ${desbloqueada ? 'desbloqueada' : 'bloqueada'}`;
      card.dataset.id = fig.id;

      const colorRareza = coloresRareza[fig.rareza] || '#999';

      card.innerHTML = `
        <span class="figurita-num">#${fig.id}</span>
        ${desbloqueada ? renderImagen(fig) : '<span class="figurita-candado">🔒</span>'}
        <span class="figurita-nombre ${desbloqueada ? '' : 'oculto'}">${desbloqueada ? fig.nombre : '???'}</span>
        <span class="figurita-rareza" style="background:${colorRareza}" title="${fig.rareza}"></span>
      `;

      card.addEventListener('click', () => {
        if (desbloqueada) {
          mostrarInfo(fig);
        } else {
          abrirPregunta(fig);
        }
      });

      albumGrilla.appendChild(card);
    });
  }

  function renderImagen(fig) {
    if (fig.imagen) {
      return `<img class="figurita-img" src="${fig.imagen}" alt="${fig.nombre}" loading="lazy">`;
    }
    return `<span class="figurita-emoji">${fig.emoji || '💻'}</span>`;
  }

  // ── Progreso ──
  function actualizarProgreso() {
    const total = figuritas.length;
    const obtenidas = progreso.desbloqueadas.length;
    const faltantes = total - obtenidas;
    const porcentaje = Math.round((obtenidas / total) * 100);

    $('#progreso-obtenidas').textContent = `${obtenidas} obtenidas`;
    $('#progreso-faltantes').textContent = `${faltantes} faltantes`;
    $('#progreso-porcentaje').textContent = `${porcentaje}%`;
    $('#progreso-relleno').style.width = `${porcentaje}%`;

    const estrellas = porcentaje >= 100 ? '★★★' : porcentaje >= 50 ? '★★☆' : porcentaje > 0 ? '★☆☆' : '☆☆☆';
    $('#progreso-estrellas').textContent = estrellas;
  }

  // ── Preguntas ──
  function abrirPregunta(fig) {
    figuritaActual = fig;
    $('#pregunta-num').textContent = fig.id;
    $('#pregunta-texto').textContent = fig.pregunta;
    $('#respuesta-input').value = '';
    $('#pregunta-feedback').textContent = '';
    $('#pregunta-feedback').className = 'feedback';
    $('#modal-pregunta').classList.add('activo');
    setTimeout(() => $('#respuesta-input').focus(), 300);
  }

  function normalizar(texto) {
    return texto
      .toLowerCase()
      .trim()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9\s]/g, '');
  }

  function verificarRespuesta() {
    if (!figuritaActual) return;

    const input = $('#respuesta-input').value;
    const respuestaUsuario = normalizar(input);
    const respuestaCorrecta = normalizar(figuritaActual.respuesta);
    const feedback = $('#pregunta-feedback');

    // Aceptar respuestas parciales para respuestas compuestas
    const correcto = respuestaUsuario === respuestaCorrecta ||
      (respuestaCorrecta.includes(' ') && respuestaCorrecta.split(' ').some(p => p.length > 2 && respuestaUsuario === p));

    if (correcto) {
      feedback.textContent = '🎉 ¡Correcto!';
      feedback.className = 'feedback correcto';
      reproducirSonido('correcto');
      lanzarConfeti();

      setTimeout(() => {
        desbloquearFigurita(figuritaActual);
        cerrarModales();
      }, 1200);
    } else {
      feedback.textContent = '😊 ¡Casi! Intentá de nuevo.';
      feedback.className = 'feedback incorrecto';
      reproducirSonido('incorrecto');
      $('#respuesta-input').select();
    }
  }

  function desbloquearFigurita(fig) {
    if (progreso.desbloqueadas.includes(fig.id)) return;

    progreso.desbloqueadas.push(fig.id);
    guardarProgreso();
    reproducirSonido('figurita');

    renderizarAlbum();
    actualizarProgreso();
    renderizarCategorias();

    // Animar la card nueva
    const card = albumGrilla.querySelector(`[data-id="${fig.id}"]`);
    if (card) card.classList.add('nueva');

    // Verificar categoría completada
    if (categoriaCompleta(fig.categoria) && !progreso.categoriasCompletadas.includes(fig.categoria)) {
      progreso.categoriasCompletadas.push(fig.categoria);
      guardarProgreso();
      reproducirSonido('categoria');
      setTimeout(() => {
        alert(`🎊 ¡Completaste la categoría ${nombresCategoria[fig.categoria] || fig.categoria}!`);
      }, 500);
    }

    verificarLogros();

    // Álbum completo
    if (progreso.desbloqueadas.length >= figuritas.length) {
      reproducirSonido('album');
      lanzarConfeti(200);
      setTimeout(() => mostrarPantallaFinal(), 1500);
    }
  }

  // ── Info de figurita ──
  function mostrarInfo(fig) {
    const imgContainer = $('#info-imagen');
    if (fig.imagen) {
      imgContainer.innerHTML = `<img src="${fig.imagen}" alt="${fig.nombre}">`;
    } else {
      imgContainer.innerHTML = `<span class="figurita-emoji grande">${fig.emoji || '💻'}</span>`;
    }

    $('#info-nombre').textContent = fig.nombre;

    const badge = $('#info-rareza');
    badge.textContent = fig.rareza;
    badge.style.background = coloresRareza[fig.rareza] || '#999';

    $('#info-descripcion').textContent = fig.descripcion;
    $('#info-dato span').textContent = fig.dato;

    $('#modal-info').classList.add('activo');
  }

  // ── Pantalla final ──
  function mostrarPantallaFinal() {
    const medallas = logrosDef.filter(l => progreso.logros.includes(l.id));
    $('#final-medallas').textContent = medallas.map(l => l.icono).join(' ') || '🏅⭐🌟';
    mostrarPantalla('final');
    lanzarConfeti(300);
  }

  // ── Logros ──
  function tieneRareza(rareza) {
    return figuritas
      .filter(f => f.rareza === rareza && progreso.desbloqueadas.includes(f.id))
      .length > 0;
  }

  function verificarLogros() {
    logrosDef.forEach(logro => {
      if (!progreso.logros.includes(logro.id) && logro.check()) {
        progreso.logros.push(logro.id);
        guardarProgreso();
        mostrarLogroNuevo(logro);
      }
    });
  }

  function mostrarLogroNuevo(logro) {
    $('#logro-nuevo-texto').textContent = `${logro.icono} ${logro.titulo}: ${logro.desc}`;
    $('#modal-logro-nuevo').classList.add('activo');
  }

  function mostrarLogros() {
    const lista = $('#logros-lista');
    lista.innerHTML = '';

    logrosDef.forEach(logro => {
      const desbloqueado = progreso.logros.includes(logro.id);
      const item = document.createElement('div');
      item.className = `logro-item ${desbloqueado ? 'desbloqueado' : 'bloqueado'}`;
      item.innerHTML = `
        <span class="logro-icono">${desbloqueado ? logro.icono : '🔒'}</span>
        <div class="logro-info">
          <h4>${logro.titulo}</h4>
          <p>${logro.desc}</p>
        </div>
      `;
      lista.appendChild(item);
    });

    $('#modal-logros').classList.add('activo');
  }

  // ── Modales ──
  function cerrarModales() {
    $$('.modal').forEach(m => m.classList.remove('activo'));
    figuritaActual = null;
  }

  // ── Tema ──
  function toggleTema() {
    const actual = document.documentElement.getAttribute('data-tema');
    const nuevo = actual === 'oscuro' ? 'claro' : 'oscuro';
    document.documentElement.setAttribute('data-tema', nuevo === 'oscuro' ? 'oscuro' : '');
    localStorage.setItem(TEMA_KEY, nuevo);
    $('#btn-tema').textContent = nuevo === 'oscuro' ? '☀️' : '🌙';
  }

  function aplicarTema() {
    const tema = localStorage.getItem(TEMA_KEY);
    if (tema === 'oscuro') {
      document.documentElement.setAttribute('data-tema', 'oscuro');
      $('#btn-tema').textContent = '☀️';
    }
  }

  // ── Sonidos ──
  function toggleSonido() {
    sonidoActivo = !sonidoActivo;
    localStorage.setItem(SONIDO_KEY, sonidoActivo);
    actualizarBotonSonido();
  }

  function actualizarBotonSonido() {
    $('#btn-sonido').textContent = sonidoActivo ? '🔊' : '🔇';
  }

  function reproducirSonido(nombre) {
    if (!sonidoActivo || !sonidos[nombre]) return;
    const audio = sonidos[nombre].cloneNode();
    audio.volume = 0.5;
    audio.play().catch(() => {});
  }

  // ── Confeti ──
  function lanzarConfeti(cantidad = 100) {
    const canvas = confetiCanvas;
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const colores = ['#6c5ce7', '#00cec9', '#fdcb6e', '#e17055', '#00b894', '#a29bfe', '#ff7675'];
    const particulas = [];

    for (let i = 0; i < cantidad; i++) {
      particulas.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height - canvas.height,
        w: Math.random() * 10 + 5,
        h: Math.random() * 6 + 3,
        color: colores[Math.floor(Math.random() * colores.length)],
        vx: (Math.random() - 0.5) * 4,
        vy: Math.random() * 3 + 2,
        rot: Math.random() * 360,
        vr: (Math.random() - 0.5) * 10
      });
    }

    let frame = 0;
    const maxFrames = 120;

    function animar() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let activas = 0;

      particulas.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.05;
        p.rot += p.vr;

        if (p.y < canvas.height + 20) activas++;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate((p.rot * Math.PI) / 180);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      });

      frame++;
      if (frame < maxFrames && activas > 0) {
        requestAnimationFrame(animar);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    }

    animar();
  }

  // ── Arrancar ──
  document.addEventListener('DOMContentLoaded', init);
})();
