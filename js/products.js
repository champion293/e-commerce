/* =========================================================================
   PRODUCTS DATA FILE
   -------------------------------------------------------------------------
   YAHAN SE PRODUCT ADD / EDIT / DELETE KAREIN.
   Har product ek object hai. Bas is array mein neeche naya object add karein
   (copy-paste ek existing product aur values change kar dein).

   Fields:
     id          -> unique number (kisi aur product se match nahi hona chahiye)
     name        -> product ka naam
     price       -> price (number, bina currency symbol ke, e.g. 4500)
     category    -> "Watches" | "Bags" | "Fragrance" | "Footwear" ya apni nayi category
     image       -> agar image URL hai to yahan dalein (e.g. "https://...jpg")
                    agar blank rakha ("") to store khud se ek stylish placeholder bana dega
     rating      -> 1 se 5 tak (decimal bhi chal jayega, e.g. 4.5)
     stock       -> kitna stock available hai
     badge       -> "New" | "Sale" | "Bestseller" | "" (khali bhi rakh sakte hain)
     description -> product ki tafseel (detail page par dikhta hai)

   NOTE: Admin Panel se add kiya gaya product yahan is file mein nahi aata —
   woh browser ke localStorage mein save hota hai. Store donon ko combine
   karke dikhata hai. Agar aap permanently product add karna chahte hain
   (sab users/browsers ke liye), to seedha isi file mein object add karein.
   ========================================================================= */

const DEFAULT_PRODUCTS = [
  {
    id: 1,
    name: "Aurelia Chronograph",
    price: 42500,
    category: "Watches",
    image: "",
    rating: 4.8,
    stock: 6,
    badge: "Bestseller",
    description: "Hand-finished stainless steel chronograph with a sapphire crystal face and a genuine leather strap. Water resistant to 50m."
  },
  {
    id: 2,
    name: "Noir Leather Tote",
    price: 18900,
    category: "Bags",
    image: "",
    rating: 4.6,
    stock: 12,
    badge: "New",
    description: "Full-grain leather tote with a structured silhouette, brushed gold hardware, and a suede-lined interior."
  },
  {
    id: 3,
    name: "Velvet Oud Eau de Parfum",
    price: 12500,
    category: "Fragrance",
    image: "",
    rating: 4.9,
    stock: 20,
    badge: "Bestseller",
    description: "A warm, smoky oud layered with amber and dark vanilla. 100ml, long-lasting eau de parfum concentration."
  },
  {
    id: 4,
    name: "Marchetti Loafers",
    price: 15800,
    category: "Footwear",
    image: "",
    rating: 4.5,
    stock: 8,
    badge: "",
    description: "Hand-stitched Italian calfskin loafers with a cushioned leather sole, built for all-day comfort."
  },
  {
    id: 5,
    name: "Skyline Steel Watch",
    price: 27900,
    category: "Watches",
    image: "",
    rating: 4.4,
    stock: 10,
    badge: "Sale",
    description: "Minimalist steel-cased watch with a domed crystal and a mesh bracelet. Everyday elegance, understated design."
  },
  {
    id: 6,
    name: "Atelier Crossbody",
    price: 9800,
    category: "Bags",
    image: "",
    rating: 4.3,
    stock: 15,
    badge: "",
    description: "Compact crossbody bag in pebbled leather with an adjustable strap and a magnetic snap closure."
  },
  {
    id: 7,
    name: "Ember Citrus Cologne",
    price: 8700,
    category: "Fragrance",
    image: "",
    rating: 4.7,
    stock: 25,
    badge: "New",
    description: "Bright citrus top notes settling into cedarwood and warm musk. 75ml eau de toilette."
  },
  {
    id: 8,
    name: "Ridgeline Leather Boots",
    price: 21400,
    category: "Footwear",
    image: "",
    rating: 4.6,
    stock: 7,
    badge: "",
    description: "Full-grain leather boots with a rugged rubber sole, built to age beautifully with every wear."
  },
  {
    id: 9,
    name: "Heritage Gold Watch",
    price: 58000,
    category: "Watches",
    image: "",
    rating: 5.0,
    stock: 3,
    badge: "Bestseller",
    description: "18k gold-plated dress watch with a hand-wound movement and an exhibition case back."
  }
];
