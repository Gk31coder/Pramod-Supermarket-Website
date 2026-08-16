const products = [
  {id:1,name:"Fresh Tomatoes",category:"Fresh Produce",price:143,img:"assets/product-tomato.jpg",unit:"1 kg"},
  {id:2,name:"Potatoes",category:"Fresh Produce",price:37,img:"assets/product-potato.jpg",unit:"1 kg"},
  {id:3,name:"Onions",category:"Fresh Produce",price:30,img:"assets/product-onion.jpg",unit:"1 kg"},
  {id:4,name:"Fresh Okra",category:"Fresh Produce",price:55,img:"assets/product-okra.jpg",unit:"500 g"},
  {id:5,name:"Bottle Gourd",category:"Fresh Produce",price:45,img:"assets/product-bottle-gourd.jpg",unit:"1 pc"},
  {id:6,name:"Green Capsicum",category:"Fresh Produce",price:70,img:"assets/product-capsicum.jpg",unit:"500 g"},
  {id:7,name:"Rice & Flour Pack",category:"Staples",price:95,img:"assets/cat-staples.jpg",unit:"demo pack"},
  {id:8,name:"Everyday Snack Mix",category:"Snacks",price:60,img:"assets/cat-snacks.jpg",unit:"demo pack"},
  {id:9,name:"Chilled Dairy Treat",category:"Dairy",price:120,img:"assets/cat-dairy.jpg",unit:"demo pack"},
  {id:10,name:"Instant Poha",category:"Instant",price:75,img:"assets/cat-instant.jpg",unit:"demo pack"},
  {id:11,name:"Soft Drinks",category:"Beverages",price:90,img:"assets/cat-beverages.jpg",unit:"assorted pack"},
  {id:12,name:"Daily Grocery Basket",category:"Staples",price:499,img:"assets/aisle-groceries.jpg",unit:"demo basket"}
];

let cart = JSON.parse(localStorage.getItem("pramodCart") || "[]");
let currentFilter = "All";

const productGrid = document.getElementById("productGrid");
const cartCount = document.getElementById("cartCount");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");

function money(n){return `₹${n.toLocaleString("en-IN")}`}

function renderProducts(){
  const q=(document.getElementById("searchInput")?.value||"").toLowerCase().trim();
  const list=products.filter(p=>
    (currentFilter==="All"||p.category===currentFilter) &&
    (!q || `${p.name} ${p.category}`.toLowerCase().includes(q))
  );
  productGrid.innerHTML=list.length?list.map(p=>`
    <article class="product-card">
      <div class="product-img"><img src="${p.img}" alt="${p.name}"><span class="badge">DEMO PICK</span></div>
      <div class="product-body">
        <span class="product-cat">${p.category}</span>
        <h3>${p.name}</h3>
        <small>${p.unit}</small>
        <div class="product-meta"><span class="price">${money(p.price)}</span><button class="add-btn" data-add="${p.id}">Add to cart</button></div>
      </div>
    </article>`).join(""):`<div style="grid-column:1/-1;padding:30px;text-align:center;color:#66716b">No products matched your search.</div>`;
}
function saveCart(){localStorage.setItem("pramodCart",JSON.stringify(cart))}
function renderCart(){
  cartCount.textContent=cart.reduce((s,i)=>s+i.qty,0);
  if(!cart.length){cartItems.innerHTML='<div style="padding:35px 5px;text-align:center;color:#66716b">Your cart is empty.<br>Pick something from the catalog.</div>';cartTotal.textContent="₹0";return}
  cartItems.innerHTML=cart.map(i=>`
    <div class="cart-item">
      <img src="${i.img}" alt="">
      <div><h4>${i.name}</h4><small>${money(i.price)} · ${i.unit}</small>
      <div class="qty"><button data-dec="${i.id}">−</button><span>${i.qty}</span><button data-inc="${i.id}">+</button></div></div>
      <strong>${money(i.price*i.qty)}</strong>
    </div>`).join("");
  cartTotal.textContent=money(cart.reduce((s,i)=>s+i.price*i.qty,0));
}
function addToCart(id){
  const p=products.find(x=>x.id===id); const existing=cart.find(x=>x.id===id);
  existing?existing.qty++:cart.push({...p,qty:1}); saveCart();renderCart();openCart();
}
function changeQty(id,delta){
  const i=cart.find(x=>x.id===id); if(!i)return;
  i.qty+=delta;if(i.qty<=0)cart=cart.filter(x=>x.id!==id);saveCart();renderCart();
}
function openCart(){document.getElementById("cartDrawer").classList.add("open");document.getElementById("overlay").classList.add("show")}
function closeCart(){document.getElementById("cartDrawer").classList.remove("open");document.getElementById("overlay").classList.remove("show")}

document.addEventListener("click",e=>{
  if(e.target.matches("[data-add]"))addToCart(Number(e.target.dataset.add));
  if(e.target.matches("[data-inc]"))changeQty(Number(e.target.dataset.inc),1);
  if(e.target.matches("[data-dec]"))changeQty(Number(e.target.dataset.dec),-1);
  if(e.target.matches(".filter")){document.querySelectorAll(".filter").forEach(b=>b.classList.remove("active"));e.target.classList.add("active");currentFilter=e.target.dataset.filter;renderProducts()}
  if(e.target.matches(".category-card")){currentFilter=e.target.dataset.category;document.querySelectorAll(".filter").forEach(b=>b.classList.toggle("active",b.dataset.filter===currentFilter));document.getElementById("products").scrollIntoView({behavior:"smooth"});renderProducts()}
});
document.getElementById("cartBtn").onclick=openCart;
document.getElementById("closeCart").onclick=closeCart;
document.getElementById("overlay").onclick=closeCart;
document.getElementById("searchBtn").onclick=()=>{const w=document.getElementById("searchWrap");w.classList.toggle("show");if(w.classList.contains("show"))document.getElementById("searchInput").focus()};
document.getElementById("searchInput").addEventListener("input",renderProducts);
document.querySelector(".mobile-toggle").onclick=()=>document.querySelector(".nav-links").classList.toggle("open");
document.querySelectorAll(".nav-links a").forEach(a=>a.onclick=()=>document.querySelector(".nav-links").classList.remove("open"));

const modal=document.getElementById("orderModal");
document.getElementById("checkoutBtn").onclick=()=>{if(!cart.length){alert("Your cart is empty.");return}modal.classList.add("show");document.getElementById("overlay").classList.add("show")};
document.getElementById("closeModal").onclick=()=>{modal.classList.remove("show");document.getElementById("overlay").classList.remove("show")};
document.getElementById("orderForm").onsubmit=e=>{e.preventDefault();document.getElementById("orderMessage").textContent="Demo order request submitted successfully. Thank you!";cart=[];saveCart();renderCart();e.target.reset()};
document.getElementById("contactForm").onsubmit=e=>{e.preventDefault();document.getElementById("contactMessage").textContent="Thanks! Your demo enquiry has been recorded on this page.";e.target.reset()};

renderProducts();renderCart();
