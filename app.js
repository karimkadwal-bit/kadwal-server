const API = "https://kadwal-server.onrender.com";

function openCustomerChat(customer) {

  selectedCustomer = customer;

  window.lastSellerChatKey = "";

  loadSellerMessages();

}

// Signup
async function signup() {

  const email =
    document.getElementById("email").value;

  const password =
    document.getElementById("password").value;

  const res = await fetch(API + "/signup", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      email,
      password
    })
  });

  const data = await res.text();

  alert(data);

}

// Login
async function login() {

  const email =
    document.getElementById("email").value;

  const password =
    document.getElementById("password").value;

  const res = await fetch(API + "/login", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      email,
      password
    })
  });

  const data =
  await res.json();

alert(data.message);

  if(data.message === "Login Successful"){

localStorage.setItem("customerName", email);
  }

if (data.isAdmin) {

  document.getElementById(
    "adminPanel"
  ).style.display = "block";

  loadUsers();

  loadDashboard();
}

}

// Add Product
async function addProduct() {

  const productName =
    document.getElementById("productName").value;

  const productPrice =
    document.getElementById("productPrice").value;

  const productStock =
    document.getElementById("productStock").value;
  
  const productCategory =
    document.getElementById("productCategory").value;
  
  const imageFile =
    document.getElementById("productImage").files[0];
  
  const formData =
    new FormData();

  formData.append(
    "image",
    imageFile
  );
  
  alert("Image Upload Started");
  
  const uploadRes =
    await fetch(
      API + "/upload-image",
      {
        method: "POST",
        body: formData
      }
    );

  const uploadData =
    await uploadRes.json();
    
  alert("Image Uploaded");
  
    const productImage = uploadData.isBase64 ? uploadData.imageUrl : (API + uploadData.imageUrl);

  
  const res = await fetch(
    API + "/add-product",
    {
      method: "POST",
      headers: {
        "Content-Type":
        "application/json"
      },
      body: JSON.stringify({
        productName,
        productPrice,
        productCategory,
        productImage,
        stock: productStock,
        sellerEmail:
          localStorage.getItem("sellerEmail")
      })
    }
  );

  const data =
    await res.text();

  alert(data);

  loadProducts();

}


// Delete Product
async function deleteProduct(id) {

  const res = await fetch(
    API + "/delete-product/" + id,
    {
      method: "DELETE"
    }
  );

  const data =
    await res.text();

  alert(data);

  loadProducts();

}

// Edit Product
async function editProduct(id) {

  const productName =
    prompt("New Product Name");

  if (!productName) return;

  const productPrice =
    prompt("New Product Price");

  if (!productPrice) return;

  const productImage =
    prompt("New Product Image URL");

  if (!productImage) return;

  const res = await fetch(
    API + "/edit-product/" + id,
    {
      method: "PUT",
      headers: {
        "Content-Type":
        "application/json"
      },
      body: JSON.stringify({
        productName,
        productPrice,
        productImage
      })
    }
  );

  const data =
    await res.text();

  alert(data);

  loadProducts();

}

// Add To Cart
async function addToCart(product) {

  const res = await fetch(
    API + "/add-to-cart",
    {
      method: "POST",
      headers: {
        "Content-Type":
        "application/json"
      },
      body: JSON.stringify({
        productId: product._id,
        productName: product.productName,
        productPrice: product.productPrice,
        productImage: product.productImage,
        sellerEmail: product.sellerEmail
      })
    }
  );

  const data =
    await res.text();

  alert(data);

  loadCart();

}

// Add To Wishlist
async function addToWishlist(product) {

  const res = await fetch(
    API + "/add-to-wishlist",
    {
      method: "POST",

      headers: {
        "Content-Type":
          "application/json"
      },

      body: JSON.stringify({
        productId: product._id,
        productName: product.productName,
        productPrice: product.productPrice,
        productCategory: product.productCategory,
        productImage: product.productImage
      })

    }
  );

  const data =
    await res.text();

  alert(data);
loadWishlist();
      }

// Rate Product
async function rateProduct(id) {

  const rating =
    document.getElementById(
      `rating-${id}`
    ).value;

  const res = await fetch(
    API + "/rate-product/" + id,
    {
      method: "POST",
      headers: {
        "Content-Type":
        "application/json"
      },
      body: JSON.stringify({
        rating
      })
    }
  );

  const data =
    await res.text();

  alert(data);

  loadProducts();

}

// Add Review
async function addReview(id) {

  alert("Review Button Clicked");

  const review =
    document.getElementById(
      `review-${id}`
    ).value;

  const res = await fetch(
    API + "/add-review/" + id,
    {
      method: "POST",
      headers: {
        "Content-Type":
        "application/json"
      },
      body: JSON.stringify({
        review
      })
    }
  );

  const data =
    await res.text();

  alert(data);

  loadProducts();

}

