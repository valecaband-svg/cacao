const IMG={
  0: 'img/galleta-chocolate.webp',
  1: 'img/galleta-chocolate-mordida.webp',
  2: 'img/brownie.webp',
  3: 'img/brownie-detalle.webp',
  4: 'img/pastel-chocolate.webp',
  5: 'img/pastel-rebanada.webp',
  6: 'img/tarta-mousse.webp',
  7: 'img/tarta-mousse-rebanada.webp',
  8: 'img/crema-chocolate.webp',
  9: 'img/crema-chocolate-2.webp',
  10: 'img/trufa-abierta.webp',
  11: 'img/trufas-oreo.webp',
  12: 'img/muffins.webp',
  13: 'img/muffin-mordido.webp',
  14: 'img/profiteroles.webp',
  15: 'img/profiteroles-2.webp',
  16: 'img/volcan-chocolate.webp',
  17: 'img/volcan-abierto.webp',
  18: 'img/milhojas-mordida.webp',
  19: 'img/milhojas.webp',
  20: 'img/mini-tarta.webp',
  21: 'img/mini-tarta-2.webp',
  22: 'img/galletas-huella.webp',
  23: 'img/galletas-huella-mordida.webp',
  24: 'img/mini-cheesecake.webp',
  25: 'img/royal-icing.webp',
  26: 'img/galletas-con-leche.webp',
  27: 'img/donas-glaseadas.webp',
  28: 'img/donas-glaseadas-mordida.webp',
  29: 'img/galletas-rojitas.webp',
  30: 'img/galleta-redvelvet-mordida.webp',
  31: 'img/bombom-maracuya.webp',
  32: 'img/bombom-marucuya-hacer.webp',
  33: 'img/barra-con-galleta.webp',
  34: 'img/barra-partida-galleta.webp',
  35: 'img/roying-crema.webp',
  36: 'img/mini-cheesecake-sinmorder.webp',
  37: 'img/croissants-relleno.webp',
  38: 'img/croissants-mitad.webp',
  39: 'img/bizcocho-marmol.webp',
  40: 'img/bizcocho-marmol-trozo.webp',
  41: 'img/trata-frambuesa.webp',
  42: 'img/tarta-frambueza-sincorte.webp',
  43: 'img/torre-perfeccion.webp',
  44: 'img/torre-perfeccionpartida.webp',
  45: 'img/Cupcake-mordido.webp',
  46: 'img/cupcake-nomordido.webp',
  47: 'img/bolitas-crujientes.webp',
  48: 'img/bolitas-crujientemordida.webp',
};
//categorias//
const C=[
{id:'negro',n:'Negro',l:'Chocolate negro',a:'rise',p:[
['Double Chocolate & Sea Salt','Galleta de chocolate',15,'','Nuestra clásica galleta elaborada con cacao intenso, trozos generosos de chocolate negro derretido y coronada con escamas de sal de mar para equilibrar cada bocado. Hornear hasta lograr el centro perfecto es nuestro secreto.',0,1],
['Fudgy Brownies','Brownie de chocolate',35,'','Recién horneados: textura húmeda, sabor profundo a cacao y esa capa craquelada con chispas de chocolate negro que los hace irresistibles desde el primer bocado.',2,3],
['Douce Pause','Pastel clásico triple chocolate',420,'Presentación entera','Tres capas de bizcocho oscuro y esponjoso, intercaladas y cubiertas con nuestra crema intensa de chocolate negro. Ideal para compartir en cualquier ocasión especial o darte el mejor gusto de la semana.',4,5],
['Crème De Cacao','Tarta de mousse de chocolate',509,'','Textura aireada y súper cremosa sobre una suave base de bizcocho de cacao, cubierta con glaseado brillante y rizos de chocolate.',6,7],
['Velours Cacao','Crema de chocolate',210,'Paquete de 3 copas','Nuestra crema de chocolate artesanal combina suavidad extrema con el toque crujiente de sus virutas de chocolate oscuro.',8,9],
['Dôme en Soie','Trufas de Oreo cubiertas de chocolate negro',320,'Paquete de 10','Un corazón suave de galleta que se derrite en la boca, cubierto con una capa crujiente de auténtico chocolate negro. Un bocado irresistible para los verdaderos fanáticos del cacao.',11,10]]},

{id:'amargo',n:'Amargo',l:'Chocolate amargo',a:'slide',p:[
['Obsidienne douce','Muffins doble chocolate con centro cremoso',340,'Paquete de 5 muffins','Pan esponjoso de cacao intenso con relleno cremoso de chocolate amargo que se derrite en cada mordida. Perfecto para compartir y pasar momentos deliciosos.',12,13],
['Couverture Cacao','Profiteroles rellenos con baño de chocolate',380,'Paquete de 16 piezas','Delicadas esferas de masa ligera y aireada, con un suave relleno cremoso y cubiertas con un baño brillante de chocolate amargo. Ideales para compartir en tus reuniones.',14,15],
['Mille-feuille Cacao & Noisettes','Milhojas de chocolate y avellana',99,'','Delicadas y crujientes láminas de hojaldre dorado intercaladas con una suave crema de chocolate amargo y avellana tostada.',19,18],
['Coulant','Lava Estelar',180,'Paquete de 10 piezas','Bizcocho tibio y esponjoso de doble chocolate amargo, con un centro cremoso que se derrite por dentro y un generoso baño de chocolate brillante por fuera.',16,17],
['Nuage de Chocolat','Mini tarta de ganache de chocolate',390,'Paquete de 6','Base crujiente de cacao, un relleno cremoso y brillante de ganache de chocolate amargo, coronada con crema suave, frambuesas frescas y arándanos. El balance exacto entre lo intenso y lo fresco.',20,21],
['Symphonie Noire','Galletas huella de chocolate',230,'Paquete de 8','Galletas de doble cacao rellenas de ganache amargo intenso y terminadas con trocitos de chocolate por encima.',22,23]]},


{id:'leche',n:'Con leche',l:'Chocolate con leche',a:'pop',p:[
['Or Doux','Donas glaseadas con relleno cremoso de chocolate',185,'Paquete de 6 piezas','Masa dorada y súper esponjosa, cubierta con un baño brillante de chocolate, líneas decorativas y un relleno cremoso que se desborda en cada mordida. El antojo perfecto para acompañar tu café y compartir momentos deliciosos.',27,28],
['Un Murmure de Vanille et de Lait','Vainilla y cacao intenso',320,'','Miga alta, suave y súper esponjosa que combina lo mejor de dos mundos: la calidez de la vainilla y el sabor profundo del cacao en un veteado artesanal. El acompañante ideal para tu café de la tarde.',39,40],
['Soupir Crémeux','Tarta artesanal de chocolate y frambuesas',230,'','Base crujiente de cacao con un relleno cremoso y sedoso de chocolate brillante, equilibrado con el toque fresco y ligeramente ácido de frambuesas naturales. Un postre elegante, profundo y nada empalagoso, ideal para celebrar.',42,41],
['Âme de Cacao','Croissant artesanal relleno de chocolate',60,'','Finas capas de hojaldre dorado y súper crujiente por fuera, espolvoreadas con azúcar glass y rellenas de abundante chocolate cremoso que se derrite en cada bocado.',37,38],
['Douceur','Donitas cubiertas de chocolate',180,'Paquete de 4','Bolitas de masa suave, con un sabor dulce a vainilla y canela, cubiero de chocolate.',47,48],
['Tour Exquise','Bizcocho con capas cremosas de diferentes chocolates.',95,'','Bizcocho de chocolate, debajo de tres capas de mousse de diferentes chocolates.',43,44]]},


{id:'blanco',n:'Blanco',l:'Chocolate blanco',a:'melt',p:[
['Bark Cookies & Cream','Tableta artesanal de chocolate blanco y galleta de cacao',60,'La bolsa trae dos barras','Trozos gruesos de chocolate blanco suave y cremoso, cargados con generosos pedazos crujientes de galleta de cacao oscuro. El snack dulce ideal para compartir, regalar o disfrutar en cualquier momento.',33,34],
['Perles fantaisie','Bombones rellenos de maracuyá',160,'Bolsa de 100 g','Delicadas esferas de chocolate blanco cremoso con finos hilos decorativos por fuera y un centro suave de maracuyá natural por dentro. El equilibrio perfecto entre lo dulce del chocolate y el toque fresco y acidito de la fruta.',31,32],
['Péché Subtil','Galletas Red Velvet con chispas de chocolate blanco',250,'Paquete de 8','Galletas gruesas, suaves y ligeramente húmedas por dentro, con un sutil toque de cacao y generosas chispas de chocolate blanco cremoso que contrastan en cada mordida.',29,30],
['Ambre Velours','Cupcakes de zanahoria con frosting de chocolate blanco',390,'Paquete de 12 piezas','Bizcocho húmedo y aromático de zanahoria con un toque sutil de especias, coronado con un cremoso frosting de chocolate blanco y una lluvia de nueces troceadas.',46,45],
['Les Trois Mers','Mini cheesecake de arándanos y chocolate blanco',480,'Paquete de 8 piezas','Elaborados con ingredientes naturales, de textura ultra cremosa y decorados a mano con chocolate blanco y fruta fresca. Un postre tan bonito que da pena comerlo… hasta que pruebas el primero.',36,24],
['Royal Icing','Colección especial de temporada',500,'Paquete de 12 piezas','Elaborados de forma artesanal con harina de almendra, un relleno cremoso y delicados detalles hechos a mano que parecen nieve real.',35,25]]}
];
const $=s=>document.querySelector(s),M=n=>'$'+n;
const pic=(p,hero)=>{
  const[n,,,,,a,b]=p,im=(k,c,alt)=>`<img class="${c}" src="${IMG[k]}" alt="${alt}" loading="lazy" decoding="async">`;
  if(a==null)return`<div class="pic ph" role="img" aria-label="${n}: ">
  <b aria-hidden="true">${n[0]}</b></div>`;
  if(b==null)return`<div class="pic">${im(a,'a',n)}</div>`;
  return`<button class="pic" aria-pressed="false" aria-label="${n}: ver cómo se ve al morderlo">${im(a,'a',n)}${im(b,'b','')}</button>`;
};
const card=(p,i,k)=>`<article class="card ${C[k].a}" data-r style="--d:${(i%3)*.1}s">
${pic(p)}<h3>${p[0]}</h3>${p[1]?`<div class="sub">${p[1]}</div>
`:''}<div class="meta"><span class="price">${M(p[2])}</span>
${p[3]?`<span class="pack">${p[3]}</span>
`:''}</div><p>${p[4]}</p><button class="btn buy" data-i="${k}-${i}">Agregar al carrito</button></article>`;
const T=[[2,3],[16,17],[37,38],[36,24]];
const tile=(c,k)=>{const t=T[k],im=t?`
<div class="pic">${t.map((x,j)=>
`<img class="${j?'b':'a'}" src="${IMG[x]}" alt="${j?'':c.n}" loading="lazy">`).join('')}</div>`
:`<div class="pic ph" role="img" aria-label="${c.n}: ">
<b aria-hidden="true">${c.n[0]}</b></div>`;
  return`<article class="card tile ${c.a}" data-r style="--d:${k*.1}s">${im}<div class="sub">${c.l}</div>
  <h3 class="tn">${c.n}</h3>
  <div class="meta"><span class="pack">${c.p.length} postres</span>
  <a class="btn" href="#${c.id}">Ver postres</a></div></article>`};
