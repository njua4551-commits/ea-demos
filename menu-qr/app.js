const products=[
 {id:1,name:'Banano y miel',desc:'Banano en rodajas y miel de abeja',price:90,category:'Panqueques',emoji:'🥞'},
 {id:2,name:'Cacao y almendra',desc:'Chocolate tibio y almendra tostada',price:115,category:'Panqueques',emoji:'🥞'},
 {id:3,name:'Fresas con crema',desc:'Panqueques con fresas frescas',price:105,category:'Panqueques',emoji:'🥞'},
 {id:4,name:'Aguacate y huevo',desc:'Tostada, aguacate y huevo',price:120,category:'Tostadas',emoji:'🥑'},
 {id:5,name:'Caprese',desc:'Tomate, queso y albahaca',price:110,category:'Tostadas',emoji:'🍅'},
 {id:6,name:'Rollo de canela',desc:'Suave, tibio y recién horneado',price:65,category:'Dulces',emoji:'🍥'},
 {id:7,name:'Brownie de nuez',desc:'Chocolate intenso y nueces',price:75,category:'Dulces',emoji:'🍫'},
 {id:8,name:'Mora y yogur',desc:'Moras, yogur y hielo',price:80,category:'Licuados',emoji:'🫐'},
 {id:9,name:'Piña y coco',desc:'Piña fresca y coco',price:70,category:'Licuados',emoji:'🍍'},
 {id:10,name:'Mango y naranja',desc:'Mango dulce y naranja',price:75,category:'Licuados',emoji:'🥭'}
];
const categories=['Panqueques','Tostadas','Dulces','Licuados'];let active='Panqueques',query='',cart={};
const $=s=>document.querySelector(s), money=n=>`C$${n.toFixed(2)}`;
function renderCategories(){$('#categories').innerHTML=categories.map(c=>`<button class="${c===active?'active':''}" data-category="${c}">${c}</button>`).join('')}
function renderMenu(){
 const shown=products.filter(p=>query?`${p.category} ${p.name} ${p.desc}`.toLowerCase().includes(query.toLowerCase()):p.category===active);
 $('#sectionTitle').textContent=query?'RESULTADOS':active.toUpperCase();
 $('#sectionCount').textContent=`${shown.length} ${shown.length===1?'OPCIÓN':'OPCIONES'}`;
 $('#menu').innerHTML=shown.length?shown.map(p=>`<article class="menu-item"><img class="dish-art" src="plato-${p.id}.png" alt=""><div class="dish-info"><h3>${p.name}</h3><p>${p.desc}</p><div class="price">${money(p.price)}</div></div><button class="add" data-add="${p.id}">＋ Agregar</button></article>`).join(''):'<p>No encontramos ese plato.</p>';
}
function totals(){const subtotal=Object.entries(cart).reduce((s,[id,q])=>s+products.find(p=>p.id==id).price*q,0),service=subtotal*.05;[['subtotal',subtotal],['service',service],['total',subtotal+service],['footerTotal',subtotal+service]].forEach(([id,v])=>$('#'+id).textContent=money(v));$('#cartBadge').textContent=Object.values(cart).reduce((a,b)=>a+b,0)}
function renderCart(){const items=Object.entries(cart).filter(([,q])=>q>0);$('#cartItems').innerHTML=items.length?items.map(([id,q])=>{const p=products.find(x=>x.id==id);return `<div class="cart-item"><div><h3>${p.name}</h3><p>${money(p.price*q)}</p></div><div class="stepper"><button data-minus="${id}" aria-label="Restar">−</button><span>${q}</span><button data-plus="${id}" aria-label="Sumar">＋</button></div></div>`}).join(''):'<p class="empty">Tu pedido está vacío. Agrega algo rico para comenzar.</p>';totals()}
function openCart(){renderCart();$('#drawer').classList.add('open');$('#drawer').setAttribute('aria-hidden','false')}
document.addEventListener('click',e=>{const cat=e.target.closest('[data-category]');if(cat){active=cat.dataset.category;renderCategories();renderMenu();return}const add=e.target.closest('[data-add]');if(add){cart[add.dataset.add]=(cart[add.dataset.add]||0)+1;totals();openCart();return}const plus=e.target.closest('[data-plus]'),minus=e.target.closest('[data-minus]');if(plus)cart[plus.dataset.plus]=(cart[plus.dataset.plus]||0)+1;if(minus){cart[minus.dataset.minus]--;if(cart[minus.dataset.minus]<=0)delete cart[minus.dataset.minus]}if(plus||minus)renderCart()});
$('#search').addEventListener('input',e=>{query=e.target.value;renderMenu()});$('#cartOpen').onclick=openCart;$('#drawerClose').onclick=()=>$('#drawer').classList.remove('open');$('#drawerCloseBtn').onclick=()=>$('#drawer').classList.remove('open');$('#noticeClose').onclick=e=>e.currentTarget.closest('.notice').remove();
$('#sendOrder').onclick=()=>{if(!Object.keys(cart).length)return alert('Agrega al menos un producto para enviar la demo.');$('#drawer').classList.remove('open');$('#confirmation').classList.add('open');$('#confirmation').setAttribute('aria-hidden','false');$('#orderNumber').textContent='#'+Math.floor(Math.random()*90+10)};
document.addEventListener('click',e=>{
 if(e.target.closest('[data-category]')){
   $('#search').value=query='';
   $('#drawer').classList.remove('open');
   renderMenu();
 }
 for(const el of [$('#drawer'),$('#confirmation')])el.setAttribute('aria-hidden',String(!el.classList.contains('open')));
});
function reset(){
 cart={};$('#note').value='';$('#search').value=query='';
 $('#confirmation').classList.remove('open');renderCategories();renderMenu();renderCart();
}
$('#continue').onclick=reset;
$('#restart').onclick=()=>{active='Panqueques';reset();window.scrollTo(0,0)};
reset();
