export function renderSidebar(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  container.innerHTML = `
    <aside class="sidebar">
      <a class="sidebar-brand" href="index.html">
        <span class="sidebar-title">Machine Learning</span>
      </a>
      <div class="sidebar-section">
        <a class="sidebar-link" href="/pages/clasificador-imagenes.html">Clasificador</a>
        <a class="sidebar-link" href="/pages/filtro-dinamico.html">Filtro</a>
        <a class="sidebar-link" href="/pages/identificador-rostro-partes.html">Identificador</a>
        <a class="sidebar-link" href="/pages/tomar-foto.html">Tomar foto</a>
      </div>
    </aside>
  `;
}