const catHTML=k=>{const c=C[k],nx=C[k+1];return`<section class="cat ${c.a}"><div class="head"><span>${c.l}</span>
<span class="nv"><a href="#inicio">Inicio</a>${nx?`<a href="#${nx.id}">Siguiente: ${nx.n} →</a>`:''}
</span></div>
<div class="rule" data-r></div><div class="title">
<div class="h" data-r>
<h2><span>${c.n}</span></h2>
</div>
<div class="count">${c.p.length} postres</div>
</div>
<div class="grid">${c.p.map((p,i)=>card(p,i,k)).join('')}</div></section>`};
$('.track').innerHTML=Array(4).fill('<span>Postres artesanales únicos y personalizados</span><span>Ingredientes 100% naturales y frescos</span><span>Cacao y chocolate en cada bocado</span>').join('');
$('#tiles').innerHTML=C.map(tile).join('');
// Animación de entrada al hacer scroll, distinta en cada categoría
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12,rootMargin:'0px 0px -5% 0px'});
const watch=r=>r.querySelectorAll('[data-r]').forEach(el=>{el.classList.remove('in');io.observe(el)});
// carrito de compras, cantidades//
let cart={};
const cnt=()=>Object.values(cart).reduce((a,b)=>a+b,0),
tot=()=>Object.entries(cart).reduce((s,[k,q])=>{const[a,b]=k.split('-');return s+C[a].p[b][2]*q},0),
pl=n=>n==1?'producto':'productos',
upd=()=>{
  $('#cnav').textContent=`Carrito (${cnt()})`};
