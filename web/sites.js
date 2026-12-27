const one = selector => document.querySelector(selector);
const many = selector => [...document.querySelectorAll(selector)];
const en = document.documentElement.lang === 'en';
const tr = (es,eng) => en ? eng : es;
const result = one('#result');
const panel = one('form') || one('#basket');
function finish(text){
  panel.hidden = true;
  result.hidden = false;
  one('#result p').textContent = text;
  result.focus();
}
if(result) one('#again').onclick = () => {
  result.hidden = true;
  panel.hidden = false;
  panel.querySelector('input,select,button:not(:disabled)')?.focus();
};
const date = one('#date');
if(date){
  const iso = day => [day.getFullYear(),String(day.getMonth()+1).padStart(2,'0'),String(day.getDate()).padStart(2,'0')].join('-');
  const dayAfter = (value,n=1) => {
    const day = new Date(value+'T12:00:00');
    day.setDate(day.getDate()+n);
    return iso(day);
  };
  const formatted = input => new Date(input.value+'T12:00:00').toLocaleDateString(en?'en-US':'es-NI',{dateStyle:'medium'});
  date.min = dayAfter(iso(new Date()));
  date.value = date.min;
  const departure = one('#end');
  if(departure){
    const room = one('#room');
    const update = (event) => {
      if(date.value){
        departure.min = dayAfter(date.value);
        if(event?.target === date && departure.value && departure.value<=date.value) {
          departure.value=dayAfter(date.value,2);
        }
      }
      const nights = (departure.valueAsNumber-date.valueAsNumber)/86400000;
      one('output').textContent = nights>0 && date.validity.valid ? `${nights} ${nights===1?tr('noche','night'):tr('noches','nights')} · US$${nights*Number(room.value)}` : '';
    };
    departure.value=dayAfter(date.value,2);
    for(const el of [date,departure,room])el.oninput=update;
    many('[data-room]').forEach(btn=>btn.onclick=()=>{
      result.hidden=true;
      panel.hidden=false;
      room.value=btn.dataset.room;
      update();
      room.focus();
    });
    update();
    panel.onsubmit = event => {
      event.preventDefault();
      update();
      if(!panel.reportValidity())return;
      finish(`${room.selectedOptions[0].text.split(' ·')[0]} · ${formatted(date)} – ${formatted(departure)}\n${one('output').textContent}\n${tr('No se reservó ninguna habitación.','No room was booked.')}`);
    };
  }else{
    const treatment=one('#treatment');
    const weekend=()=>[0,6].includes(new Date(date.value+'T12:00:00').getDay());
    while(weekend())date.value=dayAfter(date.value);
    date.oninput=()=>date.setCustomValidity(weekend()?tr('Elegí un día de lunes a viernes.','Choose a weekday.'):'');
    many('[data-visit]').forEach(btn=>btn.onclick=()=>{
      result.hidden=true;
      panel.hidden=false;
      treatment.value=btn.dataset.visit;
      treatment.focus();
    });
    panel.onsubmit=event=>{
      event.preventDefault();
      finish(`${treatment.selectedOptions[0].text} · ${formatted(date)} · ${one('#hour').value}\n${tr('No se agendó una cita real.','No appointment was booked.')}`);
    };
  }
}
if(one('#cart')){
  const products=many('[data-price]');
  const quantities=products.map(()=>0);
  const total=one('#total');
  const checkout=one('#checkout');
  const items=one('#items');
  const render=()=>{
    items.replaceChildren();
    let sum=0,count=0;
    products.forEach((product,i)=>{
      const qty=quantities[i];
      if(!qty)return;
      const name=product.querySelector('h3').textContent;
      const price=Number(product.dataset.price)*qty;
      count+=qty;sum+=price;
      const line=document.createElement('div');
      line.className='line';
      line.innerHTML='<strong></strong><button>−</button><span></span><button>+</button>';
      line.querySelector('strong').textContent=`${name} · US$${price}`;
      line.querySelector('span').textContent=qty;
      line.querySelectorAll('button').forEach((b,j)=>{
        b.ariaLabel=`${j ? tr('Agregar','Add') : tr('Quitar','Remove')} ${name}`;
        b.id=`qty-${i}-${j}`;
        b.onclick=()=>{
          quantities[i]+=j?1:-1;
          render();
          (document.getElementById(b.id)||items.querySelector('button')||one('[href="#cart"]')).focus();
        };
      });
      items.append(line);
    });
    one('#count').textContent=count;
    total.textContent=count?`Total · US$${sum}`:tr('Tu carrito está vacío.','Your cart is empty.');
    checkout.disabled=!count;
  };
  many('[data-filter]').forEach(btn=>btn.onclick=()=>{
    many('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));
    products.forEach(p=>p.hidden=btn.dataset.filter!=='0'&&btn.dataset.filter!==p.dataset.group);
  });
  many('[data-buy]').forEach(btn=>btn.onclick=()=>{
    result.hidden=true;
    panel.hidden=false;
    quantities[Number(btn.dataset.buy)]++;
    render();
    one('#cart').focus({preventScroll:true});
    one('#cart').scrollIntoView({block:'nearest'});
  });
  checkout.onclick=()=>{
    finish([...many('.line').map(row=>`${row.querySelector('span').textContent} × ${row.querySelector('strong').textContent}`),total.textContent,tr('No se realizó ningún cargo.','No payment was taken.')].join('\n'));
    quantities.fill(0);
    render();
  };
  render();
}
