/* =========================================================================
   CART.JS — localStorage-based shopping cart
   ========================================================================= */

const CART_KEY = "lume_cart";

function getCart(){
  try{ return JSON.parse(localStorage.getItem(CART_KEY)) || []; }catch(e){ return []; }
}
function saveCart(cart){
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCartCountBadge();
}
function addToCart(id, qty){
  const cart = getCart();
  const line = cart.find(l => String(l.id)===String(id));
  if(line) line.qty += qty;
  else cart.push({ id: String(id), qty });
  saveCart(cart);
}
function removeFromCart(id){
  saveCart(getCart().filter(l => String(l.id)!==String(id)));
}
function setQty(id, qty){
  const cart = getCart();
  const line = cart.find(l => String(l.id)===String(id));
  if(!line) return;
  line.qty = Math.max(1, qty);
  saveCart(cart);
}
function cartLinesWithProducts(){
  return getCart().map(l=>{
    const product = getProductById(l.id);
    return product ? { ...l, product } : null;
  }).filter(Boolean);
}
function cartCount(){
  return getCart().reduce((sum,l)=> sum + l.qty, 0);
}
function cartSubtotal(){
  return cartLinesWithProducts().reduce((sum,l)=> sum + l.product.price*l.qty, 0);
}
function clearCart(){
  saveCart([]);
}
function updateCartCountBadge(){
  document.querySelectorAll(".cart-count").forEach(el=>{
    const n = cartCount();
    el.textContent = n;
    el.style.display = n>0 ? "inline-flex" : "none";
  });
}
