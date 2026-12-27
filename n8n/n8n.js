const en=document.documentElement.lang==='en'||new URLSearchParams(location.search).get('lang')==='en';
const el=s=>document.querySelector(s);
el(en?'a[lang=en]':'a[lang=es]').setAttribute('aria-current','page');
if(en){
 document.querySelector('.ea-brand').href='../en.html';
 document.documentElement.lang='en';
 document.title='Prevent duplicate sales | EA Soluciones';
 el('nav').ariaLabel='Language';
 el('small').textContent='n8n simulation';
 el('h1').innerHTML='Count each sale <em>just once.</em>';
 el('p').textContent='What if a store sends the same sale twice? n8n checks the sale numbers so the report only counts each sale once.';
 el('#removed + span').textContent='Duplicates skipped';
 el('.summary div:first-child span').textContent='Notifications received';
 el('.summary div:last-child span').textContent='Sales in the report';
 el('label span').textContent='Simulate a duplicate notification';
 el('aside').textContent='Sample data. Only the notifications shown here are compared. Nothing is saved or sent to a store.';
}
const sales=[['demo-01',1995,'USD'],['demo-02',825,'EUR']];

function render(){
 const rows=el('input').checked?[...sales,sales[0]]:sales;
 const seen=new Set();
 el('#list').replaceChildren();
 for(const [id,cents,currency] of rows){
  const duplicate=seen.has(id);
  seen.add(id);
  const row=document.createElement('div');
  row.className=duplicate?'row repeat':'row';
  const title=document.createElement('b'),amount=document.createElement('span'),status=document.createElement('strong');
  title.textContent=(en?'Sale ':'Venta ')+id.slice(-2);
  amount.textContent=currency+' '+(cents/100).toFixed(2);
  status.textContent=duplicate?(en?'Duplicate':'Aviso repetido'):(en?'Counted':'Contada');
  row.append(title,amount,status);
  el('#list').append(row);
 }
 el('#count').textContent=rows.length;
 el('#removed').textContent=rows.length-seen.size;
 el('#total').textContent=seen.size;
 el('footer').textContent=rows.length>seen.size
 ?(en?'n8n checks the sale numbers. Sale 01 is already in the report, so USD 19.95 is counted only once.':'n8n compara los números de venta. El 01 ya estaba en el reporte, así que los USD 19.95 se suman una sola vez.')
 :(en?'Both sale numbers are different. Both sales count.':'Los dos números de venta son distintos. Ambas ventas cuentan.');
}
el('input').onchange=()=>{
 render();
 const flow=el('.summary');
 flow.classList.remove('run');
 void flow.offsetWidth;
 flow.classList.add('run');
};
render();
