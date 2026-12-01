export function setActiveSidebar(id) {
  const link = document.getElementById(id);
  if (!link) return;
  link.classList.add("active");
  link.classList.remove("text-secondary");
}