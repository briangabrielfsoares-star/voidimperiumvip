import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-app.js";
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-auth.js";
import { getFirestore, collection, doc, setDoc, addDoc, deleteDoc, updateDoc, onSnapshot, query, where, getDoc, serverTimestamp, writeBatch } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-firestore.js";

const CONFIG = {
  storeName: 'SHOPVOID',
  legalName: 'SHOP EASY / SHOPVOID',
  pixKey: 'briangabrielfsoares@gmail.com',
  pixReceiver: 'Brian Gabriel Freitas Soares',
  mercadoPagoEmail: 'briangabrielfsoares@gmail.com',
  adminName: 'Brian',
  adminEmail: 'briangabrielfsoares@gmail.com',
  currency: 'BRL',
  freeShippingMinimum: 120,
  refundDays: 4,
  shippingPrice: 19.9
};

const ICONS = {
  truck:'<svg viewBox="0 0 24 24" fill="none" stroke-width="1.8"><path d="M3 6h11v10H3z"/><path d="M14 10h4l3 3v3h-7z"/><circle cx="7" cy="18" r="2"/><circle cx="18" cy="18" r="2"/></svg>',
  shield:'<svg viewBox="0 0 24 24" fill="none" stroke-width="1.8"><path d="M12 3l7 3v6c0 4.6-2.9 7.7-7 9-4.1-1.3-7-4.4-7-9V6z"/><path d="M8.5 12l2.2 2.2 4.8-5"/></svg>',
  refresh:'<svg viewBox="0 0 24 24" fill="none" stroke-width="1.8"><path d="M20 12a8 8 0 0 1-13.7 5.6"/><path d="M4 12A8 8 0 0 1 17.7 6.4"/><path d="M7 18H3v-4"/><path d="M17 6h4v4"/></svg>',
  globe:'<svg viewBox="0 0 24 24" fill="none" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3a14 14 0 0 1 0 18"/><path d="M12 3a14 14 0 0 0 0 18"/></svg>',
  search:'<svg viewBox="0 0 24 24" fill="none" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="M16.5 16.5L21 21"/></svg>',
  user:'<svg viewBox="0 0 24 24" fill="none" stroke-width="1.8"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.6-4.5 14.4-4.5 16 0"/></svg>',
  package:'<svg viewBox="0 0 24 24" fill="none" stroke-width="1.8"><path d="M4 7l8-4 8 4v10l-8 4-8-4z"/><path d="M4 7l8 4 8-4"/><path d="M12 11v10"/></svg>',
  cart:'<svg viewBox="0 0 24 24" fill="none" stroke-width="1.8"><path d="M4 4h2l2 12h10l2-8H7"/><circle cx="10" cy="20" r="1.8"/><circle cx="18" cy="20" r="1.8"/></svg>',
  menu:'<svg viewBox="0 0 24 24" fill="none" stroke-width="2"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
  x:'<svg viewBox="0 0 24 24" fill="none" stroke-width="2"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  bolt:'<svg viewBox="0 0 24 24" fill="none" stroke-width="1.8"><path d="M13 2L4 14h7l-1 8 10-13h-7z"/></svg>',
  card:'<svg viewBox="0 0 24 24" fill="none" stroke-width="1.8"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="M3 10h18"/><path d="M7 15h4"/></svg>',
  headset:'<svg viewBox="0 0 24 24" fill="none" stroke-width="1.8"><path d="M4 14a8 8 0 0 1 16 0"/><rect x="3" y="14" width="4" height="6" rx="2"/><rect x="17" y="14" width="4" height="6" rx="2"/></svg>',
  plane:'<svg viewBox="0 0 24 24" fill="none" stroke-width="1.8"><path d="M22 2L11 13"/><path d="M22 2l-7 20-4-9-9-4z"/></svg>',
  award:'<svg viewBox="0 0 24 24" fill="none" stroke-width="1.8"><circle cx="12" cy="8" r="5"/><path d="M8 12l-2 9 6-3 6 3-2-9"/></svg>',
  heart:'<svg viewBox="0 0 24 24" fill="none" stroke-width="1.8"><path d="M20.5 5.8c-1.8-2.1-5-2.2-6.9-.2L12 7.2l-1.6-1.6c-1.9-2-5.1-1.9-6.9.2-1.8 2.1-1.7 5.2.3 7.2L12 21l8.2-8c2-2 2.1-5.1.3-7.2z"/></svg>',
  eye:'<svg viewBox="0 0 24 24" fill="none" stroke-width="1.8"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>',
  trash:'<svg viewBox="0 0 24 24" fill="none" stroke-width="1.8"><path d="M4 7h16"/><path d="M10 11v6M14 11v6"/><path d="M6 7l1 14h10l1-14"/><path d="M9 7V4h6v3"/></svg>',
  edit:'<svg viewBox="0 0 24 24" fill="none" stroke-width="1.8"><path d="M4 20h4l11-11a2.8 2.8 0 0 0-4-4L4 16z"/><path d="M13.5 6.5l4 4"/></svg>',
  plus:'<svg viewBox="0 0 24 24" fill="none" stroke-width="2"><path d="M12 5v14M5 12h14"/></svg>',
  minus:'<svg viewBox="0 0 24 24" fill="none" stroke-width="2"><path d="M5 12h14"/></svg>',
  check:'<svg viewBox="0 0 24 24" fill="none" stroke-width="2"><path d="M20 6L9 17l-5-5"/></svg>',
  copy:'<svg viewBox="0 0 24 24" fill="none" stroke-width="1.8"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M4 16V6a2 2 0 0 1 2-2h10"/></svg>',
  phone:'<svg viewBox="0 0 24 24" fill="none" stroke-width="1.8"><rect x="7" y="2" width="10" height="20" rx="3"/><path d="M11 18h2"/></svg>',
  home:'<svg viewBox="0 0 24 24" fill="none" stroke-width="1.8"><path d="M3 11l9-8 9 8"/><path d="M5 10v11h14V10"/></svg>',
  sparkle:'<svg viewBox="0 0 24 24" fill="none" stroke-width="1.8"><path d="M12 2l2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5z"/></svg>',
  game:'<svg viewBox="0 0 24 24" fill="none" stroke-width="1.8"><path d="M6 9h12a4 4 0 0 1 3.8 5.3l-1.3 3.8a2.2 2.2 0 0 1-3.8.7L14 16h-4l-2.7 2.8a2.2 2.2 0 0 1-3.8-.7l-1.3-3.8A4 4 0 0 1 6 9z"/><path d="M7 13h4M9 11v4"/><circle cx="16" cy="13" r="1"/><circle cx="19" cy="14" r="1"/></svg>',
  shirt:'<svg viewBox="0 0 24 24" fill="none" stroke-width="1.8"><path d="M8 4l2 2h4l2-2 5 3-3 5-2-1v9H8v-9l-2 1-3-5z"/></svg>',
  beauty:'<svg viewBox="0 0 24 24" fill="none" stroke-width="1.8"><path d="M8 9h8v12H8z"/><path d="M10 9V4h4v5"/><path d="M8 14h8"/></svg>',
  admin:'<svg viewBox="0 0 24 24" fill="none" stroke-width="1.8"><path d="M12 3l8 4v6c0 4.5-3 7-8 8-5-1-8-3.5-8-8V7z"/><path d="M9 12l2 2 4-4"/></svg>',
  sites:'<svg viewBox="0 0 24 24" fill="none" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="M8 12h8M12 8v8"/></svg>',
  alert:'<svg viewBox="0 0 24 24" fill="none" stroke-width="1.8"><path d="M12 3l10 18H2z"/><path d="M12 9v5M12 18h.01"/></svg>',
  chart:'<svg viewBox="0 0 24 24" fill="none" stroke-width="1.8"><path d="M4 19V5"/><path d="M4 19h17"/><rect x="7" y="11" width="3" height="5"/><rect x="12" y="7" width="3" height="9"/><rect x="17" y="9" width="3" height="7"/></svg>',
  settings:'<svg viewBox="0 0 24 24" fill="none" stroke-width="1.8"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 0 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.6V21a2 2 0 0 1-4 0v-.1a1.7 1.7 0 0 0-1-1.6 1.7 1.7 0 0 0-1.9.3l-.1.1A2 2 0 0 1 4.2 17l.1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.6-1H3a2 2 0 0 1 0-4h.1a1.7 1.7 0 0 0 1.6-1 1.7 1.7 0 0 0-.3-1.9L4.2 7A2 2 0 0 1 7 4.2l.1.1a1.7 1.7 0 0 0 1.9.3 1.7 1.7 0 0 0 1-1.6V3a2 2 0 0 1 4 0v.1a1.7 1.7 0 0 0 1 1.6 1.7 1.7 0 0 0 1.9-.3l.1-.1A2 2 0 0 1 19.8 7l-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0 1.6 1h.1a2 2 0 0 1 0 4H21a1.7 1.7 0 0 0-1.6 1z"/></svg>'
};

const categories = [
  {id:'electronics', name:'Eletrônicos', icon:'headset'},
  {id:'smartphones', name:'Smartphones', icon:'phone'},
  {id:'home', name:'Casa inteligente', icon:'home'},
  {id:'accessories', name:'Acessórios', icon:'sparkle'},
  {id:'beauty', name:'Beleza', icon:'beauty'},
  {id:'sports', name:'Esportes', icon:'bolt'},
  {id:'fashion', name:'Moda Void', icon:'shirt'},
  {id:'gaming', name:'Gamer', icon:'game'}
];