// Update Order Status
async function updateOrderStatus(id) {

  const status =
    document.getElementById(
      `status-${id}`
    ).value;

  const res = await fetch(
    API + "/update-order-status/" + id,
    {
      method: "PUT",

      headers: {
        "Content-Type":
        "application/json"
      },

      body: JSON.stringify({
        status
      })

    }
  );

  const data =
    await res.text();

  alert(data);

  loadOrders();

}
// Remove From Cart
async function removeFromCart(id) {

  const res = await fetch(
    API + "/remove-from-cart/" + id,
    {
      method: "DELETE"
    }
  );

  const data =
    await res.text();

  alert(data);

  loadCart();

}
async function removeFromWishlist(id) {

  const res = await fetch(
    API + "/remove-from-wishlist/" + id,
    {
      method: "DELETE"
    }
  );

  const data =
    await res.text();

  alert(data);

  loadWishlist();

      }
// Load Cart
async function loadCart() {

  const res =
    await fetch(API + "/cart");

  const cartItems =
    await res.json();

  const cartList =
    document.getElementById("cartList");

  if (!cartList) return;

  cartList.innerHTML = "";
let total = 0;
  cartItems.forEach(item => {
total += Number(item.productPrice);
    cartList.innerHTML += `

    <div class="product-card">

      <img
      src="${item.productImage}"
      style="
      width:100%;
      max-height:200px;
      object-fit:cover;
      border-radius:10px;
      ">

      <h3>${item.productName}</h3>

      <p>
      Price: $${item.productPrice}
      </p>
      
      <p>
Quantity:
${item.quantity || 1}
</p>

<button
onclick="increaseQuantity('${item._id}')">
➕
</button>

<button
onclick="decreaseQuantity('${item._id}')">
➖
</button>

      <button
      onclick="removeFromCart('${item._id}')">
      Remove From Cart
      </button>

    </div>

    `;

  });

document.getElementById(
  "totalPrice"
).innerText =
  "Total: $" + total;
}
// Load Products
async function loadProducts() {

  const res =
    await fetch(API + "/products");

  const products =
    await res.json();

  const productsList =
    document.getElementById(
      "productsList"
    );

  productsList.innerHTML = "";

  for (const product of products) {

    console.log(product.sellerEmail);

    const statusRes = await fetch(
  API + "/seller-status/" + product.sellerEmail
);

const sellerStatus = await statusRes.json();

    productsList.innerHTML += `

    <div
class="product-card"
data-category="${product.productCategory}">

      <img
      src="${product.productImage}"
      
      alt="${product.productName}"
      style="
      width:100%;
      max-height:250px;
      object-fit:cover;
      border-radius:10px;
      ">

      <h3>
      ${product.productName}
      </h3>
      
      <p>
${sellerStatus.online
? "🟢 Seller Online"
: "⚪ Last Seen: " + new Date(sellerStatus.lastSeen).toLocaleString()}
</p>
      
<p>
Category:
${product.productCategory}
</p>

      <p>
      Price:
      $${product.productPrice}
      </p>
      <p>
      
<p>
Stock:
${product.stock}
</p>

${product.stock === 0 ?

`<p style="color:red;">
❌ Out Of Stock
</p>`

:

product.stock <= 5 ?

`<p style="color:orange;">
⚠️ Only ${product.stock} Left
</p>`

:

`<p style="color:green;">
✅ In Stock
</p>`

}

 <p>
 Reviews:
 ${product.reviews ?
 product.reviews.join(",")
 : ""}
 </p>
     
      <p>
Rating:
${product.rating || 0} ⭐
</p>

<select
id="rating-${product._id}">
  <option value="1">⭐</option>
  <option value="2">⭐⭐</option>
  <option value="3">⭐⭐⭐</option>
  <option value="4">⭐⭐⭐⭐</option>
  <option value="5">⭐⭐⭐⭐⭐</option>
</select>

<button
onclick="rateProduct('${product._id}')">
Rate
</button>

<input
id="review-${product._id}"
placeholder="Write Review">

<button
onclick="addReview('${product._id}')">
Add Review
</button>

      ${product.stock > 0 ? `

<button
onclick='addToCart(${JSON.stringify(product)})'>
Add To Cart
</button>

` : `

<button disabled>
Out Of Stock
</button>

`}

      <button
onclick='addToWishlist(${JSON.stringify(product)})'>
❤️ Wishlist
</button>

<button
onclick="openChat('${product.sellerEmail}')">
💬 Chat With Seller
</button>

      <button
      onclick="editProduct('${product._id}')">
      Edit Product
      </button>

      <button
      onclick="deleteProduct('${product._id}')">
      Delete Product
      </button>

    </div>

    `;

  }

}
let currentSeller = "";

function openChat(email){

currentSeller = email;

  document.getElementById("customerChatBox").scrollIntoView({
    behavior: "smooth"
  });

loadCustomerChat();

}
let selectedCustomer = "";
function openCustomerChat(customer){

selectedCustomer = customer;

loadSellerMessages();

}
// Checkout
async function checkout() {

  const customerName =
    document.getElementById(
      "customerName"
    ).value;

  const customerPhone =
    document.getElementById(
      "customerPhone"
    ).value;

  const customerAddress =
    document.getElementById(
      "customerAddress"
    ).value;

  const customerCity =
    document.getElementById(
      "customerCity"
    ).value;

  const res = await fetch(
    API + "/checkout",
    {
      method: "POST",

      headers: {
        "Content-Type":
        "application/json"
      },

      body: JSON.stringify({

        customerName,
        customerPhone,
        customerAddress,
        customerCity

      })

    }
  );

  const data =
    await res.text();

  alert(data);

  loadCart();

}
async function payWithStripe() {

  alert("Pay Button Clicked");

  const res = await fetch(
    API + "/create-checkout-session",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({

        productName: "Kadwal Marketplace Order",

        productPrice:
        document
          .getElementById("totalPrice")
          .innerText
          .replace("Total: $","")

      })
    }
  );
  
