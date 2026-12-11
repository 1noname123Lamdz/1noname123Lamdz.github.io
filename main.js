const list = document.getElementById('list');
const search = document.getElementById('search');

function handleSearchable(str) {
  return str
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D")
    .toLowerCase()
    .trim();
}

function render(filter = '') {
    const q = handleSearchable(filter);
    list.innerHTML = TERMS
        .filter(t => handleSearchable(t.term).includes(q))
        .map(t => `<dt>${t.term}</dt><dd>${t.vdef}</dd><dd>${t.edef}</dd>`)
        .join('') || '<p>Không tìm thấy kết quả.</p>';
}

search.addEventListener('input', e => render(e.target.value));
render();