const defaultProducts = [
  p('fone-anc-studio','Fone Bluetooth ANC Studio Pro','electronics','headphone.svg',189.90,269.90,35,4.8,3210,true,true,'Oferta premium'),
  p('smartphone-pro-max','Smartphone Pro Max 256GB Tela OLED','smartphones','smartphone.svg',3199.00,3999.00,20,4.9,1840,true,true,'Mais vendido'),
  p('caixa-mini','Caixa Bluetooth Mini IPX7 Grave Forte','electronics','speaker.svg',129.90,189.90,32,4.7,5200,true,true,'Frete grátis'),
  p('smartwatch-amoled','Smartwatch AMOLED com GPS e NFC','accessories','watch.svg',279.90,399.90,30,4.8,2870,true,true,'Top avaliação'),
  p('secador-ion','Secador Íon Pro 2200W Profissional','beauty','dryer.svg',159.90,249.90,36,4.7,1750,false,false,'Beleza'),
  p('tenis-urbano','Tênis Urbano Branco Confort Fit','sports','sneaker.svg',219.90,319.90,31,4.8,2220,true,false,'Novo'),
  p('mochila-executiva','Mochila Executiva Antifurto USB','fashion','backpack.svg',139.90,229.90,39,4.6,4070,true,true,'Importado'),
  p('camera-action','Câmera Action 4K Ultra Estabilizada','electronics','camera.svg',349.90,499.90,30,4.7,980,true,true,'4K'),
  p('teclado-mecanico','Teclado Mecânico RGB Switch Red','gaming','keyboard.svg',199.90,299.90,33,4.9,2411,true,true,'Gamer'),
  p('mouse-gamer','Mouse Gamer 12000 DPI Leve','gaming','mouse.svg',89.90,129.90,31,4.7,6110,false,true,'Alta precisão'),
  p('monitor-27','Monitor 27 Polegadas Full HD 75Hz','electronics','monitor.svg',749.90,899.90,17,4.8,650,true,false,'Home office'),
  p('lampada-smart','Luminária Smart LED Controle App','home','lamp.svg',79.90,119.90,33,4.6,1988,false,true,'Casa smart'),
  p('garrafa-termica','Garrafa Térmica Inox 1L Premium','sports','bottle.svg',89.90,139.90,36,4.8,4400,false,false,'Dia a dia'),
  p('panela-antiaderente','Panela Antiaderente Ceramic 24cm','home','pan.svg',99.90,169.90,41,4.7,3600,false,false,'Cozinha'),
  p('cadeira-ergonomica','Cadeira Ergonômica Home Office Fit','home','chair.svg',599.90,899.90,33,4.8,890,true,false,'Conforto'),
  p('camiseta-void','Camiseta Void Oversized Algodão','fashion','shirt.svg',79.90,119.90,33,4.9,1320,false,false,'Void wear'),
  p('moletom-void','Moletom Void Black Minimal Premium','fashion','hoodie.svg',169.90,249.90,32,4.9,740,true,false,'Void wear'),
  p('perfume-premium','Perfume Premium Amadeirado 100ml','beauty','perfume.svg',119.90,189.90,37,4.6,1510,false,true,'Elegante'),
  p('kit-skincare','Kit Skincare Limpeza e Hidratação','beauty','skincare.svg',99.90,159.90,38,4.7,2320,false,false,'Cuidados'),
  p('drone-mini','Drone Mini Dobrável Câmera HD','electronics','toy.svg',239.90,349.90,31,4.5,1130,true,true,'Importado'),
  p('tablet-10','Tablet 10 Polegadas 128GB Wi-Fi','smartphones','tablet.svg',899.90,1199.90,25,4.6,845,true,true,'Estudo'),
  p('earbuds-pro','Earbuds Pro Touch Cancelamento Ruído','electronics','earbuds.svg',149.90,249.90,40,4.8,5100,true,true,'Compacto'),
  p('capa-magnetica','Capa Magnética Anti Impacto Premium','accessories','case.svg',39.90,69.90,43,4.7,6600,false,true,'Acessório'),
  p('carregador-turbo','Carregador Turbo 65W USB-C GaN','accessories','charger.svg',119.90,189.90,37,4.8,2770,false,true,'Rápido'),
  p('tripe-flex','Tripé Flexível para Celular e Câmera','accessories','tripod.svg',59.90,99.90,40,4.6,3200,false,true,'Creator'),
  p('organizador-modular','Organizador Modular para Casa e Escritório','home','organizer.svg',69.90,109.90,36,4.7,1970,false,false,'Organização'),
  p('bolsa-minimal','Bolsa Minimal Crossbody Resistente','fashion','bag.svg',129.90,199.90,35,4.7,900,true,false,'Moda'),
  p('oculos-polarizado','Óculos Polarizado UV400 Premium','fashion','glasses.svg',89.90,149.90,40,4.6,2100,false,true,'Verão'),
  p('ring-light','Ring Light 12 Pol com Tripé','accessories','ringlight.svg',99.90,159.90,38,4.8,3500,false,false,'Creator'),
  p('microfone-usb','Microfone USB Condensador Studio','gaming','mic.svg',179.90,279.90,36,4.8,1330,true,true,'Streaming'),
  p('ssd-portatil','SSD Portátil 1TB USB-C Alta Velocidade','electronics','ssd.svg',399.90,599.90,33,4.9,780,true,true,'Performance'),
  p('roteador-mesh','Roteador Mesh Wi-Fi Dual Band','home','router.svg',259.90,399.90,35,4.7,1120,true,false,'Internet'),
  p('balanca-digital','Balança Digital Inteligente Bluetooth','sports','scale.svg',99.90,159.90,38,4.6,1630,false,true,'Saúde'),
  p('tapete-soft','Tapete Soft Decorativo Sala Quarto','home','rug.svg',149.90,229.90,35,4.7,990,true,false,'Decor'),
  p('air-fryer','Air Fryer Compacta Digital 4L','home','airfryer.svg',299.90,459.90,35,4.8,1870,true,false,'Cozinha'),
  p('controle-sem-fio','Controle Sem Fio Bluetooth Gamer','gaming','joystick.svg',159.90,239.90,33,4.7,2110,false,true,'Gamer')
];

function p(id,name,category,image,price,oldPrice,discount,rating,sales,freeShipping,imported,tag){
  return {id,name,category,image:`./src/assets/products/${image}`,price,oldPrice,discount,rating,sales,freeShipping,imported,tag,stock:Math.floor(18+Math.random()*80),active:true,ownerEmail:'oficial@shopvoid.local',ownerName:'SHOPVOID Oficial',createdAt:Date.now()-Math.floor(Math.random()*1000000000)};
}


const firebaseConfig = {
  apiKey: "AIzaSyB9ANlp_RTQhyGm3I_AzccJwj3rK9nt0n0",
  authDomain: "void-13c0b.firebaseapp.com",
  projectId: "void-13c0b",
  storageBucket: "void-13c0b.firebasestorage.app",
  messagingSenderId: "1085505001635",
  appId: "1:1085505001635:web:d23df8d865f8b89a518716",
  measurementId: "G-HGH6R3YRQC"
};

const firebaseApp = initializeApp(firebaseConfig);
const auth = getAuth(firebaseApp);
const db = getFirestore(firebaseApp);

const local = {
  get(key, fallback){ try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; } },
  set(key, value){ localStorage.setItem(key, JSON.stringify(value)); },
  remove(key){ localStorage.removeItem(key); }
};

let products = [...defaultProducts];
let productsLoaded = false;
let orders = [];
let complaints = [];
let sites = [];
let userProfile = null;
let firebaseUser = null;
let currentAdminTab = 'overview';
let currentPaymentTab = 'pix';
let soundEnabled = local.get('shopvoid.sound', true);
let cart = local.get('shopvoid.cart', []);
let favorites = local.get('shopvoid.favorites', []);
let unsubscribeOrders = null;
let unsubscribeComplaints = null;
let unsubscribeSites = null;
let unsubscribeProfile = null;
let adminVerified = local.get('shopvoid.adminVerified', false);
const app = document.querySelector('#app');

function money(value){ return Number(value || 0).toLocaleString('pt-BR', {style:'currency', currency:'BRL'}); }
function number(value){ return Number(value || 0).toLocaleString('pt-BR'); }
function millis(value){
  if(!value) return Date.now();
  if(typeof value === 'number') return value;
  if(typeof value === 'string') return new Date(value).getTime();
  if(value.seconds) return value.seconds * 1000;
  return Date.now();
}
function fmtDate(value){ return new Date(millis(value)).toLocaleString('pt-BR'); }
function activeProducts(){ return products.filter(product => product.active !== false); }
function byId(id){ return products.find(product => product.id === id); }
function getCartLines(){ return cart.map(item => ({...item, product: byId(item.id)})).filter(line => line.product && line.product.active !== false); }
function subtotal(){ return getCartLines().reduce((sum,line)=>sum + line.product.price * line.qty, 0); }
function shipping(){ const sub = subtotal(); if(!sub) return 0; return sub >= CONFIG.freeShippingMinimum ? 0 : CONFIG.shippingPrice; }
function total(){ return subtotal() + shipping(); }
function isAdmin(){ return Boolean(firebaseUser?.email && firebaseUser.email.toLowerCase() === CONFIG.adminEmail.toLowerCase() && adminVerified); }
function isBuyer(){ return Boolean(firebaseUser && userProfile?.role === 'buyer'); }
function sellerLogged(){ return Boolean(firebaseUser && userProfile?.role === 'seller'); }
function currentSeller(){ return sellerLogged() ? {email: firebaseUser.email, name: userProfile.storeName || userProfile.name || 'Vendedor', storeName: userProfile.storeName || userProfile.name || 'Loja Void', role:'seller'} : null; }
function sellerProducts(){ const seller = currentSeller(); return seller ? products.filter(product => product.ownerEmail === seller.email) : []; }
function sellerOrders(){
  const ids = new Set(sellerProducts().map(product => product.id));
  return orders.map(order => ({...order, items: (order.items || []).filter(item => ids.has(item.id))})).filter(order => order.items.length);
}
function canSellerManage(product){ const seller = currentSeller(); return Boolean(product && seller && product.ownerEmail === seller.email); }
function saveCart(){ local.set('shopvoid.cart', cart); updateCartUI(); }
function saveFavorites(){ local.set('shopvoid.favorites', favorites); }