alert(res.status);
  
  const data =
    await res.json();

  window.location.href =
    data.url;

      }
// Load Orders
async function loadOrders() {

  const res =
    await fetch(API + "/orders");

  const orders =
    await res.json();

  const ordersList =
    document.getElementById("ordersList");

  if (!ordersList) return;

  ordersList.innerHTML = "";

  orders.forEach(order => {

    ordersList.innerHTML += `

    <div class="product-card">

      <img
      src="${order.productImage}"
      style="
      width:100%;
      max-height:200px;
      object-fit:cover;
      border-radius:10px;
      ">

      <h3>${order.productName}</h3>

      <p>
      Price: $${order.productPrice}
      </p>
<p>
Customer:
${order.customerName || "N/A"}
</p>

<p>
Phone:
${order.customerPhone || "N/A"}
</p>

<p>
Address:
${order.customerAddress || "N/A"}
</p>

<p>
City:
${order.customerCity || "N/A"}
</p>


  <p>

${order.status === "Pending" ?

`🟡 Pending`

:

order.status === "Processing" ?

`🔵 Processing`

:

order.status === "Shipped" ?

`🚚 Shipped`

:

order.status === "Delivered" ?

`✅ Delivered`

:

order.status === "Cancelled" ?

`❌ Cancelled`

:

order.status

}

</p>

<select
id="status-${order._id}">

  <option value="Pending">
    🟡 Pending
  </option>

  <option value="Processing">
    🔵 Processing
  </option>

  <option value="Shipped">
    🚚 Shipped
  </option>

  <option value="Delivered">
    ✅ Delivered
  </option>

  <option value="Cancelled">
    ❌ Cancelled
  </option>

</select>

<button
onclick="updateOrderStatus('${order._id}')">
Update Status
</button>
</div>

`;

  });

}

// Load Wishlist
async function loadWishlist() {

  const res =
    await fetch(API + "/wishlist");

  const wishlist =
    await res.json();

  const wishlistList =
    document.getElementById(
      "wishlistList"
    );

  if (!wishlistList) return;

  wishlistList.innerHTML = "";

  wishlist.forEach(item => {

    wishlistList.innerHTML += `

    <div class="product-card">

      <img
      src="${item.productImage}"
      style="
      width:100%;
      max-height:200px;
      object-fit:cover;
      border-radius:10px;
      ">

      <h3>
      ${item.productName}
      </h3>

      <p>
      Price:
      $${item.productPrice}
      </p>
      
      <button
onclick="removeFromWishlist('${item._id}')">
Remove Wishlist
</button>

    </div>

    `;

  });

}

// Load Users
async function loadUsers() {

  alert("Loading Users");
  
  const res =
    await fetch(API + "/users");

  const users =
    await res.json();

  const usersList =
    document.getElementById(
      "usersList"
    );

  if (!usersList) return;

  usersList.innerHTML = "";

  users.forEach(user => {

    usersList.innerHTML += `

    <div class="product-card">

      <h3>
      ${user.email}
      </h3>

      <button
      onclick="deleteUser('${user._id}')">
      Delete User
      </button>

    </div>

    `;

  });

}

// Delete User
async function deleteUser(id) {

  const res = await fetch(
    API + "/delete-user/" + id,
    {
      method: "DELETE"
    }
  );

  const data =
    await res.text();

  alert(data);

  loadUsers();

}

// Search Products
async function searchProducts() {

  const search =
    document.getElementById(
      "searchInput"
    ).value.toLowerCase();

  const cards =
    document.querySelectorAll(
      ".product-card"
    );

  cards.forEach(card => {

    const name =
      card.querySelector("h3")
      .innerText
      .toLowerCase();

    if (
      name.includes(search)
    ) {

      card.style.display =
        "block";

    } else {

      card.style.display =
        "none";

    }

  });

}
function filterProducts() {


const selected =
document.getElementById(
"filterCategory"
).value;


const cards =
document.querySelectorAll(
".product-card"
);


cards.forEach(card => {


const category =
  card.getAttribute(
    "data-category"
  );

if (
  selected === "All" ||
  category === selected
) {

  card.style.display =
    "block";

} else {

  card.style.display =
    "none";

}



});


}

async function loadDashboard() {

  const res =
    await fetch(
      API + "/dashboard-stats"
    );

  const data =
    await res.json();

  document.getElementById(
    "usersCard"
  ).innerText =
    data.totalUsers;

  document.getElementById(
    "productsCard"
  ).innerText =
    data.totalProducts;

  document.getElementById(
    "ordersCard"
  ).innerText =
    data.totalOrders;

  document.getElementById(
    "revenueCard"
  ).innerText =
    "$" + data.revenue;

}

async function loadNotifications() {

  const res =
    await fetch(
      API + "/notifications"
    );

  const data =
    await res.json();

  const notifications =
    document.getElementById(
      "notifications"
    );
notifications.innerHTML = "";
  
  notifications.innerHTML += `
  <p>
  🛒 Total Orders:
  ${data.totalOrders}
  </p>
`;

  data.lowStock.forEach(
    product => {

      notifications.innerHTML += `
        <p>
        ⚠️ ${product.productName}
        Only ${product.stock}
        Left
        </p>
      `;

    }
  );

}
async function increaseQuantity(id) {

  await fetch(
    API + "/increase-quantity/" + id,
    {
      method: "PUT"
    }
  );

  loadCart();

}

async function decreaseQuantity(id) {

  await fetch(
    API + "/decrease-quantity/" + id,
    {
      method: "PUT"
    }
  );

  loadCart();

}

async function loadTopProducts() {

  const res =
    await fetch(
      API + "/top-products"
    );

  const products =
    await res.json();

  const topProducts =
    document.getElementById(
      "topProducts"
    );

  topProducts.innerHTML = "";

  products.forEach(
    product => {

      topProducts.innerHTML += `
        <p>
        🏆 ${product[0]}
        — ${product[1]} Sales
        </p>
      `;

    }
  );

}
async function loadSalesChart() {

  const res =
    await fetch(
      API + "/sales-chart"
    );

  const data =
    await res.json();

  const labels =
    Object.keys(data);

  const values =
    Object.values(data);

  const ctx =
    document
      .getElementById(
        "salesChart"
      )
      .getContext("2d");

  new Chart(ctx, {

    type: "bar",

    data: {

      labels,

      datasets: [

        {

          label:
          "Sales Revenue",

          data: values

        }

      ]

    }

  });

}

// Send Chat Message
async function sendMessage() {

  const message =
    document.getElementById(
      "chatInput"
    ).value;

  if (!message) {

    alert("Enter Message");

    return;

  }

  const res =
    await fetch(
      API + "/send-message",
      {

        method: "POST",

        headers: {
          "Content-Type":
          "application/json"
        },

        body: JSON.stringify({

          sender: "Buyer",

          receiver: "Seller",

          productId: "123",

          message

     })

      }
    );

  const data =
    await res.text();

  alert(data);
  
document.getElementById(
  "chatInput"
).value = "";

loadChat();

}
  // Load Chat
async function loadChat() {

  const res =
    await fetch(
      API + "/chat/123"
    );

  const chats =
    await res.json();

  const chatBox =
    document.getElementById(
      "chatMessages"
    );

  chatBox.innerHTML = "";

  chats.forEach(chat => {

    chatBox.innerHTML += `

      <p>
      💬 ${chat.message}
      </p>

    `;

  });

}
async function sellerSignup() {

  const name = document.getElementById("sellerName").value;

  const email = document.getElementById("sellerEmailSignup").value;

  const password = document.getElementById("sellerPasswordSignup").value;

  const phone = document.getElementById("sellerPhone").value;

  const address = document.getElementById("sellerAddress").value;

  const res = await fetch(API + "/seller-signup", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      name,
      email,
      password,
      phone,
      address
    })
  });

  const data = await res.text();

  alert(data);

    }
async function sellerLogin() {

  const email =
    document.getElementById("sellerEmail").value;

  const password =
    document.getElementById("sellerPassword").value;

  try {

    const res = await fetch(
      API + "/seller-login",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          email,
          password
        })
      }
    );

    const data = await res.json();

    alert(data.message);

    if (data.message === "Login Success") {

      localStorage.setItem(
        "sellerEmail",
        data.seller.email
      );

      document.getElementById(
        "sellerDashboard"
      ).style.display = "block";

      document.getElementById(
        "sellerName"
      ).innerText =
        "Seller: " + data.seller.name;

      document.getElementById(
        "sellerEmailView"
      ).innerText =
        "Email: " + data.seller.email;

      loadSellerProducts();
loadSellerOrders();
      loadSellerSalesChart();
      loadSellerNotifications();
      loadSellerWallet();
      loadSellerTransactions();
      loadSellerAnalytics();
      loadLowStockProducts();
      loadSellerChat();
      loadSellerReviews();

// setInterval(loadSellerChat, 2000);

     loadSellerMessages();

setInterval(loadSellerMessages, 2000);

setInterval(checkNewMessages,2000);

   loadCustomerList();

     setInterval(() => {
   loadCustomerList();

  if(selectedCustomer){        loadSellerMessages();
   }
         
}, 2000);

      }

  } catch (error) {

    console.log(error);
    
    alert(error.message);

  }

}
loadProducts();
loadCart();
loadOrders();
loadWishlist();
loadDashboard();
loadTopProducts();
loadNotifications();
loadSalesChart();
loadChat();

setInterval(loadChat, 2000);

async function deleteProduct(id) {

  if (!confirm("Delete this product?")) return;

  const res = await fetch(API + "/delete-product/" + id, {
    method: "DELETE"
  });

  const data = await res.text();

  alert(data);

  loadSellerProducts();
}

async function loadSellerProducts() {

  const email = localStorage.getItem("sellerEmail");

  const res = await fetch(API + "/seller-products/" + email);

  const products = await res.json();

  document.getElementById("sellerProducts").innerHTML = "";

  products.forEach(product => {

    document.getElementById("sellerProducts").innerHTML += `
      <div>
        <p>${product.productName} - $${product.productPrice}</p>

        <button onclick="editProduct('${product._id}')">
Edit
</button>

        <button onclick="deleteProduct('${product._id}')">
          Delete
        </button>
      </div>
    `;
  });
document.getElementById("sellerTotalProducts").innerText =
"Products: " + products.length;

const totalSales =
products.reduce(
  (sum, p) => sum + Number(p.productPrice),
  0
);

document.getElementById("sellerTotalSales").innerText =
"Sales: $" + totalSales;

const avgRating =
products.length
? (
products.reduce(
(sum, p) => sum + (p.rating || 0),
0
) / products.length
).toFixed(1)
: 0;

document.getElementById("sellerAverageRating").innerText =
"Rating: ⭐" + avgRating;
}
async function editProduct(id) {

  const productName = prompt("New Product Name");

  const productPrice = prompt("New Product Price");

  const productCategory = prompt("New Category");

  const stock = prompt("New Stock");

  const res = await fetch(API + "/edit-product/" + id, {

    method: "PUT",

    headers: {
      "Content-Type": "application/json"
    },

    body: JSON.stringify({

      productName,
      productPrice,
      productCategory,
      stock

    })

  });

  const data = await res.text();

  alert(data);

  loadSellerProducts();

      }
async function loadSellerOrders() {

  const email = localStorage.getItem("sellerEmail");

  const res = await fetch(API + "/seller-orders/" + email);

  const orders = await res.json();

  document.getElementById("sellerOrders").innerHTML = "";

  orders.forEach(order => {
    
    document.getElementById("sellerOrders").innerHTML += `

<div>

<p>${order.productName}</p>

<p>Customer: ${order.customerName}</p>

<p>Status: ${order.status}</p>

<select id="status-${order._id}">

<option>Pending</option>

<option>Processing</option>

<option>Shipped</option>

<option>Delivered</option>

<option>Cancelled</option>

</select>

<button onclick="updateSellerOrder('${order._id}')">
Update
</button>

</div>

`;

    document.getElementById("sellerOrders").innerHTML += `
      <div>

        <p>${order.productName}</p>

        <p>Customer: ${order.customerName}</p>

        <p>Status: ${order.status}</p>

      </div>
    `;

  });
document.getElementById("sellerTotalOrders").innerText =
"Orders: " + orders.length;
    }
async function updateSellerOrder(id) {

  const status =
    document.getElementById(
      "status-" + id
    ).value;

  const res = await fetch(
    API + "/update-order-status/" + id,
    {

      method: "PUT",

      headers: {
        "Content-Type": "application/json"
      },

      body: JSON.stringify({
        status
      })

    }
  );

  const data = await res.text();

  alert(data);

  loadSellerOrders();

}
async function loadSellerSalesChart() {

  const email = localStorage.getItem("sellerEmail");

  const res = await fetch(
    API + "/seller-sales-chart/" + email
  );

  const data = await res.json();

  const ctx = document
    .getElementById("sellerSalesChart")
    .getContext("2d");

  new Chart(ctx, {

    type: "bar",

    data: {

      labels: data.labels,

      datasets: [

        {

          label: "Product Prices",

          data: data.values

        }

      ]

    }

  });

    }
async function loadSellerNotifications() {

  const email =
    localStorage.getItem("sellerEmail");

  const res = await fetch(
    API + "/seller-notifications/" + email
  );

  const notifications = await res.json();

  const box =
    document.getElementById(
      "sellerNotifications"
    );

  box.innerHTML = "";

  if (notifications.length === 0) {

    box.innerHTML =
      "<p>No Notifications</p>";

    return;

  }

  notifications.forEach(n => {

  box.innerHTML += `

    <div class="notification-card">

      <p>
        🔔 ${n.message || ""}
      </p>

      <small>
        ${n.createdAt
          ? new Date(n.createdAt).toLocaleString()
          : ""}
      </small>

    </div>

  `;

});

}
async function loadSellerWallet() {

  const email = localStorage.getItem("sellerEmail");

  const res = await fetch(
    API + "/seller-wallet/" + email
  );

  const data = await res.json();

  document.getElementById("sellerWallet").innerText =
    "$" + data.available;

  document.getElementById("sellerPending").innerText =
    "$" + data.pending;

}
function withdrawMoney() {

  alert("Withdraw System Coming Soon");

}
async function loadSellerTransactions() {

  const email = localStorage.getItem("sellerEmail");

  const res = await fetch(
    API + "/seller-transactions/" + email
  );

  const orders = await res.json();

  const box = document.getElementById("sellerTransactions");

  box.innerHTML = "";

  if (orders.length === 0) {

    box.innerHTML = "<p>No Transactions</p>";

    return;

  }

  orders.forEach(order => {

    box.innerHTML += `
      <div style="border-bottom:1px solid #ddd;padding:10px;">
        <b>${order.productName}</b><br>
        Customer: ${order.customerName}<br>
        Amount: $${order.productPrice}<br>
        Status: ${order.status}
      </div>
    `;

  });

            }
