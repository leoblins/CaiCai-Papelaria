async function loadSection(selector, url) {
  const host = document.querySelector(selector);
  if (!host) return;
  try {
    const res = await fetch(url);
    const html = await res.text();
    host.innerHTML = html;
  } catch (e) {
    host.innerHTML = `<div style="padding:16px;color:#b91c1c">Erro ao carregar ${url}</div>`;
  }
}
