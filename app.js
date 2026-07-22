/* ---------------- DATA ---------------- */
const PRODUCTS = [
  { id:1, name:"Premium Cotton T-Shirt", price:34, oldPrice:null, rating:5, img:"https://images.unsplash.com/photo-1562157873-818bc0726f68?q=80&w=627&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", badge:null },
  { id:2, name:"Oversized Hoodie", price:68, oldPrice:88, rating:4, img:"https://plus.unsplash.com/premium_photo-1673356302125-c77491af8735?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", badge:"Sale" },
  { id:3, name:"Denim Jacket", price:94, oldPrice:null, rating:5, img:"https://images.unsplash.com/photo-1611312449408-fcece27cdbb7?q=80&w=669&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", badge:null },
  { id:4, name:"Slim Fit Jeans", price:58, oldPrice:null, rating:4, img:"https://plus.unsplash.com/premium_photo-1674828601362-afb73c907ebe?q=80&w=753&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", badge:null },
  { id:5, name:"Formal Blazer", price:142, oldPrice:170, rating:5, img:"https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", badge:"Sale" },
  { id:6, name:"Casual Shirt", price:46, oldPrice:null, rating:4, img:"https://images.unsplash.com/photo-1740711152088-88a009e877bb?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", badge:null },
  { id:7, name:"Summer Dress", price:72, oldPrice:null, rating:5, img:"https://plus.unsplash.com/premium_photo-1673481601147-ee95199d3896?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", badge:"New" },
  { id:8, name:"Fashion Sneakers", price:110, oldPrice:null, rating:4, img:"https://images.unsplash.com/photo-1618677831708-0e7fda3148b4?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", badge:null },
];

const ARRIVALS = [
  { id:101, name:"Wool Overcoat", price:198, rating:5, img:"https://images.unsplash.com/photo-1669575903350-9a349b411810?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", badge:"Limited" },
  { id:102, name:"Silk Scarf Set", price:44, rating:4, img:"https://images.unsplash.com/photo-1551028442-ee84b4d3a50a?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", badge:"New" },
  { id:103, name:"Pleated Midi Skirt", price:62, rating:5, img:"https://images.unsplash.com/photo-1533659828870-95ee305cee3e?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", badge:"New" },
  { id:104, name:"Leather Chelsea Boots", price:156, oldPrice:190, rating:4, img:"https://images.unsplash.com/photo-1777987601423-f350ac29b3e9?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", badge:"Sale" },
  { id:105, name:"Ribbed Knit Sweater", price:76, rating:5, img:"https://images.unsplash.com/photo-1633008004535-b255bab275cc?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", badge:"New" },
  { id:106, name:"Utility Cargo Pants", price:82, rating:4, img:"https://images.unsplash.com/photo-1638412326564-47ec4b061636?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", badge:"Limited" },
];

const REVIEWS = [
  { name:"Maya Chen", rating:5, img:"https://picsum.photos/seed/outfithub-r1/100/100", text:"The fit and fabric quality completely changed how I think about basics. Everything drapes exactly like the photos." },
  { name:"Daniel Osei", rating:5, img:"https://picsum.photos/seed/outfithub-r2/100/100", text:"Fast shipping, beautiful packaging, and the blazer fits like it was tailored. Already ordered a second color." },
  { name:"Priya Nair", rating:4, img:"https://picsum.photos/seed/outfithub-r3/100/100", text:"Genuinely premium feel for the price point. Sizing runs true — I'd recommend ordering your usual size." },
];

let CART = [];       // {id, qty}
let WISHLIST = new Set();

/* ---------------- RENDER HELPERS ---------------- */
function stars(n){
  return "★".repeat(n) + "☆".repeat(5-n);
}

function productCard(p){
  const priceHtml = p.oldPrice
    ? `<span class="old">$${p.oldPrice}</span>$${p.price}`
    : `$${p.price}`;
  const badgeHtml = p.badge ? `<span class="badge ${p.badge==='Sale'?'sale':''}">${p.badge}</span>` : "";
  return `
    <div class="product-card">
      <div class="product-media">
        ${badgeHtml}
        <button class="wishlist-btn" onclick="toggleWishlist(${p.id}, this)">♥</button>
        <img src="${p.img}" alt="${p.name}">
        <button class="quickview-btn" onclick="alert('Quick view — demo only')">Quick View</button>
      </div>
      <div class="product-info">
        <h3>${p.name}</h3>
        <div class="stars">${stars(p.rating)}</div>
        <div class="price-row">
          <span class="price">${priceHtml}</span>
          <button class="add-cart-btn" onclick="addToCart(${p.id})" aria-label="Add to cart">+</button>
        </div>
      </div>
    </div>`;
}

function renderGrids(){
  document.getElementById('bestsellerGrid').innerHTML = PRODUCTS.map(productCard).join("");
  document.getElementById('arrivalsCarousel').innerHTML = ARRIVALS.map(productCard).join("");
  document.getElementById('reviewGrid').innerHTML = REVIEWS.map(r => `
    <div class="review-card">
      <div class="review-top">
        <img src="${r.img}" alt="${r.name}">
        <div>
          <div class="review-name">${r.name}</div>
          <div class="stars">${stars(r.rating)}</div>
        </div>
      </div>
      <p>"${r.text}"</p>
    </div>`).join("");
}

function findProduct(id){
  return PRODUCTS.find(p=>p.id===id) || ARRIVALS.find(p=>p.id===id);
}