async function loadSellerAnalytics() {

  const email =
    localStorage.getItem("sellerEmail");

  const res = await fetch(
    API + "/seller-analytics/" + email
  );

  const data = await res.json();

  document.getElementById("todaySales").innerText =
    "$" + data.today;

  document.getElementById("weekSales").innerText =
    "$" + data.week;

  document.getElementById("monthSales").innerText =
    "$" + data.month;

  document.getElementById("yearSales").innerText =
    "$" + data.year;

}
async function loadLowStockProducts() {

  const email =
    localStorage.getItem("sellerEmail");

  const res = await fetch(
    API + "/seller-low-stock/" + email
  );

  const products = await res.json();

  const box =
    document.getElementById("lowStockProducts");

  box.innerHTML = "";

  if (products.length === 0) {

    box.innerHTML =
      "<p>✅ All Products In Stock</p>";

    return;

  }

  products.forEach(product => {

    box.innerHTML += `
      <p>
      ⚠️ ${product.productName}
      (${product.stock} Left)
      </p>
    `;

  });

    }
async function loadSellerChat() {

  const email = localStorage.getItem("sellerEmail");

  const res = await fetch(
    API + "/seller-chat/" + email
  );

  const chats = await res.json();

  const box =
    document.getElementById("sellerChatBox");

 box.innerHTML = "";

  chats.forEach(chat => {

    box.innerHTML += `
      <p>
      <b>${chat.customerName}</b>:
      ${chat.message}
      </p>
    `;

  });

}
async function sendSellerReply() {

  if(!selectedCustomer){

  alert("Please select a customer first.");

  return;

  }

  const email = localStorage.getItem("sellerEmail");

  const message =
    document.getElementById("sellerReply").value;

  const formData = new FormData();

formData.append("sellerEmail", email);
formData.append("customerName", selectedCustomer);
formData.append("sender", "Seller");
formData.append("message", message);

const image =
document.getElementById("sellerChatImage").files[0];

if(image){

    formData.append("image", image);

}
  if(window.sellerRecordedVoice){

    formData.append(
        "voice",
        window.sellerRecordedVoice,
        "sellerVoice.webm"
    );

  }

await fetch(API + "/send-chat", {

    method: "POST",

    body: formData

});

  document.getElementById("sellerReply").value = "";

  loadSellerMessages();

loadCustomerChat();

      }
async function sendCustomerMessage(){

  if(!currentSeller){

  alert("Please click 'Chat With Seller' first.");

  return;

        }

const customerName =
localStorage.getItem("customerName");

const message =
document.getElementById("customerMessage").value;

  const imageFile =
document.getElementById("chatImage").files[0];

const formData = new FormData();

formData.append("sellerEmail", currentSeller);
formData.append("customerName", customerName);
formData.append("sender", "Customer");
formData.append("message", message);

const image =
document.getElementById("chatImage").files[0];

if(image){
    formData.append("image", image);
}

if(window.recordedVoice){
    formData.append(
        "voice",
        window.recordedVoice,
        "voice.webm"
    );
}

await fetch(API + "/send-chat",{

    method:"POST",

    body:formData

});

document.getElementById("customerMessage").value="";

loadCustomerChat();

  }
async function loadCustomerChat(){

  const customerName = localStorage.getItem("customerName");

const res = await fetch(
  API + "/customer-chat/" +
  currentSeller + "/" +
  customerName
);

  const chats = await res.json();

  await fetch(API + "/mark-seen", {

  method: "PUT",

  headers: {
    "Content-Type": "application/json"
  },

  body: JSON.stringify({

    sellerEmail: currentSeller,

    customerName: customerName

  })

});

  console.log(chats);

  console.log(localStorage.getItem("customerName"));

  document.getElementById("customerChatBox").innerHTML = "";
  
  const filteredChats = chats.filter(chat =>
  chat.customerName === customerName
);

  filteredChats.forEach(chat=>{

    if(chat.sender==="Customer"){

document.getElementById("customerChatBox").innerHTML+=`

<div class="customer-message">

${chat.message}

${chat.image ? `<br><img src="${API + chat.image}" style="max-width:200px;border-radius:10px;">` : ""}

${chat.voice ? `
<br>
<audio controls>
<source src="${API + chat.voice}" type="audio/webm">
</audio>
` : ""}

<br>

<small>
${new Date(chat.createdAt).toLocaleString()}
</small>

</div>

`;

}else{

document.getElementById("customerChatBox").innerHTML+=`

<div class="seller-message">

${chat.message}

${chat.image ? `<br><img src="${API + chat.image}" style="max-width:200px;border-radius:10px;">` : ""}

${chat.voice ? `
<br>
<audio controls>
<source src="${API + chat.voice}" type="audio/webm">
</audio>
` : ""}

<br>

<small>
${new Date(chat.createdAt).toLocaleString()}
</small>

</div>

`;

    }
    
  });

      }

