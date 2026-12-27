const tr = (es, en) => document.documentElement.lang === 'en' ? en : es;
const get=id=>document.getElementById(id);

const visor=get('visor'), lienzo=get('lienzo');
function ajustar(grande){
  lienzo.classList.toggle('grande',grande);
  get('zoom').textContent=grande?tr('Reducir','Reduce'):tr('Ampliar','Enlarge');
  lienzo.scrollTo(0,0);
}
for(const enlace of document.querySelectorAll(`a[href="${lienzo.querySelector('img').getAttribute('src')}"]`)){
  enlace.setAttribute('aria-haspopup','dialog');
  enlace.onclick=e=>{
    if(!visor.showModal||e.ctrlKey||e.metaKey||e.shiftKey)return;
    e.preventDefault();
    visor.showModal();
    ajustar(innerWidth<680);
  };
}
get('zoom').onclick=lienzo.querySelector('img').onclick=()=>ajustar(!lienzo.classList.contains('grande'));
get('cerrar').onclick=()=>visor.close();
visor.onclick=e=>{if(e.target===visor)visor.close()};
const money=new Intl.NumberFormat('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});
const products=[...document.querySelectorAll('.item')].map((row,i)=>{
  const target=Number(row.dataset.target), cents=Number(row.dataset.cents);
  const box=row.querySelector('.quantity'), initial=Number(box.textContent);
  const stock=document.createElement('span');
  const buttons=[-1,1].map(delta=>{
    const button=document.createElement('button');
    button.textContent=delta<0?'−':'+';
    button.setAttribute('aria-label',(delta<0?tr('Quitar','Remove'):tr('Sumar','Add'))+tr(' una unidad en tienda: ',' one unit in stock: ')+row.querySelector('b').textContent);
    button.onclick=()=>{products[i].value+=delta;render()};
    return button;
  });
  box.replaceChildren(buttons[0],stock,buttons[1]);
  const level=document.createElement('span'),goal=document.createElement('span');
  level.className='level';goal.className='goal';
  level.setAttribute('aria-hidden','true');
  goal.textContent=tr('Meta: ','Target: ')+target;
  row.querySelector('b').append(level,goal);
  return {level,initial,value:initial,target,cents,buttons,stock,buy:row.querySelector('.buy')};
});
function render(){
  let units=0,total=0;
  for(const p of products){
    const missing=Math.max(0,p.target-p.value);
    p.buttons[0].disabled=p.value===0;
    p.buttons[1].disabled=p.value===99;
    p.stock.textContent=p.value;
    p.buy.textContent=missing;
    p.level.style.setProperty('--stock',Math.min(100,p.value/p.target*100)+'%');
    units+=missing;total+=missing*p.cents;
  }
  get('units').textContent=units+(units===1?tr(' unidad',' unit'):tr(' unidades',' units'));
  get('quick-total').textContent=get('amount').textContent='C$'+money.format(total/100);
}
get('reset').onclick=()=>{for(const p of products)p.value=p.initial;render()};
get('reset').hidden=false;
get('mode').textContent=tr('Probá el cálculo','Try the calculation');
get('tip').textContent=tr('Tocá + en el café y fijate cómo baja el costo. La descarga conserva los datos originales.','Press + next to coffee to see the cost drop. The download keeps the original values.');
render();
