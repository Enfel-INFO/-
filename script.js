// تحميل المنتجات من localStorage أو تهيئة قائمة فارغة
let products = JSON.parse(localStorage.getItem("products")) || [];

// ====== صفحة الزبون ======
function displayProducts() {
  const container = document.getElementById("products");
  if (!container) return;

  container.innerHTML = "";
  products.forEach((p, i) => {
    container.innerHTML += `
      <div class="product">
        <img src="${p.image}" alt="${p.name}" width="120">
        <h3>${p.name}</h3>
        <p>السعر: ${p.price} دج</p>
        <button onclick="buyProduct(${i})">شراء</button>
      </div>
    `;
  });
}

function buyProduct(index) {
  alert("✅ تم إرسال طلب شراء المنتج: " + products[index].name);
}

// ====== صفحة المدير ======
function displayAdminProducts() {
  const container = document.getElementById("adminProducts");
  if (!container) return;

  container.innerHTML = "";
  products.forEach((p, i) => {
    container.innerHTML += `
      <div class="product">
        <img src="${p.image}" alt="${p.name}" width="100">
        <h3>${p.name}</h3>
        <p>${p.price} دج</p>
        <button onclick="deleteProduct(${i})">❌ حذف</button>
      </div>
    `;
  });
}

function deleteProduct(i) {
  products.splice(i, 1);
  localStorage.setItem("products", JSON.stringify(products));
  displayAdminProducts();
  displayProducts();
}

const form = document.getElementById("productForm");
if (form) {
  form.addEventListener("submit", e => {
    e.preventDefault();
    const name = document.getElementById("name").value;
    const price = document.getElementById("price").value;
    const image = document.getElementById("image").value;

    products.push({ name, price, image });
    localStorage.setItem("products", JSON.stringify(products));

    form.reset();
    displayAdminProducts();
  });
}

// عند تحميل الصفحات
displayProducts();
displayAdminProducts();


 function addToCart(name, price, image, qtyId) {
      let qty = parseInt(document.getElementById(qtyId).value);
      let cart = JSON.parse(localStorage.getItem("cart")) || [];
      cart.push({ name, price, qty, image });
      localStorage.setItem("cart", JSON.stringify(cart));
      alert("✅ تمت إضافة المنتج إلى السلة!");
    }