async function loadSellerMessages(){

  const email = localStorage.getItem("sellerEmail");

  const res = await fetch(API + "/seller-chat/" + email);

  const chats = await res.json();

  const filteredChats = chats.filter(chat =>
    chat.customerName === selectedCustomer
  );

  if (!selectedCustomer) {
    document.getElementById("sellerMessages").innerHTML = "";
    return;
  }

  const chatKey =
    selectedCustomer + ":" + filteredChats.length;

  if (chatKey === window.lastSellerChatKey) {
    return;
  }

  window.lastSellerChatKey = chatKey;

  const box =
    document.getElementById("sellerMessages");

  box.innerHTML = "";

  filteredChats.forEach(chat => {

    box.innerHTML += `

      <div class="chat-card">

        <b>${chat.customerName}</b><br>

        ${chat.message || ""}

        ${chat.image ? `
          <br>
          <img src="${API + chat.image}"
          style="
          width:150px;
          height:150px;
          object-fit:cover;
          border-radius:10px;
          margin-top:5px;
          ">
        ` : ""}

        ${chat.voice ? `
          <br>
          <audio controls>
            <source src="${API + chat.voice}" type="audio/webm">
          </audio>
        ` : ""}

        <br>

        <small>
          ${new Date(chat.createdAt).toLocaleString()}

          ${chat.sender === "Seller"
            ? (chat.seen ? " ✔✔ Seen" : " ✔ Sent")
            : ""}
        </small>

      </div>

    `;

  });

}
async function checkNewMessages(){

  const email = localStorage.getItem("sellerEmail");

  const res = await fetch(API + "/seller-chat/" + email);

  const chats = await res.json();

  const newMessages = chats.filter(chat => chat.sender==="Customer");

  if(newMessages.length>0){

    document.getElementById("newMessageNotification").innerText =
    "🔔 You have " + newMessages.length + " New Messages";

  }else{

    document.getElementById("newMessageNotification").innerText =
    "No New Messages";

  }

}
async function loadCustomerList(){

  const email = localStorage.getItem("sellerEmail");

  const res = await fetch(API + "/seller-chat/" + email);

  const chats = await res.json();

  const uniqueCustomers = [
  ...new Set(
    chats
      .filter(chat => chat.customerName && chat.customerName !== "Seller")
      .map(chat => chat.customerName)
  )
];
  
let newHTML = "";
  
  uniqueCustomers.forEach(customer => {

  newHTML += `
    <button onclick="openCustomerChat('${customer}')">
      ${customer}
    </button>
  `;

});
  const currentHTML =
document.getElementById("customerList").innerHTML;

if (currentHTML === newHTML) return;

document.getElementById("customerList").innerHTML = newHTML;

}

async function sellerLogout() {

  const email = localStorage.getItem("sellerEmail");

  await fetch(API + "/seller-logout", {

    method: "POST",

    headers: {
      "Content-Type": "application/json"
    },

    body: JSON.stringify({
      email
    })

  });

  localStorage.removeItem("sellerEmail");

  location.reload();

}
let mediaRecorder;
let audioChunks = [];

async function startRecording() {

  const stream = await navigator.mediaDevices.getUserMedia({
    audio: true
  });

  mediaRecorder = new MediaRecorder(stream);

  audioChunks = [];

  mediaRecorder.ondataavailable = e => {
    audioChunks.push(e.data);
  };

  mediaRecorder.onstop = () => {

    const audioBlob = new Blob(audioChunks, {
      type: "audio/webm"
    });
    
window.recordedVoice = audioBlob;
    
    const audioURL = URL.createObjectURL(audioBlob);

    const player =
      document.getElementById("voicePreview");

    player.src = audioURL;

    player.style.display = "block";

  };

  mediaRecorder.start();

  setTimeout(() => {

    mediaRecorder.stop();

  }, 10000);

      }
let sellerRecorder;
let sellerChunks = [];

async function startSellerRecording() {

  const stream = await navigator.mediaDevices.getUserMedia({
    audio: true
  });

  sellerRecorder = new MediaRecorder(stream);

  sellerChunks = [];

  sellerRecorder.ondataavailable = e => {
    sellerChunks.push(e.data);
  };

  sellerRecorder.onstop = () => {

    const audioBlob = new Blob(sellerChunks, {
      type: "audio/webm"
    });

    window.sellerRecordedVoice = audioBlob;

    const audioURL = URL.createObjectURL(audioBlob);

    const player =
      document.getElementById("sellerVoicePreview");

    player.src = audioURL;

    player.style.display = "block";

  };

  sellerRecorder.start();

  setTimeout(() => {

    sellerRecorder.stop();

  }, 10000);

}
async function submitSellerReview() {

  const sellerEmail = currentSeller;

  const customerName =
    localStorage.getItem("customerName");

  const rating =
    document.getElementById("sellerRating").value;

  const comment =
    document.getElementById("sellerReview").value.trim();

  if (!sellerEmail) {
    alert("Seller not selected.");
    return;
  }

  if (!customerName) {
    alert("Please login first.");
    return;
  }

  if (!comment) {
    alert("Please write a review.");
    return;
  }

  try {

    const res = await fetch(API + "/add-review", {

      method: "POST",

      headers: {
        "Content-Type": "application/json"
      },

      body: JSON.stringify({

        sellerEmail,
        customerName,
        rating: Number(rating),
        comment

      })

    });

    const data = await res.text();

    document.getElementById("reviewMessage").innerText = data;

    if (res.ok) {

      document.getElementById("sellerReview").value = "";

      document.getElementById("sellerRating").value = "5";

    }

  } catch (error) {

    console.log(error);

    document.getElementById("reviewMessage").innerText =
      "Failed to submit review.";

  }

    }
