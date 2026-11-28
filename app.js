const CONFIG = window.CI_GROCERY_CONFIG || {};
const PRODUCTS = [
  {id:1,name:"Potato",category:"Vegetables",price:30,unit:"kg",emoji:"🥔",desc:"Fresh everyday potatoes"},
  {id:2,name:"Onion",category:"Vegetables",price:40,unit:"kg",emoji:"🧅",desc:"Quality onions"},
  {id:3,name:"Tomato",category:"Vegetables",price:35,unit:"kg",emoji:"🍅",desc:"Fresh ripe tomatoes"},
  {id:4,name:"Green Chilli",category:"Vegetables",price:20,unit:"250 g",emoji:"🌶️",desc:"Fresh green chillies"},
  {id:5,name:"Apple",category:"Fruits",price:140,unit:"kg",emoji:"🍎",desc:"Crisp seasonal apples"},
  {id:6,name:"Banana",category:"Fruits",price:50,unit:"dozen",emoji:"🍌",desc:"Sweet ripe bananas"},
  {id:7,name:"Rice",category:"Staples",price:60,unit:"kg",emoji:"🍚",desc:"Daily cooking rice"},
  {id:8,name:"Atta",category:"Staples",price:45,unit:"kg",emoji:"🌾",desc:"Whole wheat flour"},
  {id:9,name:"Mustard Oil",category:"Oil & Spices",price:160,unit:" litre",emoji:"🫙",desc:"Kitchen cooking essential"},
  {id:10,name:"Sugar",category:"Staples",price:45,unit:"kg",emoji:"🍬",desc:"Everyday sugar"},
  {id:11,name:"Milk",category:"Dairy",price:30,unit:"500 ml",emoji:"🥛",desc:"Daily dairy essential"},
  {id:12,name:"Bread",category:"Snacks",price:35,unit:"pack",emoji:"🍞",desc:"Soft fresh bread"}
];
let cart = {};
let activeCategory = "All";
const $ = s => document.querySelector(s);
const money = n => `${CONFIG.currency || "₹"}${Number(n).toFixed(2).replace(/\.00$/,"")}`;
const categories = ["All",...new Set(PRODUCTS.map(p=>p.category))];

function renderCategories(){
  $("#categories").innerHTML = categories.map(c=>`<button class="category-chip ${c===activeCategory?"active":""}" data-category="${c}">${c}</button>`).join("");
}
function renderProducts(){
  const term = $("#search").value.trim().toLowerCase();
  const items = PRODUCTS.filter(p=>(activeCategory==="All"||p.category===activeCategory)&&(`${p.name} ${p.category}`.toLowerCase().includes(term)));
  $("#product-grid").innerHTML = items.length ? items.map(p=>`
    <article class="product-card">
      <div class="product-visual"><small>${p.category}</small>${p.emoji}</div>
      <div class="product-info"><h3>${p.name}</h3><p>${p.desc}</p>
        <div class="product-bottom"><span class="price">${money(p.price)} <small>/ ${p.unit}</small></span>
        <button class="add-button" data-add="${p.id}">+ Add</button></div>
      </div>
    </article>`).join("") : `<div class="empty-products">No products found. Try another search.</div>`;
}
function cartCount(){return Object.values(cart).reduce((a,b)=>a+b,0)}
function cartTotal(){return PRODUCTS.reduce((sum,p)=>sum+p.price*(cart[p.id]||0),0)}
function renderCart(){
  $("#cart-count").textContent=cartCount();
  const entries=PRODUCTS.filter(p=>cart[p.id]);
  $("#cart-items").innerHTML=entries.length?entries.map(p=>`
    <div class="cart-row"><div class="cart-emoji">${p.emoji}</div><div><strong>${p.name}</strong><small>${money(p.price)} / ${p.unit}</small>
      <div class="qty-control"><button data-qty="${p.id}" data-delta="-1" aria-label="Decrease ${p.name}">−</button><span>${cart[p.id]}</span><button data-qty="${p.id}" data-delta="1" aria-label="Increase ${p.name}">+</button></div></div>
      <span class="cart-line-price">${money(p.price*cart[p.id])}</span></div>`).join(""):`<div class="empty-products">Your cart is empty.<br>Add some groceries to get started.</div>`;
  $("#subtotal").textContent=money(cartTotal());
  $("#checkout-total").textContent=money(cartTotal());
  $("#checkout-button").disabled=!entries.length;
}
function showToast(msg){const t=$("#toast");t.textContent=msg;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2100)}
function openCart(){$("#overlay").classList.add("open");$("#cart-drawer").classList.add("open");$("#cart-drawer").setAttribute("aria-hidden","false")}
function closeCart(){$("#overlay").classList.remove("open");$("#cart-drawer").classList.remove("open");$("#cart-drawer").setAttribute("aria-hidden","true")}
function openCheckout(){
  if(!cartCount())return;
  closeCart();$("#checkout-modal").classList.add("open");$("#checkout-modal").setAttribute("aria-hidden","false");
}
function closeCheckout(){$("#checkout-modal").classList.remove("open");$("#checkout-modal").setAttribute("aria-hidden","true")}
function orderText(data){
  const lines=PRODUCTS.filter(p=>cart[p.id]).map(p=>`• ${p.name} x ${cart[p.id]} (${money(p.price*cart[p.id])})`);
  return `Hello ${CONFIG.shopName || "CI Grocery"}! I would like to place a grocery order.\n\nORDER ITEMS\n${lines.join("\n")}\n\nSubtotal: ${money(cartTotal())}\nPayment: ${data.payment}\n\nCUSTOMER DETAILS\nName: ${data.customerName}\nPhone: ${data.phone}\nAddress: ${data.address}\n${data.note?`Note: ${data.note}\n`:""}\nPlease confirm availability, delivery charge and final total. Thank you!`;
}
$("#categories").addEventListener("click",e=>{const b=e.target.closest("[data-category]");if(!b)return;activeCategory=b.dataset.category;renderCategories();renderProducts()});
$("#product-grid").addEventListener("click",e=>{const b=e.target.closest("[data-add]");if(!b)return;const id=Number(b.dataset.add);cart[id]=(cart[id]||0)+1;renderCart();showToast("Added to your cart")});
$("#cart-items").addEventListener("click",e=>{const b=e.target.closest("[data-qty]");if(!b)return;const id=Number(b.dataset.qty);cart[id]=(cart[id]||0)+Number(b.dataset.delta);if(cart[id]<=0)delete cart[id];renderCart()});
$("#search").addEventListener("input",renderProducts);
$("#open-cart").addEventListener("click",openCart);
$("#close-cart").addEventListener("click",closeCart);
$("#overlay").addEventListener("click",closeCart);
$("#checkout-button").addEventListener("click",openCheckout);
$("#close-checkout").addEventListener("click",closeCheckout);
$("#payment").addEventListener("change",()=>{$("#upi-note").style.display=$("#payment").value==="UPI"?"block":"none"});
$("#checkout-form").addEventListener("submit",e=>{
  e.preventDefault();
  const number=String(CONFIG.whatsappNumber||"").replace(/\D/g,"");
  if(!number || number.includes("XXXXXXXXXX") || number.length<10){alert("Please add your WhatsApp number in config.js before accepting orders.");return;}
  const data=Object.fromEntries(new FormData(e.currentTarget).entries());
  const url=`https://wa.me/${number}?text=${encodeURIComponent(orderText(data))}`;
  window.open(url,"_blank","noopener");
});
$("#year").textContent=new Date().getFullYear();
renderCategories();renderProducts();renderCart();
