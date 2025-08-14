const USERS = [
  { username: "admin123", password: "12345678", role: "admin", display: "Admin" },
  { username: "dikesh123", password: "12345678", role: "customer", display: "Dikesh" }
];
const MENU = [
  { id: 1, name: "Margherita Pizza", desc: "Classic Italian pizza with tomato, mozzarella, and basil.", img: "https://images.unsplash.com/photo-1600891964599-f61ba0e24092?auto=format&fit=crop&w=400&q=80", price: 7.99, best: true },
  { id: 2, name: "Spicy Chicken Wings", desc: "Crispy wings tossed in spicy sauce.", img: "https://www.recipetineats.com/tachyon/2019/01/Baked-Buffalo-Wings_0.jpg", price: 5.99, best: true },
  { id: 3, name: "Veggie Burger", desc: "Loaded with fresh veggies and creamy sauces.", img: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=400&q=80", price: 6.49, best: false },
  { id: 4, name: "Butter Chicken", desc: "Creamy tomato gravy with tender chicken.", img: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=400&q=80", price: 8.99, best: true },
  { id: 5, name: "Caesar Salad", desc: "Crisp lettuce, parmesan, crunchy croutons.", img: "https://olo-images-live.imgix.net/b8/b808b719f29e47f1b5dada98a72a890f.jpg?auto=format%2Ccompress&q=60&cs=tinysrgb&w=1200&h=800&fit=fill&fm=png32&bg=transparent&s=2dcef76a6eb44cbc842a651979603de5", price: 4.99, best: false },
  { id: 6, name: "Chocolate Lava Cake", desc: "Warm cake with a gooey chocolate center.", img: "https://eightforestlane.com/wp-content/uploads/2020/02/Chocolate-Lava-Cakes_SQ-1.jpg", price: 3.99, best: false },
  { 
    id: 7, 
    name: "Steamed Momo", 
    desc: "Soft dumplings filled with savory meat or vegetables, served with spicy dipping sauce.", 
    img: "https://christieathome.com/wp-content/uploads/2022/04/Chicken-Chow-Mein-13.jpg", 
    price: 4.99, 
    best: true 
  },
  { 
    id: 8, 
    name: "Chicken Chow Mein", 
    desc: "Stir-fried noodles with chicken, fresh vegetables, and savory seasoning.", 
    img: "https://c.ndtvimg.com/2023-03/fqpicf98_momos_625x300_15_March_23.jpg?im=FaceCrop,algorithm=dnn,width=1200,height=886", 
    price: 5.49, 
    best: false 
  }
];

const getOrders = () => JSON.parse(localStorage.getItem("orders") || "[]");
const setOrders = orders => localStorage.setItem("orders", JSON.stringify(orders));
const getCart = () => JSON.parse(localStorage.getItem("cart") || "{}");
const setCart = cart => localStorage.setItem("cart", JSON.stringify(cart));
const getNotifications = () => JSON.parse(localStorage.getItem("notifications") || "{}");
const setNotifications = notifs => localStorage.setItem("notifications", JSON.stringify(notifs));
let state = { user: null, page: "login" };

// SPA Routing
function render() {
  const root = document.getElementById("root");
  if (!state.user) {
    renderLogin(root);
    document.body.classList.remove('has-drawer');
    return;
  }
  if (state.user.role === "admin") {
    renderAdminUI(root);
    return;
  }
  if (state.user.role === "customer") {
    renderCustomerUI(root);
    return;
  }
}

// --- LOGIN PAGE ---
function renderLogin(container) {
  container.innerHTML = `
    <div class="login-container">
      <div class="login-title">DK<span>food</span>
        <img src="https://cdn-icons-png.flaticon.com/128/3132/3132693.png" alt="pizza"/>
      </div>
      <form class="login-form" autocomplete="off">
        <div class="input-group">
          <input type="text" name="username" placeholder="Username" required />
        </div>
        <div class="input-group">
          <input type="password" name="password" placeholder="Password" required />
        </div>
        <button class="login-btn" type="submit">Login</button>
      </form>
    </div>
  `;
  container.querySelector(".login-form").onsubmit = function(e) {
    e.preventDefault();
    const username = this.username.value.trim();
    const password = this.password.value;
    const user = USERS.find(u => u.username === username && u.password === password);
    if (!user) {
      Swal.fire({ icon: "error", title: "Login Failed", text: "Invalid username or password!", confirmButtonColor: "#ff6900"});
      return;
    }
    state.user = user;
    state.page = user.role === "admin" ? "admin-dashboard" : "customer-dashboard";
    location.hash = "#" + state.page;
    render();
  };
}

// --- SIDEBAR/DRAWER/TOPBAR ---
function renderSidebar(role, isDrawer = false) {
  const itemsAdmin = [
    {name:"Home", icon:homeIcon(), id:"admin-dashboard"},
    {name:"Menu", icon:menuIcon(), id:"admin-menu"},
    {name:"Orders", icon:ordersIcon(), id:"admin-orders"},
    {name:"Logout", icon:logoutIcon(), id:"logout"}
  ];
  const itemsCustomer = [
    {name:"Home", icon:homeIcon(), id:"customer-dashboard"},
    {name:"Menu", icon:menuIcon(), id:"customer-menu"},
    {name:"Orders", icon:ordersIcon(), id:"customer-orders"},
    {name:"Logout", icon:logoutIcon(), id:"logout"}
  ];
  const items = role === "admin" ? itemsAdmin : itemsCustomer;
  return `
    <div class="${isDrawer ? 'drawer' : 'sidebar'}">
      <div class="logo">DKfood 🍕</div>
      <ul class="sidebar-nav">
        ${items.map(item => `
          <li><a href="#${item.id}" data-id="${item.id}">${item.icon}${item.name}</a></li>
        `).join("")}
      </ul>
    </div>
  `;
}
function renderTopbarMobile(role) {
  return `
    <div class="topbar-mobile">
      <button class="hamburger" id="hamburger-btn">&#9776;</button>
      <span class="topbar-logo">DKfood <img src="https://cdn-icons-png.flaticon.com/128/3132/3132693.png" style="width:22px;vertical-align:middle"/></span>
    </div>
    <div class="drawer-bg" id="drawer-bg"></div>
    <!-- Drawer will be appended here -->
  `;
}
function setupDrawer(role) {
  let existingDrawer = document.querySelector('.drawer');
  if (existingDrawer) existingDrawer.remove();
  let drawer = document.createElement('div');
  drawer.innerHTML = renderSidebar(role, true);
  drawer.classList.add('drawer');
  document.body.appendChild(drawer.firstElementChild);
  document.getElementById('hamburger-btn').onclick = function() {
    document.querySelector('.drawer').classList.add('open');
    document.getElementById('drawer-bg').classList.add('open');
    document.body.classList.add('has-drawer');
  };
  document.getElementById('drawer-bg').onclick = closeDrawer;
  document.querySelectorAll('.drawer .sidebar-nav a').forEach(a => {
    a.onclick = function(e) {
      e.preventDefault();
      closeDrawer();
      const id = a.getAttribute("data-id");
      if (id === "logout") {
        Swal.fire({icon:"info",title:"Logged out",text:"See you soon!",timer:1200,showConfirmButton:false,background:"#fff9f3",color:"#ff6900"});
        state = {user:null,page:"login"};
        location.hash = "";
        setTimeout(()=>render(),600);
        return;
      }
      location.hash = "#" + id;
      render();
    }
  });
}
function closeDrawer() {
  document.querySelector('.drawer').classList.remove('open');
  document.getElementById('drawer-bg').classList.remove('open');
  document.body.classList.remove('has-drawer');
}

// --- ADMIN UI ---
function renderAdminUI(container) {
  let mobile = window.innerWidth <= 700;
  container.innerHTML = `
    ${mobile ? renderTopbarMobile("admin") : renderSidebar("admin")}
    <main class="main-content" id="main-content"></main>
  `;
  renderAdminMain();
  if (mobile) setupDrawer("admin");
  else setSidebarListeners("admin");
}
function renderAdminMain() {
  const main = document.getElementById("main-content");
  let hash = location.hash.replace('#', '');
  if (!["admin-dashboard", "admin-menu", "admin-orders"].includes(hash)) hash = "admin-dashboard";
  document.querySelectorAll('.sidebar-nav a').forEach(a=>a.classList.remove('active'));
  const activeLink = document.querySelector(`.sidebar-nav a[data-id="${hash}"]`);
  if (activeLink) activeLink.classList.add('active');
  switch (hash) {
    case "admin-dashboard": main.innerHTML = adminDashboardHtml(); break;
    case "admin-menu": main.innerHTML = adminMenuHtml(); break;
    case "admin-orders": main.innerHTML = adminOrdersHtml(); setAdminOrderActions(); break;
  }
}
function adminDashboardHtml() {
  const orders = getOrders();
  // Responsive: stack stat cards vertically, best dishes as horizontal scroll
  return `
    <div class="dashboard-grid">
      <div class="card">
        <div class="stats">
          <div class="stat-card">
            <div class="stat-title">Total Revenue</div>
            <div class="stat-value">$${orders.filter(o=>o.status==="approved").reduce((a,o)=>a+o.total,0).toFixed(2)}</div>
            <div class="stat-desc">Last 30 days</div>
          </div>
          <div class="stat-card">
            <div class="stat-title">Total Orders</div>
            <div class="stat-value">${orders.length}</div>
            <div class="stat-desc">All time</div>
          </div>
          <div class="stat-card">
            <div class="stat-title">Pending Orders</div>
            <div class="stat-value">${orders.filter(o=>o.status==="pending").length}</div>
            <div class="stat-desc">Need approval</div>
          </div>
        </div>
      </div>
      <div class="card">
        <h2 style="color:var(--orange);margin-bottom:10px;font-size:1.07rem;">Best Dishes</h2>
        <div class="best-dishes">
          ${MENU.filter(d=>d.best).map(d=>`
            <div class="dish-card">
              <img src="${d.img}" class="dish-img" alt="${d.name}"/>
              <div class="dish-title">${d.name}</div>
              <div class="dish-desc">${d.desc}</div>
            </div>
          `).join("")}
        </div>
      </div>
    </div>
  `;
}
function adminMenuHtml() {
  return `
    <div class="card">
      <h2 style="color:var(--orange);margin-bottom:10px;font-size:1.2rem;">Full Menu</h2>
      <div class="menu-grid">
        ${MENU.map(item=>`
          <div class="menu-card">
            <img src="${item.img}" class="menu-img" alt="${item.name}"/>
            <div class="menu-title">${item.name}</div>
            <div class="menu-desc">${item.desc}</div>
            <div class="menu-price">$${item.price.toFixed(2)}</div>
          </div>
        `).join("")}
      </div>
    </div>
  `;
}
// Replace adminOrdersHtml and setAdminOrderActions ONLY.

function adminOrdersHtml() {
  const orders = getOrders();
  return `
    <div class="card">
      <h2 style="color:var(--orange);margin-bottom:18px;font-size:2rem;">Customer Orders</h2>
      <div class="admin-orders-list">
        ${
          orders.length === 0
            ? `<div class="admin-order-empty">No orders yet</div>`
            : orders.map(order => `
              <div class="admin-order-row">
                <div class="admin-order-info">
                  <span class="admin-order-id">#${order.id}</span>
                  <span class="admin-order-customer">${order.customer}</span>
                  <span class="admin-order-dishes">${order.items.map(i => `${i.qty} x ${i.name}`).join(", ")}</span>
                </div>
                <div class="admin-order-meta">
                  <span class="admin-order-total">$${order.total.toFixed(2)}</span>
                  <span class="order-status ${order.status}">
                    ${order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                  </span>
                  <span class="admin-order-actions">
                    ${
                      order.status === "pending"
                        ? `
                          <button class="order-action-btn approve" data-id="${order.id}" data-action="approve">Approve</button>
                          <button class="order-action-btn reject" data-id="${order.id}" data-action="reject">Reject</button>
                        `
                        : `<span class="admin-order-noaction">No action</span>`
                    }
                  </span>
                </div>
              </div>
            `).join("")
        }
      </div>
    </div>
  `;
}

function setAdminOrderActions() {
  document.querySelectorAll(".order-action-btn").forEach(btn => {
    btn.onclick = function () {
      const id = +btn.getAttribute("data-id");
      const act = btn.getAttribute("data-action");
      let orders = getOrders();
      let order = orders.find(o => o.id === id);
      if (!order || order.status !== "pending") return;
      order.status = act === "approve" ? "approved" : "rejected";
      setOrders(orders);
      let notifs = getNotifications();
      if (!notifs[order.customer]) notifs[order.customer] = [];
      notifs[order.customer].push({
        orderId: order.id,
        status: order.status,
        date: Date.now()
      });
      setNotifications(notifs);
      Swal.fire({
        icon: "success",
        title: `Order ${order.status === "approved" ? "approved" : "rejected"}`,
        text: `Order #${order.id} ${order.status}.`,
        confirmButtonColor: "#ff6900"
      });
      renderAdminMain();
      setAdminOrderActions();
    };
  });
}
function setSidebarListeners(role) {
  document.querySelectorAll(".sidebar-nav a").forEach(a=>{
    a.onclick = function(e) {
      e.preventDefault();
      const id = this.getAttribute("data-id");
      if (id==="logout") {
        Swal.fire({icon:"info",title:"Logged out",text:"See you soon!",timer:1200,showConfirmButton:false,background:"#fff9f3",color:"#ff6900"});
        state = {user:null,page:"login"};
        location.hash = "";
        setTimeout(()=>render(),600);
        return;
      }
      location.hash = "#" + id;
      if(role === "admin") renderAdminMain();
      else renderCustomerMain();
      setSidebarListeners(role);
    }
  });
}

// --- CUSTOMER UI ---
function renderCustomerUI(container) {
  let mobile = window.innerWidth <= 700;
  container.innerHTML = `
    ${mobile ? renderTopbarMobile("customer") : renderSidebar("customer")}
    <main class="main-content" id="main-content"></main>
  `;
  renderCustomerMain();
  if (mobile) setupDrawer("customer");
  else setSidebarListeners("customer");
  if (location.hash === "#customer-menu") setMenuListeners();
  if (location.hash === "#customer-dashboard") showNotifications();
}
function renderCustomerMain() {
  const main = document.getElementById("main-content");
  let hash = location.hash.replace("#","");
  if (!["customer-dashboard", "customer-menu", "customer-orders"].includes(hash)) hash = "customer-dashboard";
  document.querySelectorAll('.sidebar-nav a').forEach(a=>a.classList.remove('active'));
  const activeLink = document.querySelector(`.sidebar-nav a[data-id="${hash}"]`);
  if (activeLink) activeLink.classList.add('active');
  switch (hash) {
    case "customer-dashboard": main.innerHTML = customerDashboardHtml(); break;
    case "customer-menu": main.innerHTML = customerMenuHtml(); setMenuListeners(); break;
    case "customer-orders": main.innerHTML = customerOrdersHtml(); break;
  }
}
function customerDashboardHtml() {
  return `
    <div class="dashboard-grid">
      <div class="card">
        <div class="stats">
          <div class="stat-card">
            <div class="stat-title">Orders</div>
            <div class="stat-value">${getOrders().filter(o=>o.customer===state.user.username).length}</div>
            <div class="stat-desc">Total placed</div>
          </div>
          <div class="stat-card">
            <div class="stat-title">Pending</div>
            <div class="stat-value">${getOrders().filter(o=>o.customer===state.user.username&&o.status==="pending").length}</div>
            <div class="stat-desc">Waiting approval</div>
          </div>
          <div class="stat-card">
            <div class="stat-title">Approved</div>
            <div class="stat-value">${getOrders().filter(o=>o.customer===state.user.username&&o.status==="approved").length}</div>
            <div class="stat-desc">Delivered soon</div>
          </div>
        </div>
      </div>
      <div class="card">
        <h2 style="color:var(--orange);margin-bottom:10px;font-size:1.07rem;">Best Dishes</h2>
        <div class="best-dishes">
          ${MENU.filter(d=>d.best).map(d=>`
            <div class="dish-card">
              <img src="${d.img}" class="dish-img" alt="${d.name}"/>
              <div class="dish-title">${d.name}</div>
              <div class="dish-desc">${d.desc}</div>
            </div>
          `).join("")}
        </div>
      </div>
    </div>
  `;
}
function customerMenuHtml() {
  let cart = getCart();
  return `
    <div class="card" style="position:relative;">
      <h2 style="color:var(--orange);margin-bottom:10px;font-size:1.2rem;">Menu</h2>
      <div class="menu-grid">
        ${MENU.map(item => {
          const cartQty = cart[item.id] || 0;
          return `
            <div class="menu-card" data-id="${item.id}">
              <img src="${item.img}" class="menu-img" alt="${item.name}"/>
              <div class="menu-title">${item.name}</div>
              <div class="menu-desc">${item.desc}</div>
              <div class="menu-price">$${item.price.toFixed(2)}</div>
              <div class="menu-actions">
                <button class="qty-btn minus" ${cartQty <= 1 ? "disabled" : ""}>-</button>
                <input type="number" min="1" max="20" value="${cartQty || 1}" class="menu-qty" />
                <button class="qty-btn plus">+</button>
                <button class="add-cart-btn">Add</button>
              </div>
            </div>
          `;
        }).join("")}
      </div>
      <button class="cart-icon-btn" id="open-cart-btn">
        <svg class="cart-svg" viewBox="0 0 24 24" fill="none">
          <path d="M7 18a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm10 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm-15-2v-2h2l3.6-7.59a1 1 0 0 1 .92-.41h11.17a1 1 0 0 1 .98 1.21l-1.38 6.28a2 2 0 0 1-1.96 1.51H8.42a2 2 0 0 1-1.97-1.73L3.16 6H1"></path>
        </svg>
        ${Object.values(cart).reduce((sum, qty) => sum + qty, 0) > 0 ?
          `<span class="cart-count-badge">${Object.values(cart).reduce((sum, qty) => sum + qty, 0)}</span>` : ''}
      </button>
    </div>
  `;
}

function setMenuListeners() {
  document.querySelectorAll(".menu-card").forEach(card => {
    const id = +card.getAttribute("data-id");
    const qtyInput = card.querySelector(".menu-qty");
    const minusBtn = card.querySelector(".qty-btn.minus");
    const plusBtn = card.querySelector(".qty-btn.plus");

    minusBtn.onclick = function () {
      let qty = +qtyInput.value;
      if (qty > 1) qtyInput.value = --qty;
      minusBtn.disabled = qtyInput.value <= 1;
    };
    plusBtn.onclick = function () {
      let qty = +qtyInput.value;
      if (qty < 20) qtyInput.value = ++qty;
      minusBtn.disabled = false;
    };
    qtyInput.onchange = function () {
      let qty = +this.value;
      if (qty < 1 || qty > 20 || isNaN(qty)) qty = 1;
      this.value = qty;
      minusBtn.disabled = qty <= 1;
    };
    card.querySelector(".add-cart-btn").onclick = function () {
      let qty = +qtyInput.value;
      if (qty < 1 || qty > 20 || isNaN(qty)) qty = 1;
      let cart = getCart();
      cart[id] = qty;
      setCart(cart);
      showToast("Added to cart!");
      renderCustomerMain();
      setMenuListeners();
    };
  });
  document.getElementById("open-cart-btn").onclick = showCartModal;
}
function showToast(msg) {
  const t = document.createElement("div");
  t.className = "toast";
  t.innerText = msg;
  document.body.appendChild(t);
  setTimeout(()=>t.remove(),3100);
}
function showCartModal() {
  let cart = getCart();
  let items = Object.keys(cart).map(id=>{
    let item = MENU.find(m=>m.id==id);
    return {...item, qty:cart[id]};
  });
  if (items.length===0) {
    showToast("Cart is empty!");
    return;
  }
  let total = items.reduce((sum,i)=>sum+i.price*i.qty,0);
  let modalBg = document.createElement("div");
  modalBg.className="cart-modal-bg";
  modalBg.innerHTML = `
    <div class="cart-modal">
      <div class="cart-modal-header">Your Cart</div>
      <div class="cart-items-list">
        ${items.map(i=>`
          <div class="cart-item">
            <img src="${i.img}" class="cart-item-img"/>
            <div class="cart-item-title">${i.name} ×${i.qty}</div>
            <div class="cart-item-price">$${(i.price*i.qty).toFixed(2)}</div>
          </div>
        `).join("")}
      </div>
      <div class="cart-total">Total: $${total.toFixed(2)}</div>
      <div class="cart-modal-actions">
        <button class="cart-modal-btn cancel">Cancel</button>
        <button class="cart-modal-btn checkout">Checkout</button>
      </div>
    </div>
  `;
  document.body.appendChild(modalBg);
  modalBg.querySelector(".cart-modal-btn.cancel").onclick = ()=>modalBg.remove();
  modalBg.querySelector(".cart-modal-btn.checkout").onclick = ()=>{
    let orders = getOrders();
    let newId = orders.length?orders[orders.length-1].id+1:1001;
    orders.push({
      id: newId,
      customer: state.user.username,
      items: items.map(i=>({id:i.id,name:i.name,qty:i.qty,price:i.price})),
      total: total,
      status: "pending",
      date: Date.now()
    });
    setOrders(orders);
    setCart({});
    modalBg.remove();
    Swal.fire({icon:"success",title:"Order Placed!",text:`Order #${newId} placed successfully. Await admin approval.`,confirmButtonColor:"#ff6900"});
    renderCustomerMain();
  };
}
function customerOrdersHtml() {
  const orders = getOrders().filter(o=>o.customer===state.user.username);
  return `
    <div class="card">
      <h2 style="color:var(--orange);margin-bottom:12px;">My Orders</h2>
      <div class="orders-list">
        ${
          orders.length===0?`<div style="text-align:center;color:#aaa;">No orders yet</div>`:
          orders.map(order=>`
            <div class="order-card">
              <div class="order-card-header">
                <span class="order-id">#${order.id}</span>
                <span class="order-status ${order.status}">${order.status.charAt(0).toUpperCase()+order.status.slice(1)}</span>
              </div>
              <div class="order-card-body">
                ${order.items.map(i=>`${i.qty} x ${i.name}`).join(", ")}<br>
                <b>Total:</b> $${order.total.toFixed(2)}
              </div>
            </div>
          `).join("")
        }
      </div>
    </div>
  `;
}
function showNotifications() {
  let notifs = getNotifications()[state.user.username]||[];
  if (notifs.length===0) return;
  let latest = notifs[notifs.length-1];
  let msg = latest.status==="approved"?
    `Your Order #${latest.orderId} has been <b style="color:green">Approved!</b>`:
    `Your Order #${latest.orderId} has been <b style="color:red">Rejected!</b>`;
  Swal.fire({
    icon: latest.status==="approved"?"success":"error",
    html: msg,
    confirmButtonColor: "#ff6900"
  });
  let allNotifs = getNotifications();
  allNotifs[state.user.username]=[];
  setNotifications(allNotifs);
}

// SVG Icons
function homeIcon() {return `<svg viewBox="0 0 24 24"><path d="M3 9.75l9-7 9 7V21a2 2 0 0 1-2 2h-4v-7H9v7H5a2 2 0 0 1-2-2V9.75z"/></svg>`;}
function menuIcon() {return `<svg viewBox="0 0 24 24"><path d="M4 8h16M4 16h16"/></svg>`;}
function ordersIcon() {return `<svg viewBox="0 0 24 24"><path d="M3 6h18M3 12h18M3 18h18"/></svg>`;}
function logoutIcon() {return `<svg viewBox="0 0 24 24"><path d="M16 17l5-5-5-5"/><path d="M21 12H9"/><path d="M13 7V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2v-2"/></svg>`;}

window.addEventListener("hashchange", render);
window.addEventListener("DOMContentLoaded", render);
window.addEventListener("resize", function() {
  if (state.user) render();
});