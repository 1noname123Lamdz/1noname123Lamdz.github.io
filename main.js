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
        .filter(t => handleSearchable(t.sterm).includes(q))
        .map(t => `<a href="term.html?subpage=${t.subpage}"><dt>${t.sterm}</dt><dd>${t.vdef}</dd><dd>${t.edef}</dd></a>`)
        .join('') || '<p>Không tìm thấy kết quả.</p>';
}

// async function triggerWebhook(payload) {
//   const webhookUrl = "WEBHOOK_URL";
//   try {
//     const response = await fetch(webhookUrl, {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json",
//       },
//       body: JSON.stringify({ content : payload }),
//     });

//     if (!response.ok) {
//       throw new Error(`HTTP error. Status: ${response.status}`);
//     }

//     return await response.text();
//   } catch (error) {
//     console.error("Webhook failed:", error);
//     throw error;
//   }
// }

search.addEventListener('input', e => render(e.target.value));
// const now = new Date();
// const payload = navigator.userAgent.concat(" | ", now.toLocaleString());
// console.log(payload)
// triggerWebhook(payload)
render();