async function loadSellerReviews() {

  const email =
    localStorage.getItem("sellerEmail");

  if (!email) return;

  try {

    const res =
      await fetch(API + "/seller-reviews/" + email);

    const reviews =
      await res.json();

    const box =
      document.getElementById("sellerReviews");

    if (!box) return;

    if (!reviews.length) {

      box.innerHTML =
        "<p>No Reviews Yet</p>";

      document.getElementById(
        "sellerTotalReviews"
      ).innerText = "0";

      document.getElementById(
        "sellerAverageRating"
      ).innerText = "0";

      return;
    }

    const total =
      reviews.reduce(
        (sum, review) =>
          sum + Number(review.rating),
        0
      );

    const average =
      (total / reviews.length).toFixed(1);

    document.getElementById(
      "sellerAverageRating"
    ).innerText = "⭐ " + average;

    document.getElementById(
      "sellerTotalReviews"
    ).innerText =
      reviews.length;

    box.innerHTML = "";

    reviews.forEach(review => {

      box.innerHTML += `

        <div class="review-card">

          <b>${review.customerName}</b>

          <p>
            ${"⭐".repeat(Number(review.rating))}
          </p>

          <p>
            ${review.comment || ""}
          </p>

          <small>
            ${new Date(
              review.createdAt
            ).toLocaleString()}
          </small>

        </div>

      `;

    });

  } catch (error) {

    console.log(
      "Reviews Error:",
      error
    );

  }

      }
// ================= 7% COMMISSION & HESABPAY CHECKOUT =================

async function startPayment() {
  const method = document.getElementById("paymentMethod").value;
  const customerName = document.getElementById("customerName").value.trim();
  const customerPhone = document.getElementById("customerPhone").value.trim();
  const customerAddress = document.getElementById("customerAddress").value.trim();
  const customerCity = document.getElementById("customerCity").value.trim();
  const msgBox = document.getElementById("paymentMessage");

  if (!customerName || !customerPhone || !customerAddress || !customerCity) {
    alert("Please complete all checkout information.");
    return;
  }

  if (method === "cash") {
    await checkout();
    return;
  }

  if (method === "online") {
    const totalText = document.getElementById("totalPrice")?.innerText || "0";
    const totalPrice = Number(totalText.replace(/[^0-9.]/g, "")) || 0;

    if (totalPrice <= 0) {
      alert("Your shopping cart is empty!");
      return;
    }

    try {
      if (msgBox) msgBox.innerHTML = "Calculating 7% Kadwal Commission...";

      const orderRes = await fetch(API + "/create-commission-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          productName: "Cart Order (" + customerName + ")",
          productPrice: totalPrice,
          productImage: "",
          sellerEmail: localStorage.getItem("selectedSellerEmail") || "admin@kadwal.com",
          customerName,
          customerPhone,
          customerAddress,
          customerCity,
        }),
      });

      const orderData = await orderRes.json();
      if (!orderData.success) {
        alert("Could not create order");
        return;
      }

      const payRes = await fetch(API + "/pay-commission", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          orderId: orderData.orderId,
          commissionAmount: orderData.commissionAmount,
          productName: "Kadwal Marketplace Order",
        }),
      });

      const payData = await payRes.json();

      if (msgBox) {
        msgBox.innerHTML = `
          <div style="padding:12px; background:#1e293b; border-radius:8px; margin-top:10px; border:1px solid #3b82f6;">
            <p style="color:#4ade80; font-weight:bold;">✅ Order Registered!</p>
            <p>Total Price: <b>${orderData.totalPrice}</b></p>
            <p>Kadwal Commission (7%): <b>${orderData.commissionAmount}</b></p>
            <p>Pay Directly to Seller (93%): <b>${orderData.sellerAmount}</b></p>
            <p style="font-size:13px; color:#cbd5e1;">Please send the remaining ${orderData.sellerAmount} directly to the seller via HesabPay or Cash.</p>
          </div>
        `;
      }

      if (payData.paymentUrl) {
        window.location.href = payData.paymentUrl;
      } else {
        alert(payData.message || "7% Commission recorded! Pay remaining amount directly to seller.");
      }
    } catch (err) {
      console.error(err);
      alert("HesabPay Payment Error");
    }
  }
}
