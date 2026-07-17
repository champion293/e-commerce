/* =========================================================================
   ADMIN.JS
   -------------------------------------------------------------------------
   IMPORTANT (please read): this admin login is a CLIENT-SIDE DEMO GATE only.
   The password check happens in the browser, so anyone who reads this file
   can see it — it is NOT real security. For a real store, product
   add/edit/delete must happen on a server with proper authentication
   (e.g. a Node/Express or Next.js API route + a real database), not in
   plain JavaScript that ships to the browser.
   ========================================================================= */

const ADMIN_PASSWORD = "lume-admin"; // demo only — change freely, still not secure
const ADMIN_SESSION_KEY = "lume_admin_session";

function isAdminLoggedIn(){
  return sessionStorage.getItem(ADMIN_SESSION_KEY) === "yes";
}
function adminLogin(pw){
  if(pw === ADMIN_PASSWORD){
    sessionStorage.setItem(ADMIN_SESSION_KEY, "yes");
    return true;
  }
  return false;
}
function adminLogout(){
  sessionStorage.removeItem(ADMIN_SESSION_KEY);
}

/* ---- admin product storage helpers ---- */
function saveAdminProduct(product){
  let list = [];
  try{ list = JSON.parse(localStorage.getItem(STORAGE_KEY_PRODUCTS)) || []; }catch(e){}
  const idx = list.findIndex(p=>p.id===product.id);
  if(idx>=0) list[idx] = product; else list.push(product);
  localStorage.setItem(STORAGE_KEY_PRODUCTS, JSON.stringify(list));
}
function deleteAdminProduct(id){
  id = Number(id);
  // if it's a default product, mark as deleted; if it's an admin-added one, just remove it
  const isDefault = DEFAULT_PRODUCTS.some(p=>p.id===id);
  if(isDefault){
    let deleted = [];
    try{ deleted = JSON.parse(localStorage.getItem(STORAGE_KEY_DELETED)) || []; }catch(e){}
    if(!deleted.includes(id)) deleted.push(id);
    localStorage.setItem(STORAGE_KEY_DELETED, JSON.stringify(deleted));
  }
  let list = [];
  try{ list = JSON.parse(localStorage.getItem(STORAGE_KEY_PRODUCTS)) || []; }catch(e){}
  localStorage.setItem(STORAGE_KEY_PRODUCTS, JSON.stringify(list.filter(p=>p.id!==id)));
}
function nextProductId(){
  const all = getAllProducts();
  return all.length ? Math.max(...all.map(p=>Number(p.id))) + 1 : 1;
}
function resetAllAdminData(){
  localStorage.removeItem(STORAGE_KEY_PRODUCTS);
  localStorage.removeItem(STORAGE_KEY_DELETED);
}
