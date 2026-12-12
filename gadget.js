(function () {
  const CLAVE_STORAGE = 'gadget_accesibilidad_prefs';

  const estadoPorDefecto = {
    texto: '0',
    fuente: 'default',
    color: 'normal',
    enlaces: false,
    foco: false,
    interlineado: false,
    animaciones: false
  };

  let estado = { ...estadoPorDefecto };

  function cargarPreferencias() {
    try {
      const guardado = localStorage.getItem(CLAVE_STORAGE);
      if (guardado) {
        estado = { ...estadoPorDefecto, ...JSON.parse(guardado) };
      }
    } catch (e) {
      // Fallback silencioso si localStorage está bloqueado
    }
  }

  function guardarPreferencias() {
    try {
      localStorage.setItem(CLAVE_STORAGE, JSON.stringify(estado));
    } catch (e) {
      // Fallback silencioso si localStorage está bloqueado
    }
  }

  function aplicarEstado() {
    const html = document.documentElement;
    html.setAttribute('data-ga-texto', estado.texto);
    html.setAttribute('data-ga-fuente', estado.fuente);
    html.setAttribute('data-ga-color', estado.color);
    html.setAttribute('data-ga-enlaces', String(estado.enlaces));
    html.setAttribute('data-ga-foco', String(estado.foco));
    html.setAttribute('data-ga-interlineado', String(estado.interlineado));
    html.setAttribute('data-ga-animaciones', String(estado.animaciones));

    const botones = document.querySelectorAll('.ga-opcion[data-grupo]');
    botones.forEach((btn) => {
      const grupo = btn.getAttribute('data-grupo');
      const valor = btn.getAttribute('data-valor');
      const activo =
        typeof estado[grupo] === 'boolean'
          ? String(estado[grupo]) === valor
          : estado[grupo] === valor;
      btn.setAttribute('aria-pressed', activo ? 'true' : 'false');
    });

    const btnAbrir = document.getElementById('btn-accesibilidad');
    if (btnAbrir) {
      const hayCambios =
        estado.texto !== '0' ||
        estado.fuente !== 'default' ||
        estado.color !== 'normal' ||
        estado.enlaces ||
        estado.foco ||
        estado.interlineado ||
        estado.animaciones;
      btnAbrir.classList.toggle('tiene-ajustes', hayCambios);
    }
  }

  function iniciarGadget() {
    if (document.getElementById('ga-contenedor')) return;

    cargarPreferencias();

    const contenedor = document.createElement('div');
    contenedor.id = 'ga-contenedor';
    contenedor.className = 'ga-contenedor';

    contenedor.innerHTML = `
      <button
        type="button"
        id="btn-accesibilidad"
        class="ga-boton-flotante"
        aria-label="Abrir opciones de accesibilidad"
        aria-expanded="false"
        aria-controls="panel-accesibilidad">
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
          <circle cx="12" cy="4.5" r="2"></circle>
          <path d="M4 8.5h16M12 8.5v5.5m0 0l-3.5 6.5m3.5-6.5l3.5 6.5"></path>
        </svg>
        <span class="ga-indicador-activo" aria-hidden="true"></span>
      </button>

      <div
        id="panel-accesibilidad"
        class="ga-panel"
        role="dialog"
        aria-modal="false"
        aria-labelledby="titulo-accesibilidad"
        hidden>
        <div class="ga-cabecera">
          <h2 id="titulo-accesibilidad" class="ga-titulo">Ajustes de accesibilidad</h2>
          <button type="button" id="btn-cerrar-accesibilidad" class="ga-cerrar" aria-label="Cerrar panel de accesibilidad">✕</button>
        </div>

        <div class="ga-grupo">
          <span class="ga-grupo-titulo">Tamaño del texto</span>
          <div class="ga-grid-opciones ga-grid-4">
            <button type="button" class="ga-opcion" data-grupo="texto" data-valor="0" aria-pressed="true">Normal</button>
            <button type="button" class="ga-opcion" data-grupo="texto" data-valor="1" aria-pressed="false">A+</button>
            <button type="button" class="ga-opcion" data-grupo="texto" data-valor="2" aria-pressed="false">A++</button>
            <button type="button" class="ga-opcion" data-grupo="texto" data-valor="3" aria-pressed="false">A+++</button>
          </div>
        </div>

        <div class="ga-grupo">
          <span class="ga-grupo-titulo">Tipografía de lectura fácil</span>
          <div class="ga-grid-opciones">
            <button type="button" class="ga-opcion" data-grupo="fuente" data-valor="default" aria-pressed="true">Predeterminada</button>
            <button type="button" class="ga-opcion" data-grupo="fuente" data-valor="atkinson" aria-pressed="false">Atkinson</button>
            <button type="button" class="ga-opcion" data-grupo="fuente" data-valor="lexend" aria-pressed="false">Lexend</button>
          </div>
        </div>

        <div class="ga-grupo">
          <span class="ga-grupo-titulo">Color y contraste</span>
          <div class="ga-grid-opciones">
            <button type="button" class="ga-opcion" data-grupo="color" data-valor="normal" aria-pressed="true">Normal</button>
            <button type="button" class="ga-opcion" data-grupo="color" data-valor="contraste" aria-pressed="false">Alto contraste</button>
            <button type="button" class="ga-opcion" data-grupo="color" data-valor="oscuro" aria-pressed="false">Modo oscuro</button>
            <button type="button" class="ga-opcion" data-grupo="color" data-valor="grises" aria-pressed="false">Escala grises</button>
          </div>
        </div>

        <div class="ga-grupo">
          <span class="ga-grupo-titulo">Ayudas de navegación</span>
          <div class="ga-grid-opciones">
            <button type="button" class="ga-opcion" data-grupo="enlaces" data-valor="true" aria-pressed="false">Resaltar enlaces</button>
            <button type="button" class="ga-opcion" data-grupo="foco" data-valor="true" aria-pressed="false">Foco reforzado</button>
            <button type="button" class="ga-opcion" data-grupo="interlineado" data-valor="true" aria-pressed="false">Mayor interlineado</button>
            <button type="button" class="ga-opcion" data-grupo="animaciones" data-valor="true" aria-pressed="false">Sin animaciones</button>
          </div>
        </div>

        <button type="button" id="btn-restablecer-accesibilidad" class="ga-restablecer">Restablecer todo</button>
      </div>
    `;

    document.body.appendChild(contenedor);

    const btnAbrir = document.getElementById('btn-accesibilidad');
    const panel = document.getElementById('panel-accesibilidad');
    const btnCerrar = document.getElementById('btn-cerrar-accesibilidad');
    const btnRestablecer = document.getElementById('btn-restablecer-accesibilidad');

    function abrirPanel() {
      panel.hidden = false;
      btnAbrir.setAttribute('aria-expanded', 'true');
      btnCerrar.focus();
    }

    function cerrarPanel() {
      panel.hidden = true;
      btnAbrir.setAttribute('aria-expanded', 'false');
      btnAbrir.focus();
    }

    btnAbrir.addEventListener('click', () => {
      const abierto = btnAbrir.getAttribute('aria-expanded') === 'true';
      if (abierto) cerrarPanel();
      else abrirPanel();
    });

    btnCerrar.addEventListener('click', cerrarPanel);

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !panel.hidden) {
        cerrarPanel();
      }
    });

    contenedor.querySelectorAll('.ga-opcion[data-grupo]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const grupo = btn.getAttribute('data-grupo');
        const valor = btn.getAttribute('data-valor');

        if (typeof estado[grupo] === 'boolean') {
          estado[grupo] = !estado[grupo];
        } else {
          estado[grupo] = valor;
        }

        aplicarEstado();
        guardarPreferencias();
      });
    });

    btnRestablecer.addEventListener('click', () => {
      estado = { ...estadoPorDefecto };
      aplicarEstado();
      guardarPreferencias();
    });

    aplicarEstado();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', iniciarGadget);
  } else {
    iniciarGadget();
  }
})();
