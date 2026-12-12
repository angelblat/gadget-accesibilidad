(function () {
  function iniciarGadget() {
    if (document.getElementById('ga-contenedor')) return;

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
        <div id="ga-cuerpo-opciones" class="ga-cuerpo"></div>
      </div>
    `;

    document.body.appendChild(contenedor);

    const btnAbrir = document.getElementById('btn-accesibilidad');
    const panel = document.getElementById('panel-accesibilidad');
    const btnCerrar = document.getElementById('btn-cerrar-accesibilidad');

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
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', iniciarGadget);
  } else {
    iniciarGadget();
  }
})();