function toast(message, icon='check'){
  const root = document.querySelector('#toast-root');
  const node = document.createElement('div');
  node.className = 'toast';
  node.innerHTML = `<span data-icon="${icon}"></span><span>${escapeHtml(message)}</span>`;
  root.appendChild(node); renderIcons(node);
  setTimeout(()=>{ node.style.opacity='0'; node.style.transform='translateY(10px)'; }, 2600);
  setTimeout(()=> node.remove(), 3050);
}
function renderIcons(root=document){ root.querySelectorAll('[data-icon]').forEach(el => { const icon = ICONS[el.dataset.icon]; if(icon && el.innerHTML.trim() === '') el.innerHTML = icon; }); }
function playClick(){
  if(!soundEnabled) return;
  try{
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    const ctx = new AudioContext();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(780, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(460, ctx.currentTime + .055);
    gain.gain.setValueAtTime(.055, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(.001, ctx.currentTime + .07);
    osc.connect(gain).connect(ctx.destination);
    osc.start(); osc.stop(ctx.currentTime + .075);
  }catch{}
}
function ripple(target, event){
  const button = target.closest('button,.btn,.header-action,.category-card,.product-card a');
  if(!button) return;
  const rect = button.getBoundingClientRect();
  const span = document.createElement('span');
  span.className = 'click-ripple';
  span.style.left = `${(event?.clientX || rect.left + rect.width/2) - rect.left}px`;
  span.style.top = `${(event?.clientY || rect.top + rect.height/2) - rect.top}px`;
  button.appendChild(span);
  setTimeout(()=> span.remove(), 550);
}
function setRoute(route){ location.hash = route; }
function route(){ return (location.hash || '#/').replace(/^#\/?/, '') || ''; }
function parseQueryRoute(){ const raw = route(); const [name, queryString=''] = raw.split('?'); return { name, query: new URLSearchParams(queryString) }; }

function render(){
  const {name, query} = parseQueryRoute();
  document.querySelectorAll('.navline a').forEach(a => a.classList.toggle('active', a.getAttribute('href') === `#/${name}` || (!name && a.getAttribute('href') === '#/')));
  if(name === 'offers') renderCatalog({title:'Ofertas do dia', subtitle:'Produtos com desconto e visual selecionado.', filter:product=>product.discount >= 30, sort:(a,b)=>b.discount-a.discount});
  else if(name === 'best') renderCatalog({title:'Mais vendidos', subtitle:'Os produtos que mais movimentam o marketplace.', sort:(a,b)=>b.sales-a.sales});
  else if(name === 'new') renderCatalog({title:'Novidades', subtitle:'Produtos adicionados recentemente ao catálogo.', sort:(a,b)=>millis(b.createdAt)-millis(a.createdAt)});
  else if(name === 'imported') renderCatalog({title:'Importados', subtitle:'Produtos importados e selecionados.', filter:product=>product.imported});
  else if(name === 'promos') renderCatalog({title:'Promoções', subtitle:'Cupons, ofertas relâmpago e frete grátis.', filter:product=>product.discount >= 25 || product.freeShipping});
  else if(name === 'search') renderSearch(query.get('q') || '');
  else if(name === 'category') renderCategory(query.get('id'));
  else if(name === 'checkout') renderCheckout();
  else if(name === 'orders') renderOrders();
  else if(name === 'admin') renderAdmin();
  else if(name === 'seller') renderSeller();
  else if(name === 'complaints') renderComplaints();
  else renderHome();
  renderIcons(app);
  app.classList.remove('animate-in'); void app.offsetWidth; app.classList.add('animate-in');
  app.focus({preventScroll:true});
  updateCartUI();
}

function hero(){
  return `<section class="hero section"><div class="container"><div class="hero__card"><div class="hero__content"><span class="eyebrow"><span data-icon="sparkle"></span> Marketplace real com Firebase</span><h1>ESTILO<br><span>VOID</span></h1><p>SHOPVOID conectado ao Firebase Auth e Firestore: login real, produtos salvos na nuvem, painel vendedor protegido e reembolso grátis em até ${CONFIG.refundDays} dias.</p><div class="hero__chips"><span><span data-icon="plane"></span> Importados</span><span><span data-icon="award"></span> Qualidade</span><span><span data-icon="truck"></span> Entrega</span><span><span data-icon="shield"></span> Segurança</span></div><a class="btn btn--dark" href="#/offers" data-action="route">Ver ofertas</a></div><div class="hero__visual"><div class="orbit"><div class="orbit__ring"></div><div class="orbit__planet"></div><div class="orbit__product orbit__product--1"><img src="./src/assets/products/earbuds.svg" alt="Earbuds Pro" /></div><div class="orbit__product orbit__product--2"><img src="./src/assets/products/watch.svg" alt="Smartwatch" /></div><div class="orbit__product orbit__product--3"><img src="./src/assets/products/camera.svg" alt="Câmera Action" /></div></div></div><div class="hero__benefits"><div class="hero-benefit"><span data-icon="award"></span><div><strong>Produtos na nuvem</strong><span>Catálogo salvo no Firestore.</span></div></div><div class="hero-benefit"><span data-icon="shield"></span><div><strong>Conta real</strong><span>Login via Firebase Authentication.</span></div></div><div class="hero-benefit"><span data-icon="refresh"></span><div><strong>Reembolso grátis</strong><span>Até ${CONFIG.refundDays} dias após recebimento.</span></div></div></div></div></div></section>`;
}
function serviceRow(){
  const items = [['truck','Frete grátis',`Para todo o Brasil acima de ${money(CONFIG.freeShippingMinimum)}`],['bolt','Entrega rápida','Pedido tratado com prioridade'],['card','Pagamento seguro','Pix e Mercado Pago'],['refresh','Reembolso grátis',`Até ${CONFIG.refundDays} dias após recebimento`],['headset','Suporte','Atendimento pela central']];
  return `<section class="service-row section"><div class="container"><div class="service-grid">${items.map(item => `<div class="service-card"><span data-icon="${item[0]}"></span><div><strong>${item[1]}</strong><span>${item[2]}</span></div></div>`).join('')}</div></div></section>`;
}
function categoryCards(){ return `<section class="section"><div class="container"><div class="section__head"><div><h2>Categorias em destaque</h2><p>Escolha uma seção e veja produtos filtrados na hora.</p></div><a href="#/category?id=all" data-action="route">Ver todas</a></div><div class="category-grid stagger">${categories.map(c => `<button class="category-card" data-action="filter-category" data-category="${c.id}"><span data-icon="${c.icon}"></span><strong>${c.name}</strong></button>`).join('')}</div></div></section>`; }
function productCard(product){
  const fav = favorites.includes(product.id) ? 'active' : '';
  return `<article class="product-card" data-product-id="${product.id}"><div class="product-card__media"><span class="badge">-${product.discount || 0}%</span><button class="heart ${fav}" data-action="favorite" data-id="${product.id}" aria-label="Favoritar ${escapeAttr(product.name)}"><span data-icon="heart"></span></button><img src="${product.image}" alt="${escapeAttr(product.name)}" loading="lazy" /></div><div class="product-card__body"><h3>${escapeHtml(product.name)}</h3><div class="product-card__meta"><span>${Number(product.rating || 4.8).toFixed(1)} estrelas</span><span>${number(product.sales)} vendidos</span></div><div class="product-card__price"><span class="price">${money(product.price)}</span><span class="old-price">${money(product.oldPrice || product.price)}</span></div><div class="product-card__actions"><button class="btn btn--dark" data-action="add-cart" data-id="${product.id}">Adicionar</button><button class="icon-btn" data-action="open-product" data-id="${product.id}" aria-label="Ver produto"><span data-icon="eye"></span></button></div></div></article>`;
}
function productSection(title, subtitle, list, link='#/offers'){ return `<section class="section"><div class="container"><div class="section__head"><div><h2>${title}</h2><p>${subtitle}</p></div><a href="${link}" data-action="route">Ver todos</a></div><div class="product-grid stagger">${list.map(productCard).join('')}</div></div></section>`; }
function loadingBanner(){ return !productsLoaded ? `<div class="container"><div class="mp-note"><strong>Conectando ao Firebase...</strong><p>Carregando produtos reais do Firestore.</p></div></div>` : ''; }
function renderHome(){
  const productsActive = activeProducts();
  const offers = [...productsActive].sort((a,b)=>b.discount-a.discount).slice(0,12);
  const best = [...productsActive].sort((a,b)=>b.sales-a.sales).slice(0,12);
  const news = [...productsActive].sort((a,b)=>millis(b.createdAt)-millis(a.createdAt)).slice(0,12);
  app.innerHTML = `${hero()}${loadingBanner()}${serviceRow()}${categoryCards()}<section class="section"><div class="container"><div class="section__head"><div><h2>Ofertas do dia</h2><p>Termina em <span class="flash-time" id="flash-time">08:45:32</span></p></div><a href="#/offers" data-action="route">Ver todas</a></div><div class="product-grid stagger">${offers.map(productCard).join('')}</div></div></section>${productSection('Mais vendidos','Itens que mais recebem pedidos na SHOPVOID.', best, '#/best')}${productSection('Novidades','Novas entradas no catálogo com visual clean.', news, '#/new')}`;
  startFlashTimer();
}
function renderCatalog({title, subtitle, filter=()=>true, sort=(a,b)=>a.name.localeCompare(b.name)}){
  const list = activeProducts().filter(filter).sort(sort); const {query} = parseQueryRoute(); const page = Math.max(parseInt(query.get('page') || '1', 10), 1); const perPage = 12; const pages = Math.max(Math.ceil(list.length / perPage), 1); const slice = list.slice((page-1)*perPage, page*perPage);
  app.innerHTML = `<section class="section"><div class="container"><div class="section__head"><div><h2>${title}</h2><p>${subtitle}</p></div><span class="flash-time">${list.length} produtos</span></div>${filterBar()}${slice.length ? `<div class="product-grid stagger">${slice.map(productCard).join('')}</div>${pagination(page,pages)}` : empty('package','Nenhum produto','Use o admin para publicar o catálogo no Firebase.')}</div></section>`;
}
function renderSearch(term){ const clean = term.trim().toLowerCase(); const list = activeProducts().filter(product => product.name.toLowerCase().includes(clean) || product.category.includes(clean) || String(product.tag || '').toLowerCase().includes(clean)); app.innerHTML = `<section class="section"><div class="container"><div class="section__head"><div><h2>Resultado de busca</h2><p>${list.length} produto(s) para "${escapeHtml(term)}"</p></div><a href="#/" data-action="route">Voltar ao início</a></div>${filterBar()}${list.length ? `<div class="product-grid stagger">${list.map(productCard).join('')}</div>` : empty('search','Nada encontrado','Tente buscar por moda, gamer, smartphone, casa ou beleza.')}</div></section>`; }
function renderCategory(categoryId){ const category = categories.find(c=>c.id===categoryId); if(!category || categoryId === 'all') return renderCatalog({title:'Todos os produtos', subtitle:'Catálogo completo da SHOPVOID.'}); const list = activeProducts().filter(product => product.category === categoryId); app.innerHTML = `<section class="section"><div class="container"><div class="section__head"><div><h2>${category.name}</h2><p>${list.length} produtos encontrados nessa categoria.</p></div><a href="#/" data-action="route">Início</a></div>${filterBar()}${list.length ? `<div class="product-grid stagger">${list.map(productCard).join('')}</div>` : empty('package','Sem produtos nessa categoria','Cadastre produtos pelo painel admin ou vendedor.')}</div></section>`; }
function filterBar(){ return `<div class="filters">${categories.map(c=>`<button class="filter-chip" data-action="filter-category" data-category="${c.id}">${c.name}</button>`).join('')}<button class="filter-chip" data-action="sort-low">Menor preço</button><button class="filter-chip" data-action="sort-high">Maior preço</button></div>`; }
function pagination(page,pages){ if(pages <= 1) return ''; const current = route().split('?')[0]; return `<div class="filters" style="justify-content:center;margin-top:22px">${Array.from({length:pages},(_,i)=>`<a class="filter-chip ${page===i+1?'active':''}" href="#/${current}?page=${i+1}" data-action="route">Página ${i+1}</a>`).join('')}</div>`; }
function empty(icon,title,copy){ return `<div class="empty-state"><div><span data-icon="${icon}"></span><h3>${title}</h3><p>${copy}</p></div></div>`; }
function startFlashTimer(){ const el = document.querySelector('#flash-time'); if(!el) return; let seconds = 8*3600 + 45*60 + 32; clearInterval(window.__shopvoidTimer); window.__shopvoidTimer = setInterval(()=>{ seconds = Math.max(0, seconds-1); const h = String(Math.floor(seconds/3600)).padStart(2,'0'); const m = String(Math.floor((seconds%3600)/60)).padStart(2,'0'); const s = String(seconds%60).padStart(2,'0'); if(el) el.textContent = `${h}:${m}:${s}`; },1000); }

function updateCartUI(){
  const count = cart.reduce((sum,item)=>sum+item.qty,0); const countEl = document.querySelector('#cart-count');
  if(countEl){ countEl.textContent = count; countEl.classList.add('pulse-add'); setTimeout(()=>countEl.classList.remove('pulse-add'), 450); }
  const lines = getCartLines(); const list = document.querySelector('#cart-items');
  if(list){ list.innerHTML = lines.length ? lines.map(line => `<div class="cart-line"><img src="${line.product.image}" alt="${escapeAttr(line.product.name)}"><div><h4>${escapeHtml(line.product.name)}</h4><small>${money(line.product.price)} cada</small><div class="qty" style="margin-top:8px"><button data-action="cart-dec" data-id="${line.product.id}">-</button><span>${line.qty}</span><button data-action="cart-inc" data-id="${line.product.id}">+</button></div></div><button class="icon-btn" data-action="cart-remove" data-id="${line.product.id}" aria-label="Remover"><span data-icon="trash"></span></button></div>`).join('') : empty('cart','Seu carrinho está vazio','Adicione produtos para finalizar a compra.'); renderIcons(list); }
  const subtotalEl = document.querySelector('#cart-subtotal'); const shippingEl = document.querySelector('#cart-shipping');
  if(subtotalEl) subtotalEl.textContent = money(subtotal()); if(shippingEl) shippingEl.textContent = shipping() === 0 ? 'Grátis' : money(shipping());
}
function openCart(){ document.querySelector('#cart-drawer').classList.add('open'); document.querySelector('#cart-drawer').setAttribute('aria-hidden','false'); updateCartUI(); }
function closeCart(){ document.querySelector('#cart-drawer').classList.remove('open'); document.querySelector('#cart-drawer').setAttribute('aria-hidden','true'); }
function addCart(id, qty=1){ const product = byId(id); if(!product) return toast('Produto não encontrado', 'alert'); const item = cart.find(line => line.id === id); if(item) item.qty += qty; else cart.push({id, qty}); saveCart(); toast('Produto adicionado ao carrinho'); }
function changeQty(id, delta){ const item = cart.find(line => line.id === id); if(!item) return; item.qty += delta; if(item.qty <= 0) cart = cart.filter(line => line.id !== id); saveCart(); }
function removeCart(id){ cart = cart.filter(line => line.id !== id); saveCart(); toast('Produto removido', 'trash'); }

function openProduct(id){
  const product = byId(id); if(!product) return;
  const root = document.querySelector('#modal-root'); root.className = 'modal-root open';
  root.innerHTML = `<div class="modal-backdrop" data-action="close-modal"></div><section class="modal-card"><div class="modal-head"><h3>Detalhes do produto</h3><button class="icon-btn" data-action="close-modal"><span data-icon="x"></span></button></div><div class="modal-body product-modal"><img src="${product.image}" alt="${escapeAttr(product.name)}"><div><span class="eyebrow" style="color:#111;background:#f2f2f2;border-color:#ddd"><span data-icon="award"></span>${escapeHtml(product.tag || 'Produto')}</span><h2>${escapeHtml(product.name)}</h2><p class="muted">Produto com ${Number(product.rating || 4.8).toFixed(1)} estrelas e ${number(product.sales)} vendas. Estoque atual: ${product.stock} unidades. Loja: ${escapeHtml(product.ownerName || 'SHOPVOID Oficial')}.</p><div class="product-card__price"><span class="price">${money(product.price)}</span><span class="old-price">${money(product.oldPrice || product.price)}</span></div><div class="service-grid" style="grid-template-columns:1fr;margin:18px 0"><div class="service-card"><span data-icon="truck"></span><div><strong>${product.freeShipping ? 'Frete grátis' : 'Frete calculado'}</strong><span>Frete grátis acima de ${money(CONFIG.freeShippingMinimum)}</span></div></div><div class="service-card"><span data-icon="refresh"></span><div><strong>Reembolso grátis</strong><span>Até ${CONFIG.refundDays} dias após recebimento.</span></div></div></div><button class="btn btn--dark btn--full" data-action="add-cart" data-id="${product.id}">Adicionar ao carrinho</button><button class="btn btn--ghost btn--full" style="margin-top:10px" data-action="buy-now" data-id="${product.id}">Comprar agora</button></div></div></section>`;
  renderIcons(root);
}
function closeModal(){ const root = document.querySelector('#modal-root'); root.className='modal-root'; root.innerHTML=''; }

function openLogin(){
  const root = document.querySelector('#modal-root'); root.className = 'modal-root open';
  if(firebaseUser){
    root.innerHTML = `<div class="modal-backdrop" data-action="close-modal"></div><section class="modal-card modal-card--small"><div class="modal-head"><h3>Minha conta</h3><button class="icon-btn" data-action="close-modal"><span data-icon="x"></span></button></div><div class="modal-body"><p class="muted">Conectado como <strong>${escapeHtml(firebaseUser.email)}</strong>.</p><div style="display:grid;grid-template-columns:1fr 1fr;gap:12px"><a class="btn btn--dark" href="#/orders" data-action="route">Meus pedidos</a><button class="btn btn--ghost" data-action="logout-user">Sair</button></div><div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:12px"><button class="btn btn--ghost" data-action="seller-access">Acesso Vendedor</button><button class="btn btn--ghost" data-action="admin-access">Acesso Admin</button></div></div></section>`;
  } else {
    root.innerHTML = `<div class="modal-backdrop" data-action="close-modal"></div><section class="modal-card modal-card--small"><div class="modal-head"><h3>Minha conta</h3><button class="icon-btn" data-action="close-modal"><span data-icon="x"></span></button></div><div class="modal-body"><p class="muted">Agora o acesso é real pelo Firebase Auth. Use e-mail e senha para entrar ou criar conta.</p><div class="checkout-form" style="grid-template-columns:1fr"><div class="field"><label>Nome</label><input id="login-name" placeholder="Seu nome"></div><div class="field"><label>E-mail</label><input id="login-email" type="email" autocomplete="email" placeholder="email@exemplo.com"></div><div class="field"><label>Senha</label><input id="login-password" type="password" autocomplete="current-password" placeholder="mínimo 6 caracteres"></div><div style="display:grid;grid-template-columns:1fr 1fr;gap:12px"><button class="btn btn--dark" data-action="client-login">Entrar cliente</button><button class="btn btn--ghost" data-action="client-register">Criar cliente</button></div><div style="display:grid;grid-template-columns:1fr 1fr;gap:12px"><button class="btn btn--ghost" data-action="seller-access">Acesso Vendedor</button><button class="btn btn--ghost" data-action="admin-access">Acesso Admin</button></div></div></div></section>`;
  }
  renderIcons(root);
}
async function clientAuth(mode){
  const name = document.querySelector('#login-name')?.value.trim() || 'Cliente';
  const email = document.querySelector('#login-email')?.value.trim().toLowerCase();
  const password = document.querySelector('#login-password')?.value || '';
  if(!email || password.length < 6) return toast('Informe e-mail e senha com 6+ caracteres', 'alert');
  try{
    const credential = mode === 'register' ? await createUserWithEmailAndPassword(auth, email, password) : await signInWithEmailAndPassword(auth, email, password);
    await setDoc(doc(db, 'users', credential.user.uid), {email, name, role:'buyer', updatedAt: Date.now(), createdAt: Date.now()}, {merge:true});
    closeModal(); toast(mode === 'register' ? 'Cliente criado' : 'Cliente conectado');
    setRoute('/orders');
  }catch(error){ toast(firebaseMessage(error), 'alert'); }
}
async function logoutAll(){ try{ await signOut(auth); }catch{} adminVerified = false; local.remove('shopvoid.adminVerified'); toast('Sessão encerrada'); render(); }

function renderCheckout(){
  const lines = getCartLines();
  app.innerHTML = `<section class="section"><div class="container"><div class="section__head"><div><h2>Checkout seguro</h2><p>Finalize com Pix direto ou Mercado Pago.</p></div><a href="#/" data-action="route">Continuar comprando</a></div><div class="split-page"><div class="panel"><div class="panel__head"><h3>Dados de entrega</h3></div><div class="panel__body">${lines.length ? checkoutForm() : empty('cart','Carrinho vazio','Adicione produtos antes de finalizar a compra.')}</div></div><aside class="panel summary-card"><div class="panel__head"><h3>Resumo</h3></div><div class="panel__body">${cartSummary()}${lines.length ? paymentBox() : ''}</div></aside></div></div></section>`;
}
function checkoutForm(){
  const email = firebaseUser?.email || '';
  const name = userProfile?.name || '';
  return `<div class="checkout-form"><div class="field"><label>Nome</label><input id="customer-name" value="${escapeAttr(name)}" placeholder="Nome completo"></div><div class="field"><label>E-mail</label><input id="customer-email" type="email" value="${escapeAttr(email)}" placeholder="email@exemplo.com"></div><div class="field"><label>Telefone</label><input id="customer-phone" placeholder="(00) 00000-0000"></div><div class="field"><label>CEP</label><input id="customer-cep" placeholder="00000-000"></div><div class="field full"><label>Endereço</label><input id="customer-address" placeholder="Rua, número, bairro, cidade e estado"></div><div class="field full"><label>Complemento</label><input id="customer-complement" placeholder="Apto, casa, referência"></div></div>`;
}
function cartSummary(){ const lines = getCartLines(); return `${lines.length ? lines.map(line=>`<div class="total-line"><span>${escapeHtml(line.product.name)} x${line.qty}</span><strong>${money(line.product.price*line.qty)}</strong></div>`).join('') : empty('cart','Sem itens','Seu carrinho está vazio.')}<div class="total-line muted"><span>Subtotal</span><span>${money(subtotal())}</span></div><div class="total-line muted"><span>Frete</span><span>${shipping() === 0 ? 'Grátis' : money(shipping())}</span></div><div class="total-line"><span>Total</span><strong>${money(total())}</strong></div>`; }
function paymentBox(){
  return `<div class="payment-tabs"><button class="payment-tab ${currentPaymentTab==='pix'?'active':''}" data-action="payment-tab" data-tab="pix">Pix</button><button class="payment-tab ${currentPaymentTab==='mp'?'active':''}" data-action="payment-tab" data-tab="mp">Mercado Pago</button></div>${currentPaymentTab === 'pix' ? `<div class="pix-box"><strong>Pix manual</strong><p class="muted">Faça o Pix para o recebedor abaixo e depois clique em confirmar pedido.</p><div class="pix-key"><span>${CONFIG.pixKey}</span><button class="btn btn--small" data-action="copy-pix"><span data-icon="copy"></span>Copiar</button></div><small>Nome Pix: ${CONFIG.pixReceiver}</small><button class="btn btn--dark btn--full" data-action="place-order">Confirmar pedido Pix</button></div>` : `<div class="mp-note"><strong>Mercado Pago</strong><p>Para cartão e Pix automático, configure <code>MERCADO_PAGO_ACCESS_TOKEN</code> na Vercel. O cliente será enviado para o Checkout Pro.</p><button class="btn btn--dark btn--full" data-action="mp-checkout">Pagar com Mercado Pago</button></div>`}`;
}
function collectCustomer(){ return {name: document.querySelector('#customer-name')?.value.trim() || userProfile?.name || 'Cliente', email: document.querySelector('#customer-email')?.value.trim().toLowerCase() || firebaseUser?.email || '', phone: document.querySelector('#customer-phone')?.value.trim() || '', cep: document.querySelector('#customer-cep')?.value.trim() || '', address: document.querySelector('#customer-address')?.value.trim() || '', complement: document.querySelector('#customer-complement')?.value.trim() || ''}; }
async function placeOrder(){
  const lines = getCartLines(); if(!lines.length) return toast('Carrinho vazio', 'alert');
  if(!firebaseUser) return toast('Entre como cliente antes de finalizar', 'alert');
  const customer = collectCustomer(); if(!customer.name || !customer.email || !customer.address) return toast('Preencha nome, e-mail e endereço', 'alert');
  const items = lines.map(line => ({id: line.product.id, name: line.product.name, price: line.product.price, qty: line.qty, sellerEmail: line.product.ownerEmail || CONFIG.adminEmail, sellerName: line.product.ownerName || 'SHOPVOID'}));
  const sellerEmails = [...new Set(items.map(item => item.sellerEmail).filter(Boolean))];
  const visibleTo = [...new Set([firebaseUser.email, ...sellerEmails, CONFIG.adminEmail].filter(Boolean))];
  const order = {buyerUid: firebaseUser.uid, buyerEmail: firebaseUser.email, sellerEmails, visibleTo, customer, items, subtotal: subtotal(), shipping: shipping(), total: total(), payment: currentPaymentTab === 'pix' ? 'Pix manual' : 'Mercado Pago', status:'Aguardando pagamento', createdAt: Date.now()};
  try{ await addDoc(collection(db, 'orders'), order); cart = []; saveCart(); toast('Pedido salvo no Firebase'); setRoute('/orders'); }
  catch(error){ toast(firebaseMessage(error), 'alert'); }
}
async function mercadoPagoCheckout(){ const lines = getCartLines(); if(!lines.length) return toast('Carrinho vazio', 'alert'); try{ const res = await fetch('/api/create-payment', {method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify({items:lines.map(line=>({title:line.product.name,quantity:line.qty,unit_price:line.product.price})), customer:collectCustomer(), total:total()})}); const data = await res.json(); if(data.init_point) window.location.href = data.init_point; else toast(data.message || 'Configure o token do Mercado Pago na Vercel', 'alert'); }catch(error){ toast('API de pagamento indisponível no modo local', 'alert'); } }
function renderOrders(){ const label = firebaseUser ? `Pedidos de ${firebaseUser.email}` : 'Entre na sua conta para ver pedidos'; app.innerHTML = `<section class="section"><div class="container"><div class="section__head"><div><h2>Meus pedidos</h2><p>${label}</p></div><a href="#/checkout" data-action="route">Checkout</a></div><div class="panel"><div class="panel__body">${firebaseUser ? (orders.length ? orders.map(orderCard).join('') : empty('package','Nenhum pedido encontrado','Quando você finalizar uma compra, ela aparecerá aqui.')) : empty('user','Login necessário','Clique em Minha conta para entrar ou criar sua conta.')}</div></div></div></section>`; }
function orderCard(order){ return `<div class="site-card"><div><strong>${escapeHtml(order.id)} — ${money(order.total)}</strong><span>${fmtDate(order.createdAt)} · ${escapeHtml(order.payment)} · ${escapeHtml(order.status)}</span><p class="muted">${(order.items || []).map(item=>`${escapeHtml(item.name)} x${item.qty}`).join('<br>')}</p></div><button class="btn btn--small" data-action="reorder" data-id="${order.id}">Comprar novamente</button></div>`; }

function renderComplaints(){
  app.innerHTML = `<section class="section"><div class="container"><div class="section__head"><div><h2>Reclame aqui</h2><p>Central de reclamações e suporte para clientes SHOPVOID.</p></div><a href="#/orders" data-action="route">Ver pedidos</a></div><div class="split-page"><div class="panel"><div class="panel__head"><h3>Abrir reclamação</h3></div><div class="panel__body"><div class="checkout-form"><div class="field"><label>Nome</label><input id="complaint-name" value="${escapeAttr(userProfile?.name || '')}" placeholder="Seu nome"></div><div class="field"><label>E-mail</label><input id="complaint-email" type="email" value="${escapeAttr(firebaseUser?.email || '')}" placeholder="email@exemplo.com"></div><div class="field"><label>Número do pedido</label><input id="complaint-order" placeholder="VOID-0000000"></div><div class="field"><label>Assunto</label><input id="complaint-subject" placeholder="Entrega, reembolso, produto..."></div><div class="field full"><label>Mensagem</label><textarea id="complaint-message" placeholder="Explique o problema com detalhes"></textarea></div><button class="btn btn--dark btn--full full" data-action="submit-complaint">Enviar reclamação</button></div></div></div><aside class="panel summary-card"><div class="panel__head"><h3>Status</h3></div><div class="panel__body"><p class="muted">Sua reclamação será salva no Firestore e aparecerá no painel admin.</p><div class="mp-note"><strong>Suporte real</strong><p>O admin vê todas as reclamações, pode marcar como resolvida e excluir quando necessário.</p></div></div></aside></div></div></section>`;
}
async function submitComplaint(){ const complaint = {id:`REC-${Date.now().toString().slice(-6)}`, name: document.querySelector('#complaint-name')?.value.trim() || '', email: document.querySelector('#complaint-email')?.value.trim() || '', order: document.querySelector('#complaint-order')?.value.trim() || '', subject: document.querySelector('#complaint-subject')?.value.trim() || '', message: document.querySelector('#complaint-message')?.value.trim() || '', status:'Aberto', createdAt: Date.now()}; if(!complaint.name || !complaint.email || !complaint.subject || !complaint.message) return toast('Preencha os campos obrigatórios', 'alert'); try{ await setDoc(doc(db, 'complaints', complaint.id), complaint); toast('Reclamação enviada'); renderComplaints(); }catch(error){ toast(firebaseMessage(error), 'alert'); } }

function renderAdmin(){ if(!isAdmin()) return renderAdminLogin(); app.innerHTML = `<section class="section"><div class="container"><div class="section__head"><div><h2>Painel admin</h2><p>Admin: ${CONFIG.adminName} · ${CONFIG.adminEmail}</p></div><button class="btn btn--ghost" data-action="logout-user">Sair</button></div><div class="admin-layout"><aside class="admin-sidebar"><h3>SHOPVOID</h3>${adminTabButton('overview','chart','Visão geral')}${adminTabButton('products','package','Produtos')}${adminTabButton('orders','cart','Pedidos')}${adminTabButton('complaints','alert','Reclamações')}${adminTabButton('sites','sites','Outros sites')}${adminTabButton('settings','settings','Configurações')}</aside><div id="admin-content">${adminContent()}</div></div></div></section>`; }
function renderAdminLogin(){ app.innerHTML = `<section class="section"><div class="container"><div class="panel" style="max-width:580px;margin:40px auto"><div class="panel__head"><h2>Entrar no admin</h2></div><div class="panel__body"><p class="muted">Agora o admin precisa de login Firebase + código de acesso da Vercel. Crie o usuário admin no Firebase Authentication com seu e-mail.</p><div class="checkout-form" style="grid-template-columns:1fr"><div class="field"><label>E-mail admin</label><input id="admin-email" type="email" autocomplete="username" placeholder="Digite o e-mail admin"></div><div class="field"><label>Senha Firebase Auth</label><input id="admin-password" type="password" autocomplete="current-password" placeholder="Senha criada no Firebase Auth"></div><div class="field"><label>Código admin da Vercel</label><input id="admin-code" type="password" placeholder="ADMIN_ACCESS_CODE"></div><button class="btn btn--dark" data-action="admin-login">Entrar no painel</button></div><div class="mp-note" style="margin-top:16px"><strong>Configuração necessária</strong><p>Defina <code>ADMIN_EMAIL</code> e <code>ADMIN_ACCESS_CODE</code> na Vercel e crie esse mesmo e-mail no Firebase Authentication.</p></div></div></div></div></section>`; }
async function secureAdminLogin(){
  const email = document.querySelector('#admin-email')?.value.trim().toLowerCase(); const password = document.querySelector('#admin-password')?.value || ''; const accessCode = document.querySelector('#admin-code')?.value || '';
  if(!email || !password || !accessCode) return toast('Preencha e-mail, senha e código', 'alert');
  const button = document.querySelector('[data-action="admin-login"]'); if(button) { button.disabled = true; button.textContent = 'Verificando...'; }
  try{
    const response = await fetch('/api/admin-login', {method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify({ email, accessCode })});
    const data = await response.json().catch(() => ({}));
    if(!response.ok || !data.ok) throw new Error(data.message || 'Admin não autorizado');
    const credential = await signInWithEmailAndPassword(auth, email, password);
    adminVerified = true; local.set('shopvoid.adminVerified', true);
    await setDoc(doc(db, 'users', credential.user.uid), {email, name: CONFIG.adminName, role:'admin', updatedAt: Date.now()}, {merge:true});
    toast('Admin conectado'); listenForUser(); renderAdmin();
  }catch(error){ toast(firebaseMessage(error), 'alert'); }
  finally{ if(button) { button.disabled = false; button.textContent = 'Entrar no painel'; } }
}
function adminTabButton(id, icon, label){ return `<button class="admin-tab ${currentAdminTab===id?'active':''}" data-action="admin-tab" data-tab="${id}"><span data-icon="${icon}"></span>${label}</button>`; }
function adminContent(){ if(currentAdminTab === 'products') return adminProducts(); if(currentAdminTab === 'orders') return adminOrders(); if(currentAdminTab === 'complaints') return adminComplaints(); if(currentAdminTab === 'sites') return adminSites(); if(currentAdminTab === 'settings') return adminSettings(); return adminOverview(); }
function adminOverview(){ const revenue = orders.reduce((sum,order)=>sum+Number(order.total || 0),0); return `<div class="admin-grid"><div class="stat"><small>Produtos</small><strong>${products.length}</strong></div><div class="stat"><small>Pedidos</small><strong>${orders.length}</strong></div><div class="stat"><small>Reclamações</small><strong>${complaints.length}</strong></div><div class="stat"><small>Receita</small><strong>${money(revenue)}</strong></div></div><div class="panel"><div class="panel__head"><h3>Resumo da loja</h3><button class="btn btn--dark btn--small" data-action="seed-products">Enviar catálogo padrão ao Firebase</button></div><div class="panel__body"><p class="muted">Use a aba Produtos para editar, excluir, pausar e adicionar itens. Use Outros sites para divulgar seus outros projetos Void.</p>${productMiniTable(activeProducts().slice(0,8))}</div></div>`; }
function productMiniTable(list){ return `<table class="admin-table"><thead><tr><th>Produto</th><th>Preço</th><th>Estoque</th><th></th></tr></thead><tbody>${list.map(product=>`<tr><td><div class="table-product"><img src="${product.image}" alt="${escapeAttr(product.name)}"><div><strong>${escapeHtml(product.name)}</strong><br><small>${escapeHtml(product.tag || 'Produto')} · ${escapeHtml(product.ownerName || 'SHOPVOID Oficial')}</small></div></div></td><td>${money(product.price)}</td><td>${product.stock}</td><td class="table-actions"><button class="btn btn--small" data-action="edit-product" data-id="${product.id}">Editar</button><button class="btn btn--small btn--danger" data-action="delete-product" data-id="${product.id}">Excluir</button></td></tr>`).join('')}</tbody></table>`; }
function adminProducts(){ return `<div class="panel"><div class="panel__head"><h3>Editar produtos</h3><button class="btn btn--dark btn--small" data-action="new-product"><span data-icon="plus"></span>Novo produto</button></div><div class="panel__body"><div id="product-form-wrap">${productForm()}</div>${productMiniTable(products)}</div></div>`; }
function productForm(product={}, mode='admin'){
  const imageOptions = ['headphone.svg','smartphone.svg','speaker.svg','watch.svg','dryer.svg','sneaker.svg','backpack.svg','camera.svg','keyboard.svg','mouse.svg','monitor.svg','lamp.svg','bottle.svg','pan.svg','chair.svg','shirt.svg','hoodie.svg','perfume.svg','skincare.svg','toy.svg','tablet.svg','earbuds.svg','case.svg','charger.svg','tripod.svg','organizer.svg','bag.svg','glasses.svg','ringlight.svg','mic.svg','ssd.svg','router.svg','scale.svg','rug.svg','airfryer.svg','joystick.svg'];
  const selectedImage = product.image ? product.image.split('/').pop() : 'headphone.svg';
  return `<div class="panel" style="box-shadow:none;margin-bottom:18px"><div class="panel__head"><h3>${product.id ? 'Editando produto' : 'Novo produto'}</h3></div><div class="panel__body"><div class="form-grid"><input type="hidden" id="product-id" value="${escapeAttr(product.id || '')}"><div class="field"><label>Nome</label><input id="product-name" value="${escapeAttr(product.name || '')}" placeholder="Nome do produto"></div><div class="field"><label>Categoria</label><select id="product-category">${categories.map(c=>`<option value="${c.id}" ${product.category===c.id?'selected':''}>${c.name}</option>`).join('')}</select></div><div class="field"><label>Imagem</label><select id="product-image">${imageOptions.map(img=>`<option value="${img}" ${selectedImage===img?'selected':''}>${img}</option>`).join('')}</select></div><div class="field"><label>Preço</label><input id="product-price" type="number" min="0" step="0.01" value="${product.price ?? ''}" placeholder="99.90"></div><div class="field"><label>Preço antigo</label><input id="product-old" type="number" min="0" step="0.01" value="${product.oldPrice ?? ''}" placeholder="149.90"></div><div class="field"><label>Desconto %</label><input id="product-discount" type="number" min="0" max="90" value="${product.discount ?? 0}"></div><div class="field"><label>Estoque</label><input id="product-stock" type="number" min="0" value="${product.stock ?? 10}"></div><div class="field"><label>Etiqueta</label><input id="product-tag" value="${escapeAttr(product.tag || '')}" placeholder="Oferta"></div><div class="field"><label>Status</label><select id="product-active"><option value="true" ${product.active!==false?'selected':''}>Ativo</option><option value="false" ${product.active===false?'selected':''}>Pausado</option></select></div><button class="btn btn--dark full" data-action="${mode === 'seller' ? 'seller-save-product' : 'save-product'}">Salvar produto</button></div></div></div>`;
}
function readProductForm(existing, owner){ const id = document.querySelector('#product-id')?.value || `produto-${Date.now()}`; const name = document.querySelector('#product-name')?.value.trim(); const price = parseFloat(document.querySelector('#product-price')?.value || '0'); if(!name || price <= 0){ toast('Informe nome e preço válido', 'alert'); return null; } return {id, name, category: document.querySelector('#product-category').value, image: `./src/assets/products/${document.querySelector('#product-image').value}`, price, oldPrice: parseFloat(document.querySelector('#product-old').value || price), discount: parseInt(document.querySelector('#product-discount').value || '0', 10), rating: existing?.rating || 4.8, sales: existing?.sales || 0, freeShipping: price >= CONFIG.freeShippingMinimum, imported: existing?.imported || false, tag: document.querySelector('#product-tag').value.trim() || 'Produto', stock: parseInt(document.querySelector('#product-stock').value || '0', 10), active: document.querySelector('#product-active').value === 'true', ownerEmail: owner.email, ownerName: owner.name, createdAt: existing?.createdAt || Date.now(), updatedAt: Date.now()}; }
async function saveProductFromForm(){ if(!isAdmin()) return renderAdminLogin(); const existingId = document.querySelector('#product-id')?.value || ''; const existing = existingId ? byId(existingId) : null; const owner = existing ? {email: existing.ownerEmail || CONFIG.adminEmail, name: existing.ownerName || 'SHOPVOID Oficial'} : {email: CONFIG.adminEmail, name:'SHOPVOID Oficial'};
  const product = readProductForm(existing, owner); if(!product) return; try{ await setDoc(doc(db, 'products', product.id), product, {merge:true}); toast('Produto salvo no Firestore'); renderAdmin(); }catch(error){ toast(firebaseMessage(error), 'alert'); } }
function editProduct(id){ currentAdminTab = 'products'; renderAdmin(); const product = byId(id); const wrap = document.querySelector('#product-form-wrap'); if(product && wrap){ wrap.innerHTML = productForm(product); renderIcons(wrap); wrap.scrollIntoView({behavior:'smooth', block:'start'}); } }
async function deleteProduct(id){ if(!isAdmin()) return renderAdminLogin(); const product = byId(id); if(!product) return; if(confirm(`Excluir ${product.name}?`)){ try{ await deleteDoc(doc(db, 'products', id)); cart = cart.filter(item => item.id !== id); saveCart(); toast('Produto excluído', 'trash'); renderAdmin(); }catch(error){ toast(firebaseMessage(error), 'alert'); } } }
function newProduct(){ const wrap = document.querySelector('#product-form-wrap'); if(wrap){ wrap.innerHTML = productForm(); renderIcons(wrap); wrap.scrollIntoView({behavior:'smooth'}); } }
function adminOrders(){ return `<div class="panel"><div class="panel__head"><h3>Pedidos</h3><span class="flash-time">${orders.length} pedidos</span></div><div class="panel__body">${orders.length ? `<table class="admin-table"><thead><tr><th>Pedido</th><th>Cliente</th><th>Total</th><th>Status</th></tr></thead><tbody>${orders.map(order=>`<tr><td><strong>${escapeHtml(order.id)}</strong><br><small>${fmtDate(order.createdAt)}</small></td><td>${escapeHtml(order.customer?.name || 'Cliente')}<br><small>${escapeHtml(order.customer?.email || '')}</small></td><td>${money(order.total)}</td><td><select data-action="order-status" data-id="${order.id}"><option ${order.status==='Aguardando pagamento'?'selected':''}>Aguardando pagamento</option><option ${order.status==='Pago'?'selected':''}>Pago</option><option ${order.status==='Preparando'?'selected':''}>Preparando</option><option ${order.status==='Enviado'?'selected':''}>Enviado</option><option ${order.status==='Entregue'?'selected':''}>Entregue</option><option ${order.status==='Reembolsado'?'selected':''}>Reembolsado</option></select></td></tr>`).join('')}</tbody></table>` : empty('package','Sem pedidos','Os pedidos aparecem aqui depois do checkout.')}</div></div>`; }
function adminComplaints(){ return `<div class="panel"><div class="panel__head"><h3>Reclamações</h3><span class="flash-time">${complaints.length} chamadas</span></div><div class="panel__body">${complaints.length ? complaints.map(c=>`<div class="site-card"><div><strong>${escapeHtml(c.id)} — ${escapeHtml(c.subject)}</strong><span>${escapeHtml(c.name)} · ${escapeHtml(c.email)} · Pedido: ${escapeHtml(c.order || 'não informado')} · ${escapeHtml(c.status)}</span><p class="muted">${escapeHtml(c.message)}</p></div><div class="table-actions"><button class="btn btn--small" data-action="resolve-complaint" data-id="${c.id}">Resolver</button><button class="btn btn--small btn--danger" data-action="delete-complaint" data-id="${c.id}">Excluir</button></div></div>`).join('') : empty('alert','Nenhuma reclamação','A central está limpa.')}</div></div>`; }
function adminSites(){ return `<div class="panel"><div class="panel__head"><h3>Outros sites Void</h3></div><div class="panel__body"><div class="form-grid" style="margin-bottom:18px"><div class="field"><label>Nome</label><input id="site-name" placeholder="Nome do site"></div><div class="field"><label>URL</label><input id="site-url" placeholder="https://seusite.com"></div><div class="field"><label>Descrição</label><input id="site-description" placeholder="O que esse site faz"></div><button class="btn btn--dark full" data-action="add-site">Adicionar site</button></div>${sites.map(site=>`<div class="site-card"><div><strong>${escapeHtml(site.name)}</strong><span>${escapeHtml(site.description)}</span><br><a href="${escapeAttr(site.url)}" target="_blank" rel="noreferrer">${escapeHtml(site.url)}</a></div><button class="btn btn--small btn--danger" data-action="delete-site" data-id="${site.id}">Excluir</button></div>`).join('')}</div></div>`; }
function adminSettings(){ return `<div class="panel"><div class="panel__head"><h3>Configurações</h3></div><div class="panel__body"><div class="admin-grid"><div class="stat"><small>Loja</small><strong>${CONFIG.storeName}</strong></div><div class="stat"><small>Firebase</small><strong style="font-size:18px">${firebaseConfig.projectId}</strong></div><div class="stat"><small>Frete grátis</small><strong>${money(CONFIG.freeShippingMinimum)}</strong></div><div class="stat"><small>Reembolso</small><strong>${CONFIG.refundDays} dias</strong></div></div><div class="mp-note"><strong>Produção real</strong><p>Produtos, pedidos e reclamações estão no Firestore. Clientes, vendedores e admin entram pelo Firebase Auth. Confira as regras do Firestore no arquivo <code>firestore.rules</code>.</p></div></div></div>`; }
async function updateOrderStatus(id, status){ if(!isAdmin()) return toast('Apenas admin', 'alert'); try{ await updateDoc(doc(db, 'orders', id), {status, updatedAt: Date.now()}); toast('Status atualizado'); }catch(error){ toast(firebaseMessage(error), 'alert'); } }
async function resolveComplaint(id){ if(!isAdmin()) return toast('Apenas admin', 'alert'); try{ await updateDoc(doc(db, 'complaints', id), {status:'Resolvido', updatedAt: Date.now()}); toast('Reclamação resolvida'); }catch(error){ toast(firebaseMessage(error), 'alert'); } }
async function deleteComplaint(id){ if(!isAdmin()) return toast('Apenas admin', 'alert'); try{ await deleteDoc(doc(db, 'complaints', id)); toast('Reclamação excluída', 'trash'); }catch(error){ toast(firebaseMessage(error), 'alert'); } }
async function addSite(){ const name = document.querySelector('#site-name')?.value.trim(); const url = document.querySelector('#site-url')?.value.trim(); const description = document.querySelector('#site-description')?.value.trim(); if(!name || !url) return toast('Informe nome e URL do site', 'alert'); try{ const id = `site-${Date.now()}`; await setDoc(doc(db, 'sites', id), {id, name, url, description, createdAt: Date.now()}); toast('Site adicionado'); renderAdmin(); }catch(error){ toast(firebaseMessage(error), 'alert'); } }
async function deleteSite(id){ if(!isAdmin()) return toast('Apenas admin', 'alert'); try{ await deleteDoc(doc(db, 'sites', id)); toast('Site removido','trash'); }catch(error){ toast(firebaseMessage(error), 'alert'); } }
async function seedProducts(){ if(!isAdmin()) return renderAdminLogin(); if(!confirm('Enviar catálogo padrão para o Firestore? Isso cria/atualiza os produtos oficiais.')) return; try{ const batch = writeBatch(db); defaultProducts.forEach(item => { const product = {...item, ownerEmail: CONFIG.adminEmail, ownerName: 'SHOPVOID Oficial', active: true, updatedAt: Date.now()}; batch.set(doc(db, 'products', product.id), product, {merge:true}); }); await batch.commit(); toast('Catálogo publicado no Firebase'); }catch(error){ toast(firebaseMessage(error), 'alert'); } }

function renderSeller(){
  if(!sellerLogged()) return renderSellerLogin();
  const seller = currentSeller(); const mine = sellerProducts(); const sellerOrderList = sellerOrders(); const revenue = sellerOrderList.reduce((sum, order) => sum + order.items.reduce((lineSum, item) => lineSum + (item.price * item.qty), 0), 0);
  app.innerHTML = `<section class="section"><div class="container"><div class="section__head"><div><h2>Painel vendedor</h2><p>Loja: ${escapeHtml(seller.storeName || seller.name || 'Vendedor')} · ${escapeHtml(seller.email)}</p></div><div style="display:flex;gap:10px;flex-wrap:wrap"><a class="btn btn--ghost" href="#/" data-action="route">Voltar à loja</a><button class="btn btn--dark" data-action="logout-user">Sair</button></div></div><div class="admin-grid"><div class="stat"><small>Meus produtos</small><strong>${mine.length}</strong></div><div class="stat"><small>Produtos ativos</small><strong>${mine.filter(p=>p.active !== false).length}</strong></div><div class="stat"><small>Vendas dos meus itens</small><strong>${number(mine.reduce((s,p)=>s+p.sales,0))}</strong></div><div class="stat"><small>Receita estimada</small><strong>${money(revenue)}</strong></div></div><div class="split-page"><div class="panel"><div class="panel__head"><h3>Cadastrar / editar produto</h3><button class="btn btn--small btn--ghost" data-action="seller-new-product"><span data-icon="plus"></span>Novo</button></div><div class="panel__body"><div id="seller-product-form-wrap">${productForm({}, 'seller')}</div><div class="mp-note" style="margin-top:14px"><strong>Regra real do vendedor</strong><p>Este painel usa Firebase Auth + Firestore. O vendedor só grava produtos com <code>ownerEmail</code> igual ao e-mail logado.</p></div></div></div><aside class="panel summary-card"><div class="panel__head"><h3>Pedidos dos meus produtos</h3></div><div class="panel__body">${sellerOrderList.length ? sellerOrderList.map(sellerOrderCard).join('') : empty('package','Sem pedidos dos seus produtos','Quando alguém comprar seus itens, os pedidos aparecem aqui.')}</div></aside></div><div class="panel" style="margin-top:20px"><div class="panel__head"><h3>Meus produtos</h3><span class="flash-time">${mine.length} itens</span></div><div class="panel__body">${mine.length ? sellerProductTable(mine) : empty('package','Nenhum produto cadastrado','Cadastre seu primeiro produto no formulário acima.')}</div></div></div></section>`;
}
function renderSellerLogin(){ app.innerHTML = `<section class="section"><div class="container"><div class="panel" style="max-width:640px;margin:40px auto"><div class="panel__head"><h2>Acesso vendedor</h2></div><div class="panel__body"><p class="muted">Entre ou crie sua loja com Firebase Auth. Cada produto criado fica vinculado ao e-mail da loja.</p><div class="checkout-form" style="grid-template-columns:1fr"><div class="field"><label>Nome da loja</label><input id="seller-store" placeholder="Ex: Loja Tech Void"></div><div class="field"><label>E-mail do vendedor</label><input id="seller-email" type="email" autocomplete="email" placeholder="vendedor@exemplo.com"></div><div class="field"><label>Senha</label><input id="seller-password" type="password" autocomplete="current-password" placeholder="mínimo 6 caracteres"></div><div style="display:grid;grid-template-columns:1fr 1fr;gap:12px"><button class="btn btn--dark" data-action="seller-login">Entrar vendedor</button><button class="btn btn--ghost" data-action="seller-register">Criar loja</button></div></div><div class="mp-note" style="margin-top:16px"><strong>Produção</strong><p>Produtos e pedidos ficam no Firestore. As regras impedem vendedor de editar produtos de outro e-mail.</p></div></div></div></div></section>`; }
async function sellerAuth(mode){ const storeName = document.querySelector('#seller-store')?.value.trim() || 'Loja Void'; const email = document.querySelector('#seller-email')?.value.trim().toLowerCase(); const password = document.querySelector('#seller-password')?.value || ''; if(!email || password.length < 6) return toast('Informe e-mail e senha com 6+ caracteres', 'alert'); try{ const credential = mode === 'register' ? await createUserWithEmailAndPassword(auth, email, password) : await signInWithEmailAndPassword(auth, email, password); await setDoc(doc(db, 'users', credential.user.uid), {email, name:storeName, storeName, role:'seller', updatedAt: Date.now(), createdAt: Date.now()}, {merge:true}); await setDoc(doc(db, 'stores', credential.user.uid), {id: credential.user.uid, ownerEmail: email, name: storeName, storeName, active: true, updatedAt: Date.now()}, {merge:true}); toast(mode === 'register' ? 'Loja criada' : 'Vendedor conectado'); renderSeller(); }catch(error){ toast(firebaseMessage(error), 'alert'); } }
function sellerOrderCard(order){ const totalSeller = order.items.reduce((sum,item)=>sum + item.price * item.qty, 0); return `<div class="site-card"><div><strong>${escapeHtml(order.id)} — ${money(totalSeller)}</strong><span>${fmtDate(order.createdAt)} · ${escapeHtml(order.status)}</span><p class="muted">${order.items.map(item=>`${escapeHtml(item.name)} x${item.qty}`).join('<br>')}</p></div></div>`; }
function sellerProductTable(list){ return `<table class="admin-table"><thead><tr><th>Produto</th><th>Preço</th><th>Estoque</th><th></th></tr></thead><tbody>${list.map(product=>`<tr><td><div class="table-product"><img src="${product.image}" alt="${escapeAttr(product.name)}"><div><strong>${escapeHtml(product.name)}</strong><br><small>${escapeHtml(product.tag || 'Produto')} · ${product.active !== false ? 'Ativo' : 'Pausado'}</small></div></div></td><td>${money(product.price)}</td><td>${product.stock}</td><td class="table-actions"><button class="btn btn--small" data-action="seller-edit-product" data-id="${product.id}">Editar</button><button class="btn btn--small btn--danger" data-action="seller-delete-product" data-id="${product.id}">Excluir</button></td></tr>`).join('')}</tbody></table>`; }
function sellerNewProduct(){ const wrap = document.querySelector('#seller-product-form-wrap'); if(wrap){ wrap.innerHTML = productForm({}, 'seller'); renderIcons(wrap); wrap.scrollIntoView({behavior:'smooth'}); } }
function sellerEditProduct(id){ const product = byId(id); if(!canSellerManage(product)) return toast('Você só pode editar produtos da sua loja', 'alert'); const wrap = document.querySelector('#seller-product-form-wrap'); if(wrap){ wrap.innerHTML = productForm(product, 'seller'); renderIcons(wrap); wrap.scrollIntoView({behavior:'smooth', block:'start'}); } }
async function sellerSaveProductFromForm(){ const seller = currentSeller(); if(!seller) return renderSellerLogin(); const existingId = document.querySelector('#product-id')?.value || ''; const existing = existingId ? byId(existingId) : null; if(existing && !canSellerManage(existing)) return toast('Você não pode alterar produto de outro vendedor', 'alert'); const product = readProductForm(existing, {email: seller.email, name: seller.storeName || seller.name || 'Vendedor'}); if(!product) return; product.tag = document.querySelector('#product-tag').value.trim() || seller.storeName || 'Vendedor'; product.imported = existing?.imported || false; try{ await setDoc(doc(db, 'products', product.id), product, {merge:true}); toast('Produto do vendedor salvo no Firestore'); renderSeller(); }catch(error){ toast(firebaseMessage(error), 'alert'); } }
async function sellerDeleteProduct(id){ const product = byId(id); if(!canSellerManage(product)) return toast('Você só pode excluir produtos da sua loja', 'alert'); if(confirm(`Excluir ${product.name}?`)){ try{ await deleteDoc(doc(db, 'products', id)); cart = cart.filter(item => item.id !== id); saveCart(); toast('Produto excluído', 'trash'); renderSeller(); }catch(error){ toast(firebaseMessage(error), 'alert'); } } }

function toggleCategories(open){ const panel = document.querySelector('#category-panel'); panel.classList.toggle('open', open); panel.setAttribute('aria-hidden', open ? 'false':'true'); }
function renderCategoryPanel(){ const list = document.querySelector('#category-panel-list'); list.innerHTML = categories.map(c=>`<button data-action="filter-category" data-category="${c.id}"><span data-icon="${c.icon}"></span>${c.name}</button>`).join(''); renderIcons(list); }
function copyPix(){ navigator.clipboard?.writeText(CONFIG.pixKey); toast('Chave Pix copiada', 'copy'); }
function escapeHtml(text=''){ return String(text ?? '').replace(/[&<>'"]/g, m => ({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[m])); }
function escapeAttr(text=''){ return escapeHtml(text).replace(/`/g,'&#96;'); }
function reorder(id){ const order = orders.find(o=>o.id===id); if(!order) return; (order.items || []).forEach(item => addCart(item.id, item.qty)); openCart(); }
function sortCurrent(dir){ const cards = [...document.querySelectorAll('.product-card')]; const grid = cards[0]?.parentElement; if(!grid) return; cards.sort((a,b)=>{ const pa = byId(a.dataset.productId); const pb = byId(b.dataset.productId); return dir === 'low' ? pa.price - pb.price : pb.price - pa.price; }).forEach(card=>grid.appendChild(card)); toast(dir === 'low' ? 'Ordenado por menor preço' : 'Ordenado por maior preço'); }
function firebaseMessage(error){ const code = error?.code || ''; const msg = error?.message || String(error); if(code.includes('auth/email-already-in-use')) return 'Esse e-mail já tem conta. Use Entrar.'; if(code.includes('auth/invalid-credential') || code.includes('auth/wrong-password')) return 'E-mail ou senha incorretos.'; if(code.includes('auth/weak-password')) return 'Senha fraca. Use pelo menos 6 caracteres.'; if(code.includes('permission-denied')) return 'Sem permissão no Firestore. Confira as regras.'; return msg.replace('Firebase: ', '').slice(0, 180); }

function resetRealtime(){ if(unsubscribeOrders) unsubscribeOrders(); if(unsubscribeComplaints) unsubscribeComplaints(); if(unsubscribeSites) unsubscribeSites(); if(unsubscribeProfile) unsubscribeProfile(); unsubscribeOrders = unsubscribeComplaints = unsubscribeSites = unsubscribeProfile = null; orders = []; complaints = []; }
function listenProducts(){ onSnapshot(collection(db, 'products'), snapshot => { const docs = snapshot.docs.map(docSnap => ({id: docSnap.id, ...docSnap.data()})); productsLoaded = true; products = docs.length ? docs.sort((a,b)=>millis(b.createdAt)-millis(a.createdAt)) : [...defaultProducts]; render(); }, error => { productsLoaded = true; toast(firebaseMessage(error), 'alert'); render(); }); }
function listenSites(){ if(unsubscribeSites) unsubscribeSites(); unsubscribeSites = onSnapshot(collection(db, 'sites'), snapshot => { sites = snapshot.docs.map(docSnap=>({id:docSnap.id, ...docSnap.data()})); if(!sites.length) sites = [{id:'void-store', name:'Void Clothing', url:'https://example.com', description:'Marca de roupa Void e coleções autorais'}]; if(route()==='admin' && currentAdminTab==='sites') render(); }, () => {}); }
function listenForUser(){
  resetRealtime(); listenSites();
  if(!firebaseUser){ userProfile = null; render(); return; }
  unsubscribeProfile = onSnapshot(doc(db, 'users', firebaseUser.uid), snap => { userProfile = snap.exists() ? snap.data() : {email: firebaseUser.email, role:'buyer', name:'Cliente'}; if(route()==='seller' || route()==='admin' || route()==='orders') render(); });
  let orderQuery;
  if(firebaseUser.email?.toLowerCase() === CONFIG.adminEmail.toLowerCase() && adminVerified) orderQuery = collection(db, 'orders');
  else orderQuery = query(collection(db, 'orders'), where('visibleTo', 'array-contains', firebaseUser.email));
  unsubscribeOrders = onSnapshot(orderQuery, snapshot => { orders = snapshot.docs.map(docSnap => ({id: docSnap.id, ...docSnap.data()})).sort((a,b)=>millis(b.createdAt)-millis(a.createdAt)); if(['orders','seller','admin'].includes(route())) render(); }, error => { if(route()==='orders') toast(firebaseMessage(error), 'alert'); });
  if(firebaseUser.email?.toLowerCase() === CONFIG.adminEmail.toLowerCase() && adminVerified){ unsubscribeComplaints = onSnapshot(collection(db, 'complaints'), snapshot => { complaints = snapshot.docs.map(docSnap => ({id:docSnap.id, ...docSnap.data()})).sort((a,b)=>millis(b.createdAt)-millis(a.createdAt)); if(route()==='admin') render(); }, () => {}); }
}

window.addEventListener('hashchange', render);
document.addEventListener('submit', event => { if(event.target.id === 'search-form'){ event.preventDefault(); playClick(); const term = document.querySelector('#search-input').value.trim(); if(term) setRoute(`/search?q=${encodeURIComponent(term)}`); else toast('Digite algo para buscar','search'); } });
document.addEventListener('change', event => { const target = event.target; if(target.matches('select[data-action="order-status"]')) updateOrderStatus(target.dataset.id, target.value); });
document.addEventListener('click', event => {
  const target = event.target.closest('[data-action]'); if(!target) return; playClick(); ripple(target, event); const action = target.dataset.action; if(action === 'route') return; event.preventDefault();
  if(action === 'toggle-categories') toggleCategories(true);
  else if(action === 'close-categories') toggleCategories(false);
  else if(action === 'filter-category'){ toggleCategories(false); setRoute(`/category?id=${target.dataset.category}`); }
  else if(action === 'open-cart') openCart();
  else if(action === 'close-cart') closeCart();
  else if(action === 'add-cart') addCart(target.dataset.id);
  else if(action === 'buy-now'){ addCart(target.dataset.id); closeModal(); setRoute('/checkout'); }
  else if(action === 'cart-inc') changeQty(target.dataset.id, 1);
  else if(action === 'cart-dec') changeQty(target.dataset.id, -1);
  else if(action === 'cart-remove') removeCart(target.dataset.id);
  else if(action === 'go-checkout'){ closeCart(); setRoute('/checkout'); }
  else if(action === 'open-product') openProduct(target.dataset.id);
  else if(action === 'close-modal') closeModal();
  else if(action === 'open-login') openLogin();
  else if(action === 'client-login') clientAuth('login');
  else if(action === 'client-register') clientAuth('register');
  else if(action === 'logout-user') logoutAll();
  else if(action === 'admin-access'){ closeModal(); setRoute('/admin'); }
  else if(action === 'seller-access'){ closeModal(); setRoute('/seller'); }
  else if(action === 'favorite') { const id=target.dataset.id; favorites = favorites.includes(id) ? favorites.filter(f=>f!==id) : [...favorites,id]; saveFavorites(); target.classList.toggle('active'); toast(target.classList.contains('active')?'Favoritado':'Removido dos favoritos','heart'); }
  else if(action === 'payment-tab'){ currentPaymentTab = target.dataset.tab; renderCheckout(); }
  else if(action === 'copy-pix') copyPix();
  else if(action === 'place-order') placeOrder();
  else if(action === 'mp-checkout') mercadoPagoCheckout();
  else if(action === 'go-orders'){ closeModal(); setRoute('/orders'); }
  else if(action === 'reorder') reorder(target.dataset.id);
  else if(action === 'submit-complaint') submitComplaint();
  else if(action === 'admin-login') secureAdminLogin();
  else if(action === 'admin-tab'){ currentAdminTab = target.dataset.tab; renderAdmin(); }
  else if(action === 'save-product') saveProductFromForm();
  else if(action === 'edit-product') editProduct(target.dataset.id);
  else if(action === 'delete-product') deleteProduct(target.dataset.id);
  else if(action === 'new-product') newProduct();
  else if(action === 'seed-products') seedProducts();
  else if(action === 'seller-login') sellerAuth('login');
  else if(action === 'seller-register') sellerAuth('register');
  else if(action === 'seller-new-product') sellerNewProduct();
  else if(action === 'seller-edit-product') sellerEditProduct(target.dataset.id);
  else if(action === 'seller-save-product') sellerSaveProductFromForm();
  else if(action === 'seller-delete-product') sellerDeleteProduct(target.dataset.id);
  else if(action === 'resolve-complaint') resolveComplaint(target.dataset.id);
  else if(action === 'delete-complaint') deleteComplaint(target.dataset.id);
  else if(action === 'add-site') addSite();
  else if(action === 'delete-site') deleteSite(target.dataset.id);
  else if(action === 'sort-low') sortCurrent('low');
  else if(action === 'sort-high') sortCurrent('high');
  else if(action === 'toggle-sound'){ soundEnabled = !soundEnabled; local.set('shopvoid.sound', soundEnabled); document.querySelector('#sound-toggle').textContent = `Som: ${soundEnabled ? 'ligado' : 'desligado'}`; toast(`Som ${soundEnabled ? 'ligado' : 'desligado'}`); }
});

function boot(){
  document.querySelector('#sound-toggle').textContent = `Som: ${soundEnabled ? 'ligado' : 'desligado'}`;
  renderCategoryPanel(); renderIcons(document); updateCartUI(); listenProducts(); listenSites();
  onAuthStateChanged(auth, user => { firebaseUser = user; if(!user || user.email?.toLowerCase() !== CONFIG.adminEmail.toLowerCase()) { adminVerified = false; local.remove('shopvoid.adminVerified'); } listenForUser(); });
  if(!location.hash) location.hash = '#/'; else render();
}
boot();
