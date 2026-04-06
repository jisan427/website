const API = "http://localhost:3000/api";
let token = "";

// Login function
async function login(){
  let username = document.getElementById("user").value;
  let password = document.getElementById("pass").value;

  let res = await fetch(API+"/auth/login", {
    method:"POST",
    headers: {"Content-Type":"application/json"},
    body: JSON.stringify({username,password})
  });

  let data = await res.json();
  token = data.token;
  alert("Logged in");
  loadPayloads();
}

// Load payloads
let payloads = [];
async function loadPayloads(){
  let res = await fetch(API+"/payload");
  payloads = await res.json();
  display(payloads);
}

// Display payloads
function display(items){
  document.getElementById("results").innerHTML =
    items.map(p=>`
      <div class="card">
        <h3>${p.name}</h3>
        <p>${p.payload}</p>
        ⭐ ${p.rating} <button onclick="rate('${p._id}')">Like</button>
      </div>
    `).join('');
}

// Rate payload
async function rate(id){
  await fetch(API+"/payload/rate/"+id,{method:"POST"});
  loadPayloads();
}

// Search + Filter
document.getElementById('search').addEventListener('input', filterData);
document.getElementById('category').addEventListener('change', filterData);

function filterData(){
  let search = document.getElementById('search').value.toLowerCase();
  let cat = document.getElementById('category').value;

  let filtered = payloads.filter(p=>
    p.payload.toLowerCase().includes(search) &&
    (cat==="" || p.category===cat)
  );
  display(filtered);
}