/* ---------------- WISHLIST ---------------- */
function toggleWishlist(id, btn){
  if(WISHLIST.has(id)){ WISHLIST.delete(id); btn.classList.remove('active'); }
  else { WISHLIST.add(id); btn.classList.add('active'); }
}

/* ---------------- CART ---------------- */
function addToCart(id){
  const item = CART.find(c=>c.id===id);
  if(item){ item.qty++; }
  else{ CART.push({id, qty:1}); }
  renderCart();
  openCart();
}

function changeQty(id, delta){
  const item = CART.find(c=>c.id===id);
  if(!item) return;
  item.qty += delta;
  if(item.qty <= 0){ CART = CART.filter(c=>c.id!==id); }
  renderCart();
}

function removeFromCart(id){
  CART = CART.filter(c=>c.id!==id);
  renderCart();
}

function cartTotal(){
  return CART.reduce((sum, c) => {
    const p = findProduct(c.id);
    return sum + (p ? p.price * c.qty : 0);
  }, 0);
}

function renderCart(){
  const countEl = document.getElementById('cartCount');
  countEl.textContent = CART.reduce((n,c)=>n+c.qty, 0);

  const itemsEl = document.getElementById('cartItems');
  if(CART.length === 0){
    itemsEl.innerHTML = `<div class="empty-cart">Your bag is empty.<br>Add something you'll love.</div>`;
  } else {
    itemsEl.innerHTML = CART.map(c => {
      const p = findProduct(c.id);
      if(!p) return "";
      return `
        <div class="cart-item">
          <img src="${p.img}" alt="${p.name}">
          <div class="cart-item-info">
            <h4>${p.name}</h4>
            <div class="cprice">$${p.price} × ${c.qty}</div>
            <div class="qty-control">
              <button onclick="changeQty(${p.id}, -1)">−</button>
              <span>${c.qty}</span>
              <button onclick="changeQty(${p.id}, 1)">+</button>
              <a href="#" class="remove-link" onclick="removeFromCart(${p.id}); return false;">Remove</a>
            </div>
          </div>
        </div>`;
    }).join("");
  }

  document.getElementById('subtotalAmt').textContent = `$${cartTotal().toFixed(2)}`;
  renderCheckoutSummary();
}

function renderCheckoutSummary(){
  const linesEl = document.getElementById('checkoutLines');
  if(!linesEl) return;
  linesEl.innerHTML = CART.map(c=>{
    const p = findProduct(c.id);
    if(!p) return "";
    return `<div class="order-line"><span>${p.name} × ${c.qty}</span><span>$${(p.price*c.qty).toFixed(2)}</span></div>`;
  }).join("") || `<div class="order-line"><span>No items yet</span><span>—</span></div>`;
  document.getElementById('checkoutTotal').textContent = `$${cartTotal().toFixed(2)}`;
}

/* ---------------- CAROUSEL ---------------- */
function scrollCarousel(dir){
  const el = document.getElementById('arrivalsCarousel');
  el.scrollBy({ left: dir * 300, behavior:'smooth' });
}

/* ---------------- OVERLAY / MODAL CONTROL ---------------- */
function closeAll(){
  document.getElementById('overlay').classList.remove('show');
  document.getElementById('cartDrawer').classList.remove('open');
  document.getElementById('loginModal').classList.remove('show');
  document.getElementById('checkoutModal').classList.remove('show');
}

function openCart(){
  closeAll();
  document.getElementById('overlay').classList.add('show');
  document.getElementById('cartDrawer').classList.add('open');
}

function openLogin(tab){
  closeAll();
  document.getElementById('overlay').classList.add('show');
  document.getElementById('loginModal').classList.add('show');
  switchLoginTab(tab || 'login');
}

function openCheckout(){
  closeAll();
  document.getElementById('overlay').classList.add('show');
  document.getElementById('checkoutModal').classList.add('show');
  document.getElementById('checkoutFormWrap').style.display = 'grid';
  document.getElementById('successMsg').classList.remove('show');
  renderCheckoutSummary();
}

/* ---------------- LOGIN ---------------- */
function switchLoginTab(tab){
  const isLogin = tab === 'login';
  document.getElementById('loginTabBtn').classList.toggle('active', isLogin);
  document.getElementById('signupTabBtn').classList.toggle('active', !isLogin);
  document.getElementById('loginPane').style.display = isLogin ? 'block' : 'none';
  document.getElementById('signupPane').style.display = isLogin ? 'none' : 'block';
}

function submitLogin(e){
  e.preventDefault();
  const el = document.getElementById('loginStatus');
  el.textContent = "This is a static assignment demo — no account system is connected yet.";
  el.classList.add('show');
  return false;
}

function submitSignup(e){
  e.preventDefault();
  const el = document.getElementById('signupStatus');
  el.textContent = "This is a static assignment demo — no account system is connected yet.";
  el.classList.add('show');
  return false;
}

function socialLogin(provider){
  alert(`${provider} sign-in — demo only, no real authentication is connected.`);
}

/* ---------------- CHECKOUT ---------------- */
function placeOrder(e){
  e.preventDefault();
  document.getElementById('checkoutFormWrap').style.display = 'none';
  document.getElementById('successMsg').classList.add('show');
  CART = [];
  renderCart();
  return false;
}

/* ---------------- NEWSLETTER ---------------- */
function subscribeNewsletter(e){
  e.preventDefault();
  document.getElementById('newsletterMsg').classList.add('show');
  e.target.reset();
  return false;
}

/* ---------------- NAVBAR SCROLL ---------------- */
window.addEventListener('scroll', () => {
  document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 40);
});

/* ---------------- INIT ---------------- */
renderGrids();
renderCart();