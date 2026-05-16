// ============================
// INVENTORY MANAGEMENT SYSTEM
// ============================

// Product Data
let products = JSON.parse(localStorage.getItem("products")) || [

  {
    name: "Laptop",
    category: "Electronics",
    stock: 15,
    price: 55000,
    gst: 18,
    mfg: "2026-01-10",
    exp: "2028-01-10"
  },

  {
    name: "Smartphone",
    category: "Electronics",
    stock: 20,
    price: 25000,
    gst: 18,
    mfg: "2026-02-15",
    exp: "2028-02-15"
  },

  {
    name: "Rice Bag",
    category: "Groceries",
    stock: 50,
    price: 1200,
    gst: 5,
    mfg: "2026-05-01",
    exp: "2027-05-01"
  },

  {
    name: "Milk Packet",
    category: "Dairy",
    stock: 8,
    price: 60,
    gst: 5,
    mfg: "2026-05-12",
    exp: "2026-05-18"
  },

  {
    name: "Cheese",
    category: "Dairy",
    stock: 12,
    price: 250,
    gst: 5,
    mfg: "2026-04-25",
    exp: "2026-06-01"
  },

  {
    name: "Tea Powder",
    category: "Beverages",
    stock: 30,
    price: 180,
    gst: 12,
    mfg: "2026-03-20",
    exp: "2027-03-20"
  },

  {
    name: "Coffee Powder",
    category: "Beverages",
    stock: 25,
    price: 320,
    gst: 12,
    mfg: "2026-02-10",
    exp: "2027-02-10"
  },

  {
    name: "Bread",
    category: "Groceries",
    stock: 5,
    price: 40,
    gst: 5,
    mfg: "2026-05-10",
    exp: "2026-05-15"
  },

  {
    name: "Butter",
    category: "Dairy",
    stock: 18,
    price: 90,
    gst: 5,
    mfg: "2026-04-18",
    exp: "2026-07-18"
  },

  {
    name: "Mixer Grinder",
    category: "Electronics",
    stock: 10,
    price: 3500,
    gst: 18,
    mfg: "2026-01-05",
    exp: "2029-01-05"
  }

];

// ============================
// SAVE PRODUCTS
// ============================

function saveProducts() {
  localStorage.setItem("products", JSON.stringify(products));
}

// ============================
// RENDER PRODUCTS
// ============================

function renderProducts(data = products) {

  const table = document.getElementById("productTable");

  if (!table) return;

  table.innerHTML = "";

  data.forEach((product, index) => {

    table.innerHTML += `

      <tr class="border-b hover:bg-gray-50">

        <td class="p-4">${product.name}</td>

        <td class="p-4">${product.category}</td>

        <td class="p-4">${product.stock}</td>

        <td class="p-4">₹${product.price}</td>

        <td class="p-4">${product.gst}%</td>

        <td class="p-4">${product.mfg}</td>

        <td class="p-4">${product.exp}</td>

        <td class="p-4">

          <button
          onclick="deleteProduct(${index})"
          class="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700">

            Delete

          </button>

        </td>

      </tr>

    `;
  });
}

renderProducts();

// ============================
// OPEN MODAL
// ============================

function openModal() {

  document.getElementById("productModal")
  .classList.remove("hidden");

  document.getElementById("productModal")
  .classList.add("flex");
}

// ============================
// CLOSE MODAL
// ============================

function closeModal() {

  document.getElementById("productModal")
  .classList.add("hidden");
}

// ============================
// ADD PRODUCT
// ============================

function addProduct() {

  const name = document.getElementById("name").value;

  const category = document.getElementById("category").value;

  const stock = document.getElementById("stock").value;

  const price = document.getElementById("price").value;

  const gst = document.getElementById("gst").value;

  const mfg = document.getElementById("mfg").value;

  const exp = document.getElementById("exp").value;

  if (
    !name ||
    !category ||
    !stock ||
    !price ||
    !gst ||
    !mfg ||
    !exp
  ) {
    alert("Please fill all fields");
    return;
  }

  products.push({
    name,
    category,
    stock,
    price,
    gst,
    mfg,
    exp
  });

  saveProducts();

  renderProducts();

  closeModal();

  // Clear Inputs
  document.getElementById("name").value = "";
  document.getElementById("stock").value = "";
  document.getElementById("price").value = "";
  document.getElementById("gst").value = "";
  document.getElementById("mfg").value = "";
  document.getElementById("exp").value = "";
}

