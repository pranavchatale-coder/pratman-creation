// Set this to your deployed backend URL when you deploy the API.
const API_BASE = "http://localhost:4000";
const demoProducts = [
  {id:"demo-1",name:"Own Your Lane Tee",category:"men oversized tees",price:699,description:"Oversized streetwear tee."},
  {id:"demo-2",name:"Less Noise Tee",category:"women tees",price:649,description:"Relaxed everyday tee."},
  {id:"demo-3",name:"Make It Yours Tee",category:"men oversized tees",price:749,description:"Charcoal graphic tee."}
];
let products = demoProducts;
let cart = [];

document.getElementById("year").textContent = new Date().getFullYear();
document.getElementById("menuToggle").addEventListener("click",()=>document.getElementById("mainNav").classList.toggle("open"));
document.querySelectorAll("#mainNav a").forEach(a=>a.addEventListener("click",()=>document.getElementById("mainNav").classList.remove("open")));

function renderProducts(items){
  const grid=document.getElementById("productGrid");
  if(!items.length){grid.innerHTML='<p class="small-note">No matching products found.</p>';return;}
  grid.innerHTML=items.map((p,i)=>`<article class="product-card">
    <div class="product-art ${["art-one","art-two","art-three"][i%3]}"><span>PRATMAN / ${String(i+1).padStart(3,"0")}</span><strong>${escapeHtml(p.name).toUpperCase()}</strong></div>
    <div class="product-info"><div><h3>${escapeHtml(p.name)}</h3><p>${escapeHtml(p.category||"Streetwear")}</p></div><b>₹${Number(p.price).toLocaleString("en-IN")}</b></div>
    <button class="chip add-button" data-id="${escapeHtml(String(p.id))}">ADD TO BAG</button>
  </article>`).join("");
  grid.querySelectorAll(".add-button").forEach(btn=>btn.addEventListener("click",()=>addToCart(btn.dataset.id)));
}
function escapeHtml(value){return String(value).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function addToCart(id){
  const product=products.find(p=>String(p.id)===String(id));
  if(!product)return;
  cart.push(product);
  document.getElementById("cartCount").textContent=cart.length;
  document.getElementById("cartMessage").textContent=`${cart.length} item(s) in your bag: ${cart.map(p=>p.name).join(", ")}`;
}
document.querySelectorAll(".chip[data-filter]").forEach(btn=>btn.addEventListener("click",()=>{
  document.querySelectorAll(".chip[data-filter]").forEach(b=>b.classList.remove("active"));
  btn.classList.add("active");
  const filter=btn.dataset.filter;
  renderProducts(filter==="all"?products:products.filter(p=>(p.category||"").toLowerCase().includes(filter)||p.name.toLowerCase().includes(filter)));
}));
document.getElementById("searchForm").addEventListener("submit",e=>{
  e.preventDefault();
  const q=document.getElementById("searchInput").value.trim().toLowerCase();
  const matches=products.filter(p=>`${p.name} ${p.category||""} ${p.description||""}`.toLowerCase().includes(q));
  renderProducts(q?matches:products);
  document.getElementById("searchMessage").textContent=q?`${matches.length} result(s) for “${q}”.`:"Showing all products.";
  document.getElementById("shop").scrollIntoView({behavior:"smooth"});
});
document.getElementById("accountInfo").addEventListener("click",()=>alert("Secure customer accounts will be enabled in the backend stage."));

async function loadProducts(){
  try{
    const response=await fetch(`${API_BASE}/api/products`,{headers:{"Accept":"application/json"}});
    if(!response.ok)throw new Error("API unavailable");
    const data=await response.json();
    if(Array.isArray(data.products)&&data.products.length){products=data.products;renderProducts(products);document.getElementById("productStatus").textContent="Live products loaded from your store.";}
  }catch(_){renderProducts(products);}
}
renderProducts(products);
loadProducts();
