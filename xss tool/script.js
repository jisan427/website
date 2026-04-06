let data = [];

async function loadData() {
  let res = await fetch('payloads.json');
  data = await res.json();
  showData(data);
}

function showData(items) {
  let html = items.map(i => `
    <div class="card">
      <h3>${i.name}</h3>
      <p>${i.payload}</p>
      <small>${i.category}</small>
    </div>
  `).join('');

  document.getElementById('results').innerHTML = html;
}

function filterData() {
  let search = document.getElementById('search').value.toLowerCase();
  let cat = document.getElementById('category').value;

  let filtered = data.filter(i => {
    return (
      i.payload.toLowerCase().includes(search) &&
      (cat === "" || i.category === cat)
    );
  });

  showData(filtered);
}

document.getElementById('search').addEventListener('input', filterData);
document.getElementById('category').addEventListener('change', filterData);

loadData();