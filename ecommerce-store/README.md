# LUME — Premium E-commerce Store (Demo)

## Kaise chalayein
Koi installation ya build step nahi chahiye. Bas `index.html` ko browser mein
double-click karke khol lein. Poora store — Home, Shop, Product page, Cart,
Checkout, aur Admin Panel — kaam karega.

Best experience ke liye is folder ko kisi simple local server se serve karein
(zaroori nahi, lekin behtar hai):
```
cd ecommerce-store
python3 -m http.server 8080
```
Phir browser mein `http://localhost:8080` kholein.

## Product Add/Edit kaha se karein?

### Option 1 — Seedha code mein (permanent, sab users ke liye)
File: **`js/products.js`**
Is file mein `DEFAULT_PRODUCTS` naam ka array hai. Har product ek object hai:
```js
{
  id: 10,
  name: "Naya Product",
  price: 5000,
  category: "Watches",
  image: "",              // blank chodain to auto placeholder ban jayega
  rating: 4.5,
  stock: 10,
  badge: "New",
  description: "Product ki detail yahan likhein."
}
```
Bas array ke end mein naya object add kar dein (comma lagana na bhoolein).

### Option 2 — Admin Panel se (browser ke andar, bina code likhe)
`admin/index.html` kholein → password **`lume-admin`** dalein → "+ Add Product"
button se product add/edit/delete karein.

⚠️ Zaroori baat: Admin Panel se add kiya gaya product sirf **usi browser ke
localStorage** mein save hota hai — yeh koi real database nahi hai. Agar aap
chahte hain ke product hamesha ke liye, har user ke liye store mein rahe, to
Option 1 (products.js file) use karein.

## Folder Structure
```
ecommerce-store/
  index.html          -> Home page
  shop.html            -> Full catalog with category filters
  product.html         -> Single product detail (?id=... se product load hota hai)
  cart.html            -> Shopping cart
  checkout.html        -> Mock checkout (no real payment gateway)
  admin/
    index.html         -> Admin panel (login + product CRUD)
  css/
    style.css          -> Main store styling + animations
    admin.css           -> Admin panel styling
  js/
    products.js         -> ⭐ PRODUCT DATA — yahan se products add karein
    store.js             -> Shared rendering logic (cards, grids, toasts, scroll reveal)
    cart.js               -> Cart logic (localStorage)
    admin.js               -> Admin login + CRUD logic
    animations.js            -> Page transitions, hero tilt effect
```

## Yeh demo store mein kya REAL nahi hai (production ke liye zaroori hoga)
- **Payment**: Checkout sirf mock/demo hai. Real payment ke liye Stripe,
  JazzCash, EasyPaisa, ya kisi payment gateway ka backend integration chahiye.
- **Admin security**: Password check browser JavaScript mein hai, koi bhi
  dekh sakta hai. Real admin panel ke liye server-side authentication
  (login API + session/JWT) chahiye.
- **Database**: Products, orders sab localStorage mein hain — yeh sirf
  demo/prototype ke liye theek hai. Real store ke liye ek backend
  (Node.js/Express, ya Next.js API routes) + database (PostgreSQL, MongoDB,
  etc.) chahiye hoga.
- **Real product photos**: Abhi placeholder monogram tiles use ho rahe hain
  (copyright issues se bachne ke liye). `image` field mein apni khud ki
  product photo ka URL/path dal dein to woh dikhni shuru ho jayegi.

Agar aap agla step lena chahte hain — real backend + database + payment
gateway ke sath — bata dijiye, us par alag se kaam karte hain.