// ============================
// DELETE PRODUCT
// ============================

function deleteProduct(index) {

  if (confirm("Delete this product?")) {

    products.splice(index, 1);

    saveProducts();

    renderProducts();
  }
}

// ============================
// FILTER PRODUCTS
// ============================

function filterProducts() {

  const search =
    document.getElementById("searchInput")
    .value
    .toLowerCase();

  const category =
    document.getElementById("categoryFilter").value;

  const stock =
    document.getElementById("stockFilter").value;

  let filtered = products.filter(product => {

    let matchesSearch =
      product.name.toLowerCase().includes(search);

    let matchesCategory =
      category === "All" ||
      product.category === category;

    let matchesStock = true;

    if (stock === "Low") {
      matchesStock = product.stock < 10;
    }

    if (stock === "High") {
      matchesStock = product.stock >= 10;
    }

    return (
      matchesSearch &&
      matchesCategory &&
      matchesStock
    );
  });

  renderProducts(filtered);
}

// ============================
// DASHBOARD
// ============================

function loadDashboard() {

  const totalProducts = products.length;

  const lowStock =
    products.filter(product => product.stock < 10).length;

  const categories =
    [...new Set(products.map(product => product.category))];

  let totalValue = 0;

  products.forEach(product => {

    totalValue += product.price * product.stock;
  });

  document.getElementById("totalProducts").innerText =
    totalProducts;

  document.getElementById("lowStock").innerText =
    lowStock;

  document.getElementById("categoriesCount").innerText =
    categories.length;

  document.getElementById("inventoryValue").innerText =
    `₹${totalValue}`;
}

// ============================
// LOAD CATEGORIES
// ============================

function loadCategories() {

  const container =
    document.getElementById("categoriesContainer");

  if (!container) return;

  container.innerHTML = "";

  const categories =
    [...new Set(products.map(product => product.category))];

  categories.forEach(category => {

    const count =
      products.filter(
        product => product.category === category
      ).length;

    container.innerHTML += `

      <div class="bg-white p-6 rounded-xl shadow text-center hover:shadow-lg transition">

        <h2 class="text-2xl font-bold text-teal-700 mb-4">
          ${category}
        </h2>

        <p class="text-5xl font-bold text-blue-600">
          ${count}
        </p>

        <p class="text-gray-500 mt-2">
          Products
        </p>

      </div>

    `;
  });
}

// ============================
// EXPIRY PRODUCTS
// ============================

function loadExpiryProducts() {

  const table = document.getElementById("expiryTable");

  if (!table) return;

  table.innerHTML = "";

  const today = new Date();

  products.forEach(product => {

    const expiryDate = new Date(product.exp);

    const daysLeft = Math.ceil(
      (expiryDate - today) /
      (1000 * 60 * 60 * 24)
    );

    if (daysLeft <= 30) {

      table.innerHTML += `

        <tr class="border-b">

          <td class="p-4">${product.name}</td>

          <td class="p-4">${product.category}</td>

          <td class="p-4">${product.exp}</td>

          <td class="p-4 text-red-600 font-bold">
            ${daysLeft} Days
          </td>

        </tr>

      `;
    }
  });
}

// ============================
// REPORTS
// ============================

function loadReports() {

  const container =
    document.getElementById("reportContainer");

  if (!container) return;

  const lowStock =
    products.filter(product => product.stock < 10);

  container.innerHTML = `

    <div>

      <h2 class="text-3xl font-bold text-red-600 mb-4">

        Low Stock Products

      </h2>

      <ul class="list-disc ml-8 space-y-2">

        ${lowStock.map(product => `

          <li>
            ${product.name} - ${product.stock} Units
          </li>

        `).join("")}

      </ul>

    </div>

  `;
}

// ============================
// EXPORT CSV
// ============================

function exportCSV() {

  let csv =
    "Name,Category,Stock,Price,GST,Manufacture,Expiry\n";

  products.forEach(product => {

    csv +=
      `${product.name},` +
      `${product.category},` +
      `${product.stock},` +
      `${product.price},` +
      `${product.gst},` +
      `${product.mfg},` +
      `${product.exp}\n`;
  });

  const blob = new Blob(
    [csv],
    { type: "text/csv" }
  );

  const link = document.createElement("a");

  link.href = URL.createObjectURL(blob);

  link.download = "inventory-report.csv";

  link.click();
}