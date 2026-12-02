const products = [
  {id:1,name:"Apple",thai:"แอปเปิล",price:85,category:"general",categoryName:"ผลไม้ทั่วไป",image:"https://media.istockphoto.com/id/1439436349/th/%E0%B8%A3%E0%B8%B9%E0%B8%9B%E0%B8%96%E0%B9%88%E0%B8%B2%E0%B8%A2/%E0%B9%81%E0%B8%AD%E0%B8%9B%E0%B9%80%E0%B8%9B%E0%B8%B4%E0%B9%89%E0%B8%A5%E0%B8%AA%E0%B8%B5%E0%B9%81%E0%B8%94%E0%B8%87%E0%B9%81%E0%B8%A2%E0%B8%81%E0%B8%9A%E0%B8%99%E0%B8%9E%E0%B8%B7%E0%B9%89%E0%B8%99%E0%B8%AB%E0%B8%A5%E0%B8%B1%E0%B8%87%E0%B8%AA%E0%B8%B5%E0%B8%82%E0%B8%B2%E0%B8%A7-%E0%B9%80%E0%B8%AA%E0%B9%89%E0%B8%99%E0%B8%97%E0%B8%B2%E0%B8%87%E0%B8%81%E0%B8%B2%E0%B8%A3%E0%B8%95%E0%B8%B1%E0%B8%94-%E0%B8%84%E0%B8%A7%E0%B8%B2%E0%B8%A1%E0%B8%A5%E0%B%B6%E0%B8%81%E0%B9%80%E0%B8%95%E0%B9%87%E0%B8%A1%E0%B8%A3%E0%B8%B9%E0%B8%9B%E0%B8%9A%E0%B8%9A%E0%B8%82%E0%B8%AD%E0%B8%87%E0%B8%AA%E0%B8%99%E0%B8%B2%E0%B8%A1.jpg?s=612x612&w=0&k=20&c=UM6b3QVdHnIbPA4GbffsWfX9-JmGZulUJt8tvHEyyGs="},
  {id:2,name:"Blueberry",thai:"บลูเบอร์รี",price:160,category:"berry",categoryName:"เบอร์รีและผลไม้ลูกเล็ก",image:"https://inwfile.com/s-dz/jzz8d8.jpg"},
  {id:3,name:"Pineapple",thai:"สับปะรด",price:35,category:"tropical",categoryName:"ผลไม้เมืองร้อน",image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQpijdNv9CaASdL3VPnI1Win-rct_GdLKJGQKTgEH1_4KFP_EirtuTVsik&s=10"},
  {id:4,name:"Watermelon",thai:"แตงโม",price:30,category:"tropical",categoryName:"ผลไม้เมืองร้อน",image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTLxJfIpTaHtDij3fP-keZgf0mjdHg0_5A2DaQcBiFlcsvjL_Ebd-RfuE4&s=10"},
  {id:5,name:"Orange",thai:"ส้ม",price:55,category:"general",categoryName:"ผลไม้ทั่วไป",image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTyWojjxk7iFw1KAD88W1W91HrEroq5hSgTXCsNG6-8IQ&s=10"},
  {id:6,name:"Honeydew melon",thai:"เมลอน",price:65,category:"tropical",categoryName:"ผลไม้เมืองร้อน",image:"https://www.budsayaton.com/images/%E0%B8%9C%E0%B8%A5%E0%B9%84%E0%B8%A1%E0%B9%89-1.webp"},
  {id:7,name:"Strawberry",thai:"สตรอว์เบอร์รี",price:140,category:"berry",categoryName:"เบอร์รีและผลไม้ลูกเล็ก",image:"https://s3-bkk.nipa.cloud/cosmenet-in-th/upload/webboard/newImages/GnDI/1691379850479.jpg"},
  {id:8,name:"Durian",thai:"ทุเรียน",price:180,category:"tropical",categoryName:"ผลไม้เมืองร้อน",image:"https://png.pngtree.com/png-vector/20250725/ourlarge/pngtree-fresh-durian-close-up-with-opened-durian-fruit-png-image_16833303.webp"},
  {id:9,name:"Coconut",thai:"มะพร้าว",price:40,category:"tropical",categoryName:"ผลไม้เมืองร้อน",image:"https://inwfile.com/s-cw/doc9ze.png"},
  {id:10,name:"Grape",thai:"องุ่น",price:120,category:"berry",categoryName:"เบอร์รีและผลไม้ลูกเล็ก",image:"https://quinl.quinlcdn.com/productImages/UploadImages/1702/1486550841_56357.jpg"},
  {id:11,name:"Mango",thai:"มะม่วง",price:50,category:"tropical",categoryName:"ผลไม้เมืองร้อน",image:"https://png.pngtree.com/png-clipart/20250105/original/pngtree-a-single-ripe-mango-with-smooth-png-image_18737171.png"},
  {id:12,name:"Dragon fruit",thai:"แก้วมังกร",price:45,category:"tropical",categoryName:"ผลไม้เมืองร้อน",image:"https://spfresh.co.th/wp-content/uploads/2022/12/%E0%B9%81%E0%B8%81%E0%B9%89%E0%B8%A7%E0%B8%A1%E0%B8%B1%E0%B8%87%E0%B8%81%E0%B8%A3-1-1064x1200.jpg"},
  {id:13,name:"Lychee",thai:"ลิ้นจี่",price:90,category:"tropical",categoryName:"ผลไม้เมืองร้อน",image:"https://shopee.co.th/blog/wp-content/uploads/2022/02/lychee.jpg"},
  {id:14,name:"Rambutan",thai:"เงาะ",price:45,category:"tropical",categoryName:"ผลไม้เมืองร้อน",image:"https://shopee.co.th/blog/wp-content/uploads/2022/02/rambutan.jpg"},
  {id:15,name:"Kiwi",thai:"กีวี",price:35,category:"imported",categoryName:"ผลไม้ต่างประเทศ",image:"https://www.samunpri.com/fruit/wp-content/uploads/2021/11/%E0%B8%81%E0%B8%B5%E0%B8%A7%E0%B8%B5.jpg"}
];

let cart = [];
let activeCategory = "all";
const productGrid = document.getElementById("productGrid");
const cartModal = document.getElementById("cartModal");

const money = amount => "฿" + amount.toLocaleString("th-TH");

function renderProducts() {
  const keyword = document.getElementById("searchInput").value.trim().toLowerCase();
  const filtered = products.filter(product => {
    const matchesCategory = activeCategory === "all" || product.category === activeCategory;
    const matchesSearch = `${product.name} ${product.thai}`.toLowerCase().includes(keyword);
    return matchesCategory && matchesSearch;
  });

  productGrid.innerHTML = filtered.map(product => `
    <article class="product-card">
      <img class="product-image" src="${product.image}" alt="${product.thai}" loading="lazy"
           onerror="this.src='https://placehold.co/600x400/eaf6e5/2d6b38?text=Fruit'">
      <div class="product-info">
        <h3>${product.thai}</h3>
        <p class="product-category">${product.name} · ${product.categoryName}</p>
        <div class="product-bottom"><span class="price">${money(product.price)} <small>/ กก.</small></span></div>
        <button class="add-to-cart" type="button" data-add="${product.id}">
          <i class="fa-solid fa-cart-plus"></i> เพิ่มลงตะกร้า
        </button>
      </div>
    </article>`).join("");

  document.getElementById("emptyMessage").hidden = filtered.length !== 0;
}

function addToCart(productId) {
  const found = cart.find(item => item.id === productId);
  if (found) found.quantity += 1;
  else cart.push({id:productId, quantity:1});
  renderCart();
}

function changeQuantity(productId, change) {
  const item = cart.find(item => item.id === productId);
  if (!item) return;
  item.quantity += change;
  if (item.quantity <= 0) cart = cart.filter(item => item.id !== productId);
  renderCart();
}

function removeFromCart(productId) {
  cart = cart.filter(item => item.id !== productId);
  renderCart();
}

function renderCart() {
  const totalItems = cart.reduce((sum,item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce((sum,item) => {
    const product = products.find(product => product.id === item.id);
    return sum + product.price * item.quantity;
  }, 0);
  document.getElementById("cartCount").textContent = totalItems;
  document.getElementById("cartTotal").textContent = money(totalPrice);

  const cartItems = document.getElementById("cartItems");
  if (cart.length === 0) {
    cartItems.innerHTML = '<div class="cart-empty"><i class="fa-solid fa-basket-shopping"></i>ยังไม่มีสินค้าในตะกร้า</div>';
    return;
  }

  cartItems.innerHTML = cart.map(item => {
    const product = products.find(product => product.id === item.id);
    return `<div class="cart-item">
      <img src="${product.image}" alt="${product.thai}" onerror="this.src='https://placehold.co/100x100/eaf6e5/2d6b38?text=Fruit'">
      <div><h4>${product.thai}</h4><p class="unit-price">${money(product.price)} / กก.</p>
        <div class="quantity-controls">
          <button type="button" data-minus="${product.id}" aria-label="ลดจำนวน">−</button>
          <span>${item.quantity}</span>
          <button type="button" data-plus="${product.id}" aria-label="เพิ่มจำนวน">+</button>
        </div>
      </div>
      <div><strong>${money(product.price * item.quantity)}</strong>
        <button class="remove-item" type="button" data-remove="${product.id}" aria-label="ลบสินค้า"><i class="fa-solid fa-trash"></i></button>
      </div>
    </div>`;
  }).join("");
}

document.getElementById("categoryList").addEventListener("click", event => {
  const button = event.target.closest("[data-category]");
  if (!button) return;
  activeCategory = button.dataset.category;
  document.querySelectorAll(".category").forEach(item => item.classList.toggle("active", item === button));
  renderProducts();
});

document.getElementById("searchInput").addEventListener("input", renderProducts);
productGrid.addEventListener("click", event => {
  const button = event.target.closest("[data-add]");
  if (button) addToCart(Number(button.dataset.add));
});

document.getElementById("cartItems").addEventListener("click", event => {
  const plus = event.target.closest("[data-plus]");
  const minus = event.target.closest("[data-minus]");
  const remove = event.target.closest("[data-remove]");
  if (plus) changeQuantity(Number(plus.dataset.plus), 1);
  if (minus) changeQuantity(Number(minus.dataset.minus), -1);
  if (remove) removeFromCart(Number(remove.dataset.remove));
});

document.getElementById("openCart").addEventListener("click", () => {
  cartModal.classList.add("show");
  cartModal.setAttribute("aria-hidden", "false");
});
function closeCart() {
  cartModal.classList.remove("show");
  cartModal.setAttribute("aria-hidden", "true");
}
document.getElementById("closeCart").addEventListener("click", closeCart);
cartModal.addEventListener("click", event => { if (event.target === cartModal) closeCart(); });
document.addEventListener("keydown", event => { if (event.key === "Escape") closeCart(); });

document.getElementById("checkoutButton").addEventListener("click", () => {
  if (cart.length === 0) {
    alert("กรุณาเลือกสินค้าก่อนยืนยันคำสั่งซื้อ");
    return;
  }
  const summary = cart.map(item => {
    const product = products.find(product => product.id === item.id);
    return `${product.thai} จำนวน ${item.quantity} กก.`;
  }).join("\n");
  const total = cart.reduce((sum,item) => sum + products.find(p => p.id === item.id).price * item.quantity, 0);
  alert(`ตัวอย่างคำสั่งซื้อ\n${summary}\nยอดรวม ${money(total)}\n\nระบบนี้ยังไม่ได้เชื่อมต่อการชำระเงินจริง`);
  cart = [];
  renderCart();
  closeCart();
});

renderProducts();
renderCart();
