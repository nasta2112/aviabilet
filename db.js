<!DOCTYPE html>
<html lang="ru">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>SkyBook — поиск авиабилетов</title>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet">
<style>
:root{
  --brand:#0a6cff; --brand-dark:#0052cc; --brand-light:#e6f0ff;
  --accent:#ff6b35; --text:#0f172a; --muted:#64748b;
  --line:#e2e8f0; --bg:#f5f7fa; --white:#fff;
  --green:#0a8f4d; --danger:#e53935; --radius:12px;
  --shadow:0 1px 3px rgba(15,23,42,.08),0 4px 16px rgba(15,23,42,.06);
}
*{box-sizing:border-box;margin:0;padding:0}
body{font-family:'Inter',-apple-system,system-ui,sans-serif;background:var(--bg);color:var(--text);font-size:14px;line-height:1.4;}
button{font-family:inherit;cursor:pointer;border:none;background:none}
input,select{font-family:inherit}

/* ============ TOPBAR ============ */
.topbar{background:var(--white);border-bottom:1px solid var(--line);position:sticky;top:0;z-index:100;}
.topbar-inner{max-width:1320px;margin:0 auto;padding:0 24px;height:64px;display:flex;align-items:center;justify-content:space-between;gap:24px;}
.brand{display:flex;align-items:center;gap:10px;font-weight:800;font-size:20px;letter-spacing:-.02em;color:var(--brand)}
.brand-icon{width:36px;height:36px;border-radius:10px;background:linear-gradient(135deg,var(--brand),#4d94ff);display:grid;place-items:center;color:#fff;font-size:18px;}
.topnav{display:flex;gap:4px;flex:1}
.topnav a{padding:8px 14px;border-radius:8px;color:var(--muted);text-decoration:none;font-weight:500;font-size:14px;transition:.15s;}
.topnav a:hover{background:var(--bg);color:var(--text)}
.topnav a.active{color:var(--brand);background:var(--brand-light)}
.top-actions{display:flex;align-items:center;gap:8px}
.cart-pill{display:flex;align-items:center;gap:8px;padding:8px 14px;border-radius:10px;background:var(--bg);font-weight:600;font-size:13px;transition:.15s;}
.cart-pill:hover{background:var(--brand-light);color:var(--brand)}
.cart-pill .badge{background:var(--brand);color:#fff;border-radius:20px;padding:1px 8px;font-size:11px;font-weight:700;min-width:20px;text-align:center;}
.user-avatar{width:36px;height:36px;border-radius:50%;background:linear-gradient(135deg,#fbbf24,#f59e0b);display:grid;place-items:center;color:#fff;font-weight:700;font-size:14px;}

/* ============ SEARCH HERO ============ */
.search-hero{background:linear-gradient(135deg,#0052cc 0%,#0a6cff 50%,#4d94ff 100%);padding:28px 24px 32px;}
.search-hero-inner{max-width:1320px;margin:0 auto}
.search-hero h1{color:#fff;font-size:26px;font-weight:700;margin-bottom:20px;letter-spacing:-.02em;}
.trip-tabs{display:flex;gap:4px;margin-bottom:14px}
.trip-tab{padding:8px 18px;border-radius:8px 8px 0 0;color:rgba(255,255,255,.75);font-weight:600;font-size:13px;transition:.15s;}
.trip-tab.active{background:var(--white);color:var(--brand)}
.trip-tab:not(.active):hover{background:rgba(255,255,255,.15);color:#fff}

/* Search form card */
.search-card{background:var(--white);border-radius:var(--radius);box-shadow:0 8px 32px rgba(0,0,0,.15);display:grid;grid-template-columns:1.2fr 1.2fr 1fr 1fr 1fr auto;gap:0;overflow:hidden;}
.search-field{padding:12px 16px;border-right:1px solid var(--line);position:relative;cursor:pointer;transition:.15s;display:flex;flex-direction:column;justify-content:center;min-height:70px;}
.search-field:last-of-type{border-right:none}
.search-field:hover{background:var(--bg)}
.search-field label{font-size:11px;color:var(--muted);font-weight:600;text-transform:uppercase;letter-spacing:.05em;margin-bottom:4px;}
.search-field input, .search-field select{border:none;outline:none;font-size:15px;font-weight:600;color:var(--text);width:100%;background:transparent;-webkit-appearance:none;appearance:none;cursor:pointer;}
.search-field input{cursor:text}
.search-field input::placeholder{color:#94a3b8;font-weight:500}

.pax-control{display:flex;align-items:center;gap:6px}
.pax-control input{width:40px;text-align:center;font-size:16px;font-weight:700;border:none;outline:none;background:transparent;-moz-appearance:textfield;}
.pax-control input::-webkit-outer-spin-button, .pax-control input::-webkit-inner-spin-button{-webkit-appearance:none;margin:0}
.pax-btn{width:26px;height:26px;border-radius:6px;background:var(--bg);color:var(--text);font-size:15px;font-weight:700;display:grid;place-items:center;transition:.15s;}
.pax-btn:hover{background:var(--brand-light);color:var(--brand)}
.pax-btn:disabled{opacity:.35;cursor:not-allowed}

.search-btn{padding:0 32px;background:var(--accent);color:#fff;font-weight:700;font-size:15px;transition:.15s;white-space:nowrap;min-width:140px;display:flex;align-items:center;justify-content:center;gap:8px;}
.search-btn:hover{background:#e85a26}

/* ============ MAIN LAYOUT ============ */
.main{max-width:1320px;margin:0 auto;padding:20px 24px 60px}
.layout{display:grid;grid-template-columns:260px 1fr;gap:20px;align-items:start}

/* ============ SIDEBAR FILTERS ============ */
.filters{background:var(--white);border-radius:var(--radius);padding:16px;box-shadow:var(--shadow);position:sticky;top:80px;}
.filters h3{font-size:15px;font-weight:700;margin-bottom:16px}
.filter-group{border-top:1px solid var(--line);padding:14px 0}
.filter-group:first-of-type{border-top:none;padding-top:0}
.filter-group h4{font-size:13px;font-weight:700;margin-bottom:10px}
.filter-row{display:flex;align-items:center;gap:8px;padding:6px 0;cursor:pointer;font-size:13px;color:var(--text);}
.filter-row input[type=checkbox]{width:16px;height:16px;accent-color:var(--brand);cursor:pointer;}
.filter-row .count{margin-left:auto;color:var(--muted);font-size:12px}
.price-inputs{display:flex;gap:6px;margin-top:8px}
.price-inputs input{width:100%;padding:8px 10px;border:1px solid var(--line);border-radius:8px;font-size:13px;outline:none;}
.price-inputs input:focus{border-color:var(--brand)}
.reset-btn{width:100%;margin-top:12px;padding:10px;border-radius:8px;background:var(--bg);color:var(--text);font-weight:600;font-size:13px;transition:.15s;}
.reset-btn:hover{background:var(--brand-light);color:var(--brand)}

/* ============ RESULTS ============ */
.results-head{display:flex;align-items:center;justify-content:space-between;margin-bottom:16px;flex-wrap:wrap;gap:12px;}
.results-head h2{font-size:19px;font-weight:700}
.results-head .meta{color:var(--muted);font-size:13px}
.sort-tabs{display:flex;gap:4px;background:var(--white);padding:4px;border-radius:10px;box-shadow:var(--shadow)}
.sort-tab{padding:8px 16px;border-radius:8px;font-size:13px;font-weight:600;color:var(--muted);transition:.15s;}
.sort-tab.active{background:var(--brand);color:#fff}
.sort-tab:not(.active):hover{color:var(--text)}

/* Flight card */
.flight-card{background:var(--white);border-radius:var(--radius);box-shadow:var(--shadow);margin-bottom:12px;overflow:hidden;display:grid;grid-template-columns:1fr 200px;transition:box-shadow .2s;}
.flight-card:hover{box-shadow:0 4px 24px rgba(15,23,42,.12)}
.flight-body{padding:20px 24px;display:flex;flex-direction:column;gap:14px}
.flight-row{display:flex;align-items:center;gap:16px}
.airline-info{display:flex;align-items:center;gap:10px;min-width:140px}
.airline-logo{width:36px;height:36px;border-radius:8px;background:var(--brand-light);color:var(--brand);display:grid;place-items:center;font-weight:800;font-size:14px;}
.airline-name{font-size:12px;color:var(--muted);font-weight:500}

.timeline{display:flex;align-items:center;gap:14px;flex:1}
.time-block{text-align:center;min-width:70px}
.time-block .t{font-size:20px;font-weight:700;letter-spacing:-.02em}
.time-block .city{font-size:12px;color:var(--muted);margin-top:2px;font-weight:500}
.timeline-line{flex:1;position:relative;height:2px;background:var(--line);border-radius:2px;min-width:80px}
.timeline-line::after{content:'';position:absolute;top:50%;right:0;transform:translateY(-50%);border:4px solid transparent;border-left-color:var(--line);}
.timeline-line .plane{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);background:var(--white);padding:0 6px;color:var(--brand);font-size:14px;}
.flight-duration{text-align:center;font-size:11px;color:var(--muted);margin-top:4px;font-weight:500}
.flight-meta-row{display:flex;gap:16px;font-size:12px;color:var(--muted);padding-top:12px;border-top:1px dashed var(--line);}
.flight-meta-row span{display:flex;align-items:center;gap:5px}

.flight-buy{border-left:1px solid var(--line);padding:20px;display:flex;flex-direction:column;justify-content:center;gap:10px;background:linear-gradient(180deg,#fafbfc,#f5f7fa);}
.flight-buy .price{font-size:24px;font-weight:800;letter-spacing:-.03em;color:var(--text);line-height:1;}
.flight-buy .price small{font-size:13px;font-weight:600;color:var(--muted)}
.flight-buy .price-per{font-size:11px;color:var(--muted);font-weight:500}
.flight-buy .seats-left{font-size:12px;color:var(--muted)}
.flight-buy .seats-left.low{color:var(--danger);font-weight:600}
.buy-btn{padding:12px;border-radius:10px;background:var(--brand);color:#fff;font-weight:700;font-size:14px;transition:.15s;}
.buy-btn:hover{background:var(--brand-dark)}
.buy-btn.in-cart{background:var(--green)}
.buy-btn:disabled{opacity:.5;cursor:not-allowed;background:#94a3b8}

/* Empty state */
.empty-state{background:var(--white);border-radius:var(--radius);padding:60px 24px;text-align:center;box-shadow:var(--shadow);color:var(--muted);}
.empty-state .icon{font-size:56px;margin-bottom:16px;opacity:.6}
.empty-state h3{color:var(--text);margin-bottom:8px;font-size:18px}

/* ============ CART DRAWER ============ */
.overlay{position:fixed;inset:0;background:rgba(15,23,42,.5);opacity:0;pointer-events:none;transition:.25s;z-index:150;}
.overlay.open{opacity:1;pointer-events:auto}
.drawer{position:fixed;top:0;right:0;height:100vh;width:min(440px,100vw);background:var(--white);display:flex;flex-direction:column;transform:translateX(100%);transition:transform .3s cubic-bezier(.4,0,.2,1);z-index:160;box-shadow:-8px 0 32px rgba(15,23,42,.15);}
.drawer.open{transform:none}
.drawer-head{padding:18px 22px;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid var(--line);}
.drawer-head h3{font-size:17px;font-weight:700}
.close-x{width:34px;height:34px;border-radius:8px;color:var(--muted);font-size:18px;display:grid;place-items:center;transition:.15s;}
.close-x:hover{background:var(--bg);color:var(--text)}
.drawer-body{flex:1;overflow-y:auto;padding:16px 20px;display:flex;flex-direction:column;gap:12px}

.cart-item{border:1px solid var(--line);border-radius:10px;padding:14px;display:flex;flex-direction:column;gap:10px;}
.cart-item .ci-top{display:flex;justify-content:space-between;gap:8px}
.cart-item .ci-route{font-weight:700;font-size:14px}
.cart-item .ci-meta{font-size:12px;color:var(--muted);margin-top:2px}
.ci-remove{width:26px;height:26px;border-radius:6px;color:var(--muted);display:grid;place-items:center;font-size:14px;}
.ci-remove:hover{background:#fee2e2;color:var(--danger)}
.ci-bottom{display:flex;justify-content:space-between;align-items:center}
.qty-control{display:flex;align-items:center;gap:2px;border:1px solid var(--line);border-radius:8px}
.qty-control button{width:30px;height:30px;color:var(--text);font-size:16px;font-weight:600;border-radius:6px;transition:.15s;}
.qty-control button:hover{background:var(--bg)}
.qty-control button:disabled{opacity:.3;cursor:not-allowed}
.qty-control span{min-width:28px;text-align:center;font-weight:700;font-size:13px}
.ci-price{font-weight:700;font-size:15px;color:var(--brand)}

.cart-empty{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;color:var(--muted);gap:12px;text-align:center;padding:40px 20px;}
.cart-empty .icon{font-size:56px;opacity:.4}

.drawer-foot{padding:18px 22px;border-top:1px solid var(--line);background:#fafbfc;}
.summary-row{display:flex;justify-content:space-between;margin-bottom:8px;font-size:13px;color:var(--muted)}
.summary-row.total{margin-top:12px;padding-top:12px;border-top:1px solid var(--line);font-size:16px;color:var(--text);font-weight:700}
.summary-row.total span:last-child{font-size:22px;letter-spacing:-.02em}
.checkout-btn{width:100%;padding:14px;border-radius:10px;margin-top:14px;background:var(--accent);color:#fff;font-weight:700;font-size:15px;transition:.15s;}
.checkout-btn:hover{background:#e85a26}
.checkout-btn:disabled{opacity:.4;cursor:not-allowed;background:#94a3b8}

/* ============ CHECKOUT MODAL ============ */
.modal-overlay{position:fixed;inset:0;background:rgba(15,23,42,.6);display:grid;place-items:center;z-index:200;padding:20px;opacity:0;pointer-events:none;transition:.25s;}
.modal-overlay.open{opacity:1;pointer-events:auto}
.modal{background:var(--white);border-radius:16px;width:100%;max-width:520px;max-height:90vh;overflow-y:auto;transform:scale(.95);transition:transform .25s;box-shadow:0 20px 60px rgba(15,23,42,.3);}
.modal-overlay.open .modal{transform:scale(1)}
.modal-head{padding:20px 24px;border-bottom:1px solid var(--line);display:flex;align-items:center;justify-content:space-between;}
.modal-head h3{font-size:18px;font-weight:700}
.modal-body{padding:24px;display:flex;flex-direction:column;gap:16px}
.form-field{display:flex;flex-direction:column;gap:6px}
.form-field label{font-size:12px;font-weight:600;color:var(--muted)}
.form-field input, .form-field select{padding:12px 14px;border:1px solid var(--line);border-radius:10px;font-size:14px;outline:none;transition:.15s;background:var(--white);}
.form-field input:focus, .form-field select:focus{border-color:var(--brand);box-shadow:0 0 0 3px rgba(10,108,255,.1)}
.modal-foot{padding:0 24px 24px;display:flex;gap:10px}
.btn-secondary{flex:1;padding:14px;border-radius:10px;background:var(--bg);color:var(--text);font-weight:600;font-size:14px;transition:.15s;}
.btn-secondary:hover{background:var(--line)}
.btn-primary{flex:2;padding:14px;border-radius:10px;background:var(--brand);color:#fff;font-weight:700;font-size:14px;transition:.15s;}
.btn-primary:hover{background:var(--brand-dark)}

/* ============ SUCCESS ============ */
.success-card{text-align:center;padding:40px 24px;}
.success-card .check{width:72px;height:72px;border-radius:50%;margin:0 auto 18px;background:linear-gradient(135deg,var(--green),#0a6e3d);display:grid;place-items:center;color:#fff;font-size:36px;}
.success-card h3{font-size:22px;margin-bottom:8px}
.success-card p{color:var(--muted);margin-bottom:20px;font-size:14px}
.order-details{background:var(--bg);border-radius:10px;padding:16px;text-align:left;margin-bottom:20px;font-size:13px;}
.order-details div{display:flex;justify-content:space-between;padding:6px 0}
.order-details div.total{border-top:1px solid var(--line);margin-top:6px;padding-top:12px;font-weight:700;font-size:15px}

.toast{position:fixed;bottom:24px;left:50%;transform:translate(-50%,20px);background:var(--text);color:#fff;padding:12px 22px;border-radius:10px;font-size:13px;font-weight:600;opacity:0;pointer-events:none;transition:.25s;z-index:300;box-shadow:0 8px 24px rgba(0,0,0,.2);}
.toast.show{opacity:1;transform:translate(-50%,0)}

@media (max-width:1024px){
  .search-card{grid-template-columns:1fr 1fr}
  .search-field{border-right:none;border-bottom:1px solid var(--line)}
  .search-btn{grid-column:1/-1;padding:16px}
  .layout{grid-template-columns:1fr}
  .filters{position:static}
}
@media (max-width:640px){
  .topbar-inner{padding:0 16px}
  .topnav{display:none}
  .search-hero{padding:20px 16px}
  .main{padding:16px}
  .flight-card{grid-template-columns:1fr}
  .flight-buy{border-left:none;border-top:1px solid var(--line);flex-direction:row;align-items:center;justify-content:space-between}
  .flight-buy .price{font-size:20px}
  .buy-btn{padding:10px 20px;width:auto}
}
</style>
</head>
<body>

<!-- TOPBAR -->
<div class="topbar">
  <div class="topbar-inner">
    <div class="brand"><div class="brand-icon">✈</div>SkyBook</div>
    <nav class="topnav"><a href="#" class="active">Авиабилеты</a></nav>
    <div class="top-actions">
      <button class="cart-pill" onclick="openCart()">🛒 Корзина <span class="badge" id="cartBadge">0</span></button>
      <div class="user-avatar">АК</div>
    </div>
  </div>
</div>

<!-- SEARCH HERO -->
<div class="search-hero">
  <div class="search-hero-inner">
    <h1>Авиабилеты по лучшим ценам</h1>
    <div class="trip-tabs">
      <button class="trip-tab active" onclick="setTrip(this,'oneway')">В одну сторону</button>
      <button class="trip-tab" onclick="setTrip(this,'round')">Туда и обратно</button>
      <button class="trip-tab" onclick="setTrip(this,'multi')">Сложный маршрут</button>
    </div>
    <div class="search-card">
      <div class="search-field">
        <label>Откуда</label>
        <select id="from"><option value="">Любой город</option></select>
      </div>
      <div class="search-field">
        <label>Куда</label>
        <select id="to"><option value="">Любой город</option></select>
      </div>
      <div class="search-field"><label>Туда</label><input id="dateFrom" type="date"></div>
      <div class="search-field" id="dateToField"><label>Обратно</label><input id="dateTo" type="date"></div>
      <div class="search-field">
        <label>Пассажиры</label>
        <div class="pax-control">
          <button class="pax-btn" onclick="changePax(-1)" aria-label="Меньше">−</button>
          <input id="passengers" type="number" min="1" max="5" value="1">
          <button class="pax-btn" onclick="changePax(1)" aria-label="Больше">+</button>
        </div>
      </div>
      <button class="search-btn" onclick="searchFlights()">Найти билеты</button>
    </div>
  </div>
</div>

<!-- MAIN -->
<div class="main">
  <div class="layout">
    <!-- FILTERS -->
    <aside class="filters">
      <h3>Фильтры</h3>
      <div class="filter-group">
        <h4>Цена, ₽</h4>
        <div class="price-inputs">
          <input id="minPrice" type="number" placeholder="от 3 000">
          <input id="maxPrice" type="number" placeholder="до 20 000">
        </div>
      </div>
      <div class="filter-group">
        <h4>Пересадки</h4>
        <label class="filter-row"><input type="checkbox" checked> Без пересадок</label>
        <label class="filter-row"><input type="checkbox"> 1 пересадка</label>
        <label class="filter-row"><input type="checkbox"> 2+ пересадки</label>
      </div>
      <div class="filter-group">
        <h4>Авиакомпании</h4>
        <div id="airlineFilters"></div>
      </div>
      <button class="reset-btn" onclick="resetFilters()">Сбросить фильтры</button>
    </aside>

    <!-- RESULTS -->
    <section>
      <div class="results-head">
        <div>
          <h2 id="resultsTitle">Доступные рейсы</h2>
          <div class="meta" id="resultsMeta">Загрузка...</div>
        </div>
        <div class="sort-tabs">
          <button class="sort-tab active" onclick="setSort(this,'price')">Дешевле</button>
          <button class="sort-tab" onclick="setSort(this,'time')">Быстрее</button>
          <button class="sort-tab" onclick="setSort(this,'depart')">Раньше</button>
        </div>
      </div>
      <div id="results"></div>
    </section>
  </div>
</div>

<!-- CART DRAWER -->
<div class="overlay" id="overlay" onclick="closeCart()"></div>
<aside class="drawer" id="drawer">
  <div class="drawer-head">
    <h3>Ваша корзина</h3>
    <button class="close-x" onclick="closeCart()">✕</button>
  </div>
  <div class="drawer-body" id="cartBody"></div>
  <div class="drawer-foot">
    <div class="summary-row"><span>Билеты</span><span id="sumTickets">0</span></div>
    <div class="summary-row"><span>Сервисный сбор</span><span id="sumFee">0 ₽</span></div>
    <div class="summary-row total"><span>Итого</span><span id="sumTotal">0 ₽</span></div>
    <button class="checkout-btn" id="checkoutBtn" onclick="openCheckout()">Перейти к оформлению</button>
  </div>
</aside>

<!-- CHECKOUT MODAL -->
<div class="modal-overlay" id="checkoutModal">
  <div class="modal">
    <div class="modal-head">
      <h3>Оформление бронирования</h3>
      <button class="close-x" onclick="closeCheckout()">✕</button>
    </div>
    <div class="modal-body">
      <div class="form-field"><label>ФИО пассажира</label><input id="pName" placeholder="Иванов Иван Иванович"></div>
      <div class="form-field"><label>Email для билета</label><input id="pEmail" type="email" placeholder="ivan@example.com"></div>
      <div class="form-field"><label>Телефон</label><input id="pPhone" type="tel" placeholder="+7 900 000-00-00"></div>
      <div class="form-field">
        <label>Способ оплаты</label>
        <select id="pPay"><option>Банковская карта</option><option>СБП</option><option>ЮMoney</option></select>
      </div>
    </div>
    <div class="modal-foot">
      <button class="btn-secondary" onclick="closeCheckout()">Отмена</button>
      <button class="btn-primary" onclick="confirmOrder()">Оплатить</button>
    </div>
  </div>
</div>

<!-- SUCCESS MODAL -->
<div class="modal-overlay" id="successModal">
  <div class="modal">
    <div class="success-card">
      <div class="check">✓</div>
      <h3>Билеты забронированы!</h3>
      <p>Подтверждение отправлено на почту</p>
      <div class="order-details" id="orderDetails"></div>
      <button class="btn-primary" style="width:100%" onclick="closeSuccess()">Отлично</button>
    </div>
  </div>
</div>

<div class="toast" id="toast"></div>

<!-- ПОДКЛЮЧЕНИЕ БАЗЫ ДАННЫХ -->
<script src="db.js"></script>

<!-- ЛОГИКА ИНТЕРФЕЙСА -->
<script>
function loadState(){
  const raw = localStorage.getItem('skybook_v9');
  if (raw) return JSON.parse(raw);
  const s = { cart: {}, bookings: [] };
  localStorage.setItem('skybook_v9', JSON.stringify(s));
  return s;
}
const save = () => localStorage.setItem('skybook_v9', JSON.stringify(state));
let state = loadState();

if (state.bookings && state.bookings.length) {
  state.bookings.forEach(b => DB.bookings.push(b));
}

let sortMode = 'price';
let tripType = 'oneway';
let passengers = 1;

function fillCitySelects() {
  const fromSel = document.getElementById('from');
  const toSel = document.getElementById('to');
  fromSel.innerHTML = '<option value="">Любой город</option>';
  toSel.innerHTML = '<option value="">Любой город</option>';
  DB.getCities().forEach(city => {
    fromSel.innerHTML += `<option value="${city}">${city}</option>`;
    toSel.innerHTML += `<option value="${city}">${city}</option>`;
  });
  fromSel.addEventListener('change', () => {
    if (fromSel.value && fromSel.value === toSel.value) { toast('Города не должны совпадать'); toSel.value = ''; }
  });
  toSel.addEventListener('change', () => {
    if (toSel.value && toSel.value === fromSel.value) { toast('Города не должны совпадать'); fromSel.value = ''; }
  });
}

function changePax(delta){
  const input = document.getElementById('passengers');
  let val = parseInt(input.value,10) || 1;
  val = Math.max(DB.limits.minPassengers, Math.min(DB.limits.maxPassengers, val + delta));
  input.value = val;
  passengers = val;
  searchFlights();
}
function getPassengers(){
  const input = document.getElementById('passengers');
  const v = parseInt(input.value,10);
  passengers = Math.max(DB.limits.minPassengers, Math.min(DB.limits.maxPassengers, v || 1));
  input.value = passengers;
  return passengers;
}

function setTrip(el, type){
  document.querySelectorAll('.trip-tab').forEach(t=>t.classList.remove('active'));
  el.classList.add('active');
  tripType = type;
  const field = document.getElementById('dateToField');
  if (type === 'oneway') field.style.opacity = '.7'; else field.style.opacity = '1';
}

function setSort(el, mode){
  document.querySelectorAll('.sort-tab').forEach(t=>t.classList.remove('active'));
  el.classList.add('active');
  sortMode = mode;
  searchFlights();
}

function searchFlights(){
  getPassengers();
  const from = document.getElementById('from').value;
  const to = document.getElementById('to').value;
  const minP = parseFloat(document.getElementById('minPrice').value)||0;
  const maxP = parseFloat(document.getElementById('maxPrice').value)||Infinity;
  const df = document.getElementById('dateFrom').value;

  let result = DB.findFlights({ from, to, date: df, minPrice: minP, maxPrice: maxP, passengers });

  if (sortMode==='price') result.sort((a,b)=>a.price-b.price);
  else if (sortMode==='time') result.sort((a,b)=>a.duration-b.duration);
  else if (sortMode==='depart') result.sort((a,b)=>a.depart_time.localeCompare(b.depart_time));

  document.getElementById('resultsMeta').textContent = result.length ? `Найдено ${result.length} рейсов · ${passengers} ${passengers===1?'пассажир':'пассажира'}` : 'Ничего не найдено';
  document.getElementById('resultsTitle').textContent = `${from || 'Все города'} → ${to || 'Все города'}`;
  renderFlights(result.slice(0, 50));
}

function renderFlights(list){
  const box = document.getElementById('results');
  if (!list.length){
    box.innerHTML = `<div class="empty-state"><div class="icon">🔍</div><h3>Рейсы не найдены</h3><p>На выбранную дату билетов нет.</p></div>`;
    return;
  }
  const pax = passengers;
  box.innerHTML = list.map(f=>{
    const inCart = state.cart[f.id] ? 'in-cart' : '';
    const btnText = state.cart[f.id] ? '✓ В корзине' : 'Выбрать';
    const low = f.seats_left<20 ? 'low' : '';
    const durH = Math.floor(f.duration/60), durM = f.duration%60;
    const stopsText = f.stops ? `${f.stops} пересадка` : 'Без пересадок';
    const stopsColor = f.stops ? 'color:#e53935' : 'color:#0a8f4d';
    const initials = f.airline.split(' ').map(w=>w[0]).join('').slice(0,2);
    const totalPrice = f.price * pax;

    return `
    <div class="flight-card">
      <div class="flight-body">
        <div class="flight-row">
          <div class="airline-info">
            <div class="airline-logo">${initials}</div>
            <div><div style="font-size:13px;font-weight:600">${f.airline}</div><div class="airline-name">Рейс SU-${100+f.id*7}</div></div>
          </div>
          <div class="timeline">
            <div class="time-block"><div class="t">${f.depart_hm}</div><div class="city">${f.from_city}</div></div>
            <div style="flex:1"><div class="timeline-line"><span class="plane">✈</span></div><div class="flight-duration">${durH}ч ${durM}м</div></div>
            <div class="time-block"><div class="t">${f.arrive_hm}</div><div class="city">${f.to_city}</div></div>
          </div>
        </div>
        <div class="flight-meta-row">
          <span>📅 ${f.depart_date}</span><span style="${stopsColor}">${stopsText}</span><span class="seats-left ${low}">Осталось ${f.seats_left} мест</span>
        </div>
      </div>
      <div class="flight-buy">
        <div class="price">${totalPrice.toLocaleString('ru-RU')} <small>₽</small></div>
        ${pax > 1 ? `<div class="price-per">${f.price.toLocaleString('ru-RU')} ₽ × ${pax}</div>` : ''}
        <button class="buy-btn ${inCart}" onclick="addToCart(${f.id})">${btnText}</button>
      </div>
    </div>`;
  }).join('');
  renderAirlineFilters();
}

function renderAirlineFilters(){
  const box = document.getElementById('airlineFilters');
  const counts = {};
  DB.getFlights().forEach(f => counts[f.airline] = (counts[f.airline]||0)+1);
  box.innerHTML = Object.entries(counts).map(([a,c])=>`<label class="filter-row"><input type="checkbox" checked> ${a} <span class="count">${c}</span></label>`).join('');
}

function resetFilters(){
  document.getElementById('minPrice').value = '';
  document.getElementById('maxPrice').value = '';
  document.querySelectorAll('#airlineFilters input').forEach(c=>c.checked=true);
  searchFlights();
}

function addToCart(id){
  const currentQty = state.cart[id] || 0;
  const totalQty = Object.values(state.cart).reduce((s, q) => s + q, 0);
  const check = DB.canAddToCart(id, currentQty, passengers, totalQty);
  if (!check.ok) { toast(check.msg); return; }
  state.cart[id] = currentQty + passengers;
  save(); renderCart(); searchFlights();
  toast(`Добавлено ${passengers} ${passengers===1?'билет':'билета'}`);
}

function changeQty(id, d){
  const currentQty = state.cart[id] || 0;
  const newQty = currentQty + d;
  const totalQty = Object.values(state.cart).reduce((s, q) => s + q, 0);
  if (newQty <= 0) { delete state.cart[id]; }
  else {
    const check = DB.canAddToCart(id, currentQty, d, totalQty);
    if (!check.ok) { toast(check.msg); return; }
    state.cart[id] = newQty;
  }
  save(); renderCart(); searchFlights();
}

function removeItem(id){
  delete state.cart[id];
  save(); renderCart(); searchFlights();
  toast('Удалено из корзины');
}

function cartItems(){
  return Object.entries(state.cart).map(([id,q])=>{ const f = DB.getFlight(+id); return f?{flight:f,qty:q}:null; }).filter(Boolean);
}

function renderCart(){
  const items = cartItems();
  const count = items.reduce((s,i)=>s+i.qty,0);
  document.getElementById('cartBadge').textContent = count;
  const body = document.getElementById('cartBody');
  const btn = document.getElementById('checkoutBtn');

  if (!items.length){
    body.innerHTML = `<div class="cart-empty"><div class="icon">🛒</div><div style="font-weight:600;color:var(--text)">Корзина пуста</div><div style="font-size:13px">Добавьте рейсы</div></div>`;
    document.getElementById('sumTickets').textContent = '0';
    document.getElementById('sumFee').textContent = '0 ₽';
    document.getElementById('sumTotal').textContent = '0 ₽';
    btn.disabled = true;
    return;
  }

  body.innerHTML = items.map(({flight:f, qty})=>{
    const atFlightLimit = qty >= DB.limits.maxSeatsPerOrder;
    const atTotalLimit = count >= DB.limits.maxTotalSeats;
    return `
    <div class="cart-item">
      <div class="ci-top">
        <div><div class="ci-route">${f.from_city} → ${f.to_city}</div><div class="ci-meta">${f.airline} • ${f.depart_date}, ${f.depart_hm}</div></div>
        <button class="ci-remove" onclick="removeItem(${f.id})">✕</button>
      </div>
      <div class="ci-bottom">
        <div class="qty-control">
          <button onclick="changeQty(${f.id},-1)">−</button><span>${qty}</span><button onclick="changeQty(${f.id},1)" ${atFlightLimit||atTotalLimit?'disabled':''}>+</button>
        </div>
        <div class="ci-price">${(f.price*qty).toLocaleString('ru-RU')} ₽</div>
      </div>
    </div>`;
  }).join('');

  const subtotal = items.reduce((s,i)=>s+i.flight.price*i.qty,0);
  const fee = DB.calcFee(subtotal);
  document.getElementById('sumTickets').textContent = count;
  document.getElementById('sumFee').textContent = fee.toLocaleString('ru-RU')+' ₽';
  document.getElementById('sumTotal').textContent = (subtotal+fee).toLocaleString('ru-RU')+' ₽';
  btn.disabled = false;
}

function openCheckout(){ if (!cartItems().length) return; closeCart(); document.getElementById('checkoutModal').classList.add('open'); }
function closeCheckout(){ document.getElementById('checkoutModal').classList.remove('open'); }

function confirmOrder(){
  const name = document.getElementById('pName').value.trim();
  const email = document.getElementById('pEmail').value.trim();
  if (!name || !email){ toast('Заполните ФИО и Email'); return; }
  const orderCheck = DB.canPlaceOrder(email);
  if (!orderCheck.ok){ toast(orderCheck.msg); return; }

  const items = cartItems();
  for (const {flight:f, qty} of items){ if (f.seats_left<qty){ toast(`Мало мест: ${f.from_city}→${f.to_city}`); return; } }

  let subtotal = 0;
  const lines = [];
  for (const {flight:f, qty} of items){
    f.seats_left -= qty;
    subtotal += f.price*qty;
    lines.push(`${f.from_city} → ${f.to_city} × ${qty} — ${(f.price*qty).toLocaleString('ru-RU')} ₽`);
    DB.addBooking({ flight_id:f.id, from:f.from_city, to:f.to_city, qty, price:f.price, name, email });
  }
  
  state.bookings = DB.bookings;
  const fee = DB.calcFee(subtotal);
  const total = subtotal+fee;
  state.cart = {};
  save(); renderCart(); searchFlights(); closeCheckout();

  document.getElementById('orderDetails').innerHTML = lines.map(l=>`<div><span>${l.split('—')[0]}</span><span>${l.split('—')[1]}</span></div>`).join('') +
    `<div><span>Сервисный сбор</span><span>${fee.toLocaleString('ru-RU')} ₽</span></div>` +
    `<div class="total"><span>Итого</span><span>${total.toLocaleString('ru-RU')} ₽</span></div>`;

  document.getElementById('successModal').classList.add('open');
}
function closeSuccess(){ document.getElementById('successModal').classList.remove('open'); }

function openCart(){ document.getElementById('drawer').classList.add('open'); document.getElementById('overlay').classList.add('open'); }
function closeCart(){ document.getElementById('drawer').classList.remove('open'); document.getElementById('overlay').classList.remove('open'); }

let toastTimer;
function toast(msg){
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(()=>t.classList.remove('show'), 2200);
}

document.addEventListener('DOMContentLoaded', () => {
  fillCitySelects();
  document.getElementById('dateFrom').value = '2026-12-04';
  document.getElementById('dateTo').value = '2026-12-09';
  document.getElementById('passengers').addEventListener('input', ()=>{ getPassengers(); searchFlights(); });
  searchFlights();
  renderCart();
});
</script>
</body>
</html>