const cartHTML=()=>{const ks=Object.keys(cart);return`<section class="cat">
<div class="head">
<span>Tu pedido</span>
<a href="#categorias">Seguir comprando</a>
</div>
<div class="rule in">
</div>
<div class="title">
<div class="h in">
<h2><span>Carrito</span></h2>
</div>
<div class="count">${cnt()} ${pl(cnt())}</div></div>${ks.length?`<div class="lines">${ks.map(k=>{const[a,b]=k.split('-'),p=C[a].p[b],q=cart[k];return`
  <div class="line">
  <div class="li">
  <h3>${p[0]}</h3>
  <div class="pack">${M(p[2])} c/u${p[3]?', '+p[3]:''}</div>
  </div>
  <div class="qty">
  <button data-q="${k}" data-d="-1" aria-label="Quitar una unidad de ${p[0]}">−</button>
  <span>${q}</span>
  <button data-q="${k}" data-d="1" aria-label="Agregar una unidad de ${p[0]}">+</button></div>
  <div class="lt">${M(p[2]*q)}</div></div>`}).join('')}</div>
  <div class="total">
  <span>Total</span>
  <b>${M(tot())}</b>
  </div>
<button class="btn buy go" id="pay" type="button">Pagar</button>`
:`<p class="empty">No hay nada en tu carrito. <a href="#categorias">Volver.</a></p>`}</section>`};
//formulario//
const V={home:$('[data-view=home]'),cat:$('#vcat'),cart:$('#vcart'),form:$('#vform')};
const route=()=>{const h=location.hash.slice(1)||'inicio',k=C.findIndex(c=>c.id===h);let v='home';
  if(k>=0){v='cat';V.cat.innerHTML=catHTML(k)}
  else if(h==='carrito'){v='cart';V.cart.innerHTML=cartHTML()}
  else if(h==='pedido'&&cnt()){v='form';$('#sum').innerHTML='<b>Tu pedido</b>'+Object.entries(cart).map(([x,q])=>{const[a,b]=x.split('-'),p=C[a].p[b];return`${q} × ${p[0]} — ${M(p[2]*q)}`}).join('<br>')+`<b>Total: ${M(tot())}</b>`}
  for(const n in V)V[n].hidden=n!==v;
  const t=v==='home'&&(h==='nosotros'||h==='categorias')?document.getElementById(h):null;
  t?t.scrollIntoView():scrollTo({top:0,behavior:'instant'});
  if(v==='home'||v==='cat')watch(V[v])};
addEventListener('hashchange',route);route();
document.addEventListener('click',e=>{
  const b=e.target.closest('.buy[data-i]');
  if(b){const k=b.dataset.i;cart[k]=(cart[k]||0)+1;upd();b.textContent='Agregado ✓';clearTimeout(b._t);b._t=setTimeout(()=>b.textContent='Agregar al carrito',1300);return}
  const q=e.target.closest('[data-q]');
  if(q){const k=q.dataset.q;cart[k]+=+q.dataset.d;if(cart[k]<1)delete cart[k];upd();V.cart.innerHTML=cartHTML();const nb=V.cart.querySelector(`[data-q="${k}"][data-d="${q.dataset.d}"]`);if(nb)nb.focus();return}
  if(e.target.closest('#pay')){location.hash='pedido';return}
  const p=e.target.closest('button.pic');if(p){const on=p.classList.toggle('on');p.setAttribute('aria-pressed',on)}});
// inicio//
$('#fv').addEventListener('submit',e=>{e.preventDefault();$('#mp').textContent=`${cnt()} ${pl(cnt())} por ${M(tot())}`;$('#modal').hidden=false;$('#gohome').focus()});
$('#gohome').addEventListener('click',()=>{$('#modal').hidden=true;$('#fv').reset();cart={};upd();location.hash='inicio'});