export function renderSidebar(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  container.innerHTML = `
    <aside class="vh-100 sticky-top bg-white border-end p-3" style="width: 260px;">
      <a href="/index.html" class="d-block fw-semibold text-decoration-none text-body fs-5 mb-3 px-2">
        Machine Learning
      </a>
      <nav class="nav nav-pills flex-column gap-1">
        <a class="nav-link text-secondary" id="clasificador" href="/pages/clasificador-imagenes.html">Clasificador</a>
        <a class="nav-link text-secondary" id="filtro" href="/pages/filtro-dinamico.html">Filtro</a>
        <a class="nav-link text-secondary" id="identificador" href="/pages/identificador-rostro-partes.html">Identificador</a>
        <a class="nav-link text-secondary" id="foto" href="/pages/tomar-foto.html">Tomar foto</a>
      </nav>
    </aside>
  `;
}

export function setActiveSidebar(id) {
  const link = document.getElementById(id);
  if (!link) return;
  link.classList.add("active");
  link.classList.remove("text-secondary");
}