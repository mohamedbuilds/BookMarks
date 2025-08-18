let namebook = document.querySelector(".name-book");
let sitebook = document.querySelector(".site-book");
let subm = document.querySelector(".subm");
let coles = document.querySelector(".coles");
let emptyProduct = document.querySelector(".emptyProduct");
let names = document.getElementById("name");
let site = document.getElementById("site"); // صححنا من "#site" لـ "site"
let searchbox = document.querySelector(".search-box");
const formMessage = document.getElementById("formMessage");
// Global
let productList = [];

// Test LocalStorage
if (localStorage.getItem("product") == null) {
  productList = [];
} else {
  productList = JSON.parse(localStorage.getItem("product"));
  display();
}

// validateInputs
function valditeteInputs() {
  let regex = {
    name: /^[\p{L}\d][\p{L}\d\s\-_.]{1,28}[\p{L}\d]$/u,
    site: /^(https?:\/\/)?([\w-]+\.)+[\w-]{2,}(\/[\w-]*)*\/?$/,
  };
  if (regex["name"].test(namebook.value.trim())) {
    namebook.classList.add("is-valid");
    namebook.classList.remove("is-invalid");
  } else {
    namebook.classList.add("is-invalid");
    namebook.classList.remove("is-valid");
  }
  if (regex["site"].test(sitebook.value.trim())) {
    sitebook.classList.add("is-valid");
    sitebook.classList.remove("is-invalid");
  } else {
    sitebook.classList.add("is-invalid");
    sitebook.classList.remove("is-valid");
  }
}

// Add Product
function addProducts() {
  let obj = {
    name: namebook.value,
    site: sitebook.value,
  };
  productList.push(obj);
  localStorage.setItem("product", JSON.stringify(productList));
  clear();
  display();
}

function clear() {
  namebook.value = "";
  sitebook.value = "";
  namebook.classList.remove("is-valid", "is-invalid");
  sitebook.classList.remove("is-valid", "is-invalid");
}

function deleteProduct(index) {
  productList.splice(index, 1);
  localStorage.setItem("product", JSON.stringify(productList));
  display();
}

function updateProducts(e, i) {
  namebook.value = productList[i].name;
  sitebook.value = productList[i].site;
  e.target.classList.add("d-none");
  e.target.nextElementSibling.classList.remove("d-none");
}

function editProducts(e, i) {
  productList[i].name = namebook.value;
  productList[i].site = sitebook.value;
  localStorage.setItem("product", JSON.stringify(productList));
  display();
  e.target.classList.add("d-none");
  e.target.previousElementSibling.classList.remove("d-none");
  clear();
}

function searchProducts(e) {
  coles.innerHTML = ""; // ✨ امسح الليست الأول
  for (let i = 0; i < productList.length; i++) {
    if (
      productList[i].name.toLowerCase().includes(e.target.value.toLowerCase())
    ) {
      coles.innerHTML += `
            <div class="bookmark-row mb-3 p-3 d-flex justify-content-between align-items-center">
              <div>
                <div class="fw-semibold">${productList[i].name}</div>
              </div>
              <div class="d-flex gap-2">
                <a href=${productList[i].site} target="_blank" class="btn btn-primary btn-sm">Visit</a>
                <button class="btn btn-warning btn-sm" onclick="updateProducts(event, ${i})">Edit</button>
                <button class="btn btn-info btn-sm d-none" onclick="editProducts(event, ${i})">Update</button>
                <button class="btn btn-danger btn-sm" onclick="deleteProduct(${i})">Delete</button>
              </div>
            </div>
          `;
    }
  }
}

function display() {
  coles.innerHTML = ""; // ✨ امسح الليست الأول

  if (productList.length === 0) {
    emptyProduct.innerHTML = `
          <div class="text-center py-5">
        <h2 class="text-danger fw-bold">🚫 No Products Found</h2>
        <p class="text-white">Try adding some bookmarks or adjust your search.</p>
      </div>
    `;
  } else {
    emptyProduct.innerHTML = "";
  }

  for (let i = 0; i < productList.length; i++) {
    coles.innerHTML += `
            <div class="bookmark-row mb-3 p-3 d-flex justify-content-between align-items-center">
              <div>
                <div class="fw-semibold">${productList[i].name}</div>
              </div>
              <div class="d-flex gap-2">
                <a href=${productList[i].site} target="_blank" class="btn btn-primary btn-sm">Visit</a>
                <button class="btn btn-warning btn-sm" onclick="updateProducts(event, ${i})">Edit</button>
                <button class="btn btn-info btn-sm d-none" onclick="editProducts(event, ${i})">Update</button>
                <button class="btn btn-danger btn-sm" onclick="deleteProduct(${i})">Delete</button>
              </div>
            </div>
          `;
  }
}

// Event Listeners
names.addEventListener("input", () => valditeteInputs(names));
site.addEventListener("input", () => valditeteInputs(site));

subm.addEventListener("click", (e) => {
  e.preventDefault();
  valditeteInputs(names);
  valditeteInputs(site);

  if (
    names.classList.contains("is-valid") &&
    site.classList.contains("is-valid")
  ) {
    addProducts();
    formMessage.classList.add("d-none");
  } else {
    formMessage.textContent = "❌ Please fix the errors before submitting!";
    formMessage.classList.remove("d-none"); // إظهار الرسالة
  }
});
searchbox.addEventListener("input", searchProducts);
