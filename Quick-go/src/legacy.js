import { onAuthStateChanged, signOut } from 'firebase/auth'
import { auth } from './firebase.js'

export function initializeLegacyPage() {var P=[
{c:'Food',n:'Mega Stack Burger',d:'Beef, egg, bacon, melted cheddar and fresh greens',i:'/assets/mega-stack-burger.webp'},
{c:'Food',n:'Grilled Chicken Shawarma',d:'Marinated chicken, crisp greens and garlic sauce in a warm wrap',i:'/assets/chicken-shawarma.png'},
{c:'Food',n:'Chocolate Lava Cake',d:'Rich chocolate cake with a warm molten center',i:'/assets/chocolate-lava-cake.png'},
{c:'Clothes',n:'Double Hood Zip Jacket',d:'Warm fleece, wind-resistant, full zip',i:'/assets/double-hood-jacket.webp',featuredOffer:true},
{c:'Clothes',n:'Everyday Cotton Hoodie',d:'Soft cotton pullover for comfortable everyday wear',i:'/assets/cotton-hoodie.png'},
{c:'Clothes',n:'Classic Canvas Sneakers',d:'Lightweight low-top sneakers with durable rubber soles',i:'/assets/canvas-sneakers.png'},
{c:'Electronics',n:'Wireless Headphones',d:'On-ear Bluetooth with deep bass',i:'/assets/wireless-headphones.webp',featuredOffer:true},
{c:'Electronics',n:'iPhone 14 Pro Case',d:'Clear, shockproof protection',i:'/assets/iphone-14-pro-case.webp'},
{c:'Electronics',n:'Smart Fitness Band',d:'Lightweight activity tracking with a comfortable silicone strap',i:'/assets/fitness-band.png'},
{c:'Electronics',n:'Portable Bluetooth Speaker',d:'Compact wireless speaker with rich, room-filling sound',i:'/assets/bluetooth-speaker.png'},
{c:'Others',n:'Green Dial Watch',d:'Steel case with Jubilee bracelet',i:'/assets/green-dial-watch.webp'},
{c:'Others',n:'Ceramic Pour-Over Set',d:'Hand-glazed dripper and carafe for a slower morning brew',i:'/assets/pour-over-set.png'},
{c:'Others',n:'Leather Card Holder',d:'Slim cognac leather wallet with stitched edges',i:'/assets/leather-card-holder.png'},
{c:'Clothes',n:'Wide-Leg Sweatpants',d:'Soft fleece with a relaxed, wide-leg fit',i:'/assets/wide-leg-sweatpants.jpeg',featuredOffer:true},
{c:'Food',n:'Herb-Roasted Turkey',d:'Golden roasted turkey with herbs and citrus',i:'/assets/herb-roasted-turkey.jpeg',featuredOffer:true}];
var box=document.querySelector('.items'),sec=document.querySelector('.show'),catsUl=document.querySelector('.cats'),
nm=document.querySelector('.nm'),ds=document.querySelector('.ds'),
list=P.map(function(p){p.co=p.co||'Quick Go';return p}),n=0,cur=0,els=[],timer,posted=[],me=null,isOwner=false,store=null;
var LS='qg_listings';
function all(){return P.concat(posted)}
function cats(){var o=[];all().forEach(function(p){if(o.indexOf(p.c)<0)o.push(p.c)});return o}
function line(p){return [p.co,p.p,p.d].filter(Boolean).join(' · ')}
function go(i){if(!n)return;cur=(i+n)%n;var h=Math.floor(n/2);
els.forEach(function(e,k){var o=((k-cur+n+h)%n)-h;e.setAttribute('data-o',Math.abs(o)<2?o:'h')});
[].forEach.call(catsUl.children,function(c){c.classList.toggle('on',c.getAttribute('data-c')===list[cur].c)});
nm.textContent=list[cur].n;ds.textContent=line(list[cur]);
[nm,ds].forEach(function(e){e.classList.remove('swap');void e.offsetWidth;e.classList.add('swap')})}
function play(){clearInterval(timer);timer=setInterval(function(){go(cur+1)},4200)}
function build(){
list=all();n=list.length;box.innerHTML='';els=[];
list.forEach(function(p){var d=document.createElement('div');d.className='it';var im=new Image();im.src=p.i;im.alt=p.n;im.draggable=false;d.appendChild(im);box.appendChild(d);els.push(d)});
catsUl.innerHTML='';
cats().forEach(function(c){var li=document.createElement('li');li.textContent=c;li.setAttribute('data-c',c);
li.onclick=function(){for(var k=0;k<n;k++){if(list[k].c===c){go(k);break}}play()};catsUl.appendChild(li)});
if(cur>=n)cur=0;go(cur);play();renderMarket()}
document.querySelector('.next').onclick=function(){go(cur+1);play()};
document.querySelector('.prev').onclick=function(){go(cur-1);play()};
sec.onmouseenter=function(){clearInterval(timer)};sec.onmouseleave=play;

/* ---- marketplace grid ---- */
var mk=document.getElementById('mk'),q=document.getElementById('q'),catf=document.getElementById('catf'),note=document.getElementById('mknote');


/* ---- storage: shared db when available, else this device ---- */
function localLoad(){try{posted=JSON.parse(localStorage.getItem(LS)||'[]')}catch{posted=[]}}
function localSave(){try{localStorage.setItem(LS,JSON.stringify(posted))}catch(error){console.error('Unable to save product listings locally.',error)}}
function saveListing(p){
if(store==='db'){return window.__col.doc(p.id).set(p)}
posted.push(p);localSave();build();return Promise.resolve()}

localLoad();store='local';
if(window.claude&&window.claude.use){
Promise.all([window.claude.use('db'),window.claude.use('user')]).then(function(r){
var db=r[0],u=r[1];if(!db)return;
Promise.resolve(u&&u.id?u.id():null).catch(function(){return null}).then(function(id){me=id;
return Promise.resolve(u&&u.isOwner?u.isOwner():false).catch(function(){return false})}).then(function(o){
isOwner=!!o;window.__col=db.collection('listings');window.__db=db;try{db.collection('reviews').onSnapshot(function(s){revs={};s.docs.forEach(function(d){var x=d.data();(revs[x.pid]=revs[x.pid]||[]).push(x)});if(window.__rr)window.__rr()},function(){})}catch(error){console.error('Unable to subscribe to shared reviews.',error)}
window.__col.onSnapshot(function(snap){store='db';posted=snap.docs.map(function(d){var x=d.data();x.id=d.id;return x});
posted.sort(function(a,b){return(a.t||0)-(b.t||0)});build()},function(){})})}).catch(function(){})}

/* ---- post form ---- */
var dlg=document.getElementById('dlg'),fm=document.getElementById('fm'),fc=document.getElementById('fc'),msg=document.getElementById('msg'),pv=document.getElementById('pv'),newcat=document.getElementById('newcat'),imgData='';
function openForm(){
if(!acct){window.location.href='/login?role=seller';return}if(acct.type==='shopper'){window.location.href='/login?role=seller';return}
fc.innerHTML='';cats().concat(['+ New category']).forEach(function(c){var x=document.createElement('option');x.value=c;x.textContent=c;fc.appendChild(x)});
newcat.hidden=true;msg.textContent='';msg.className='msg';pv.style.display='none';imgData='';fm.reset();fm.elements.co.value=acct.co;fm.elements.co.readOnly=true;
if(dlg.showModal)dlg.showModal();else dlg.setAttribute('open','')}
document.getElementById('cancel').onclick=function(){dlg.close?dlg.close():dlg.removeAttribute('open')};
fc.onchange=function(){newcat.hidden=fc.value!=='+ New category'};
fm.elements.im.onchange=function(){
var f=this.files[0];if(!f)return;
var r=new FileReader();r.onload=function(){var im=new Image();im.onload=function(){
var m=480,k=Math.min(1,m/Math.max(im.width,im.height)),c=document.createElement('canvas');
c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);c.getContext('2d').drawImage(im,0,0,c.width,c.height);
imgData=c.toDataURL('image/webp',.82);pv.src=imgData;pv.style.display='block'};im.src=r.result};r.readAsDataURL(f)};
fm.onsubmit=function(e){
e.preventDefault();var f=fm.elements,cat=f.c.value==='+ New category'?f.nc.value.trim():f.c.value;
function bad(t){msg.textContent=t;msg.className='msg err'}
if(!imgData)return bad('Please add a product photo.');
if(!cat)return bad('Please name the category.');
var p={id:'l'+Date.now().toString(36)+Math.random().toString(36).slice(2,6),co:f.co.value.trim(),n:f.n.value.trim(),c:cat,p:f.p.value.trim(),d:f.d.value.trim(),i:imgData,owner:acct?acct.id:(me||null),t:Date.now()};
document.getElementById('go').disabled=true;
saveListing(p).then(function(){dlg.close?dlg.close():dlg.removeAttribute('open');
cur=Math.max(0,all().length-1);var k=all().findIndex(function(x){return x.id===p.id});if(k>-1)go(k)}).catch(function(){bad('Could not publish. You may need to sign in or ask the owner for access.')}).then(function(){document.getElementById('go').disabled=false})};

/* ---- accounts (demo, this device only) ---- */
var ACC='qg_accounts',SES='qg_session',acct=null,mode='login',pendingSell=false;
var adlg=document.getElementById('adlg'),af=document.getElementById('af'),amsg=document.getElementById('amsg');
function accounts(){try{return JSON.parse(localStorage.getItem(ACC)||'{}')}catch{return{}}}
function saveAccounts(a){try{localStorage.setItem(ACC,JSON.stringify(a))}catch(error){console.error('Unable to save account information.',error)}}
function hash(pw,salt){return crypto.subtle.digest('SHA-256',new TextEncoder().encode(salt+':'+pw)).then(function(d){return[].map.call(new Uint8Array(d),function(x){return('0'+x.toString(16)).slice(-2)}).join('')})}
function closeAuth(){adlg.close?adlg.close():adlg.removeAttribute('open')}
document.getElementById('authbtn').onclick=function(event){event.preventDefault();window.location.href='/login'};
document.getElementById('acancel').onclick=closeAuth;
document.getElementById('aswitch').onclick=function(){setMode(mode==='login'?'register':'login')};
af.onsubmit=function(e){e.preventDefault();var f=af.elements,em=f.em.value.trim().toLowerCase(),pw=f.pw.value,accs=accounts();
function bad(t){amsg.textContent=t;amsg.className='msg err'}
if(!window.crypto||!crypto.subtle)return bad('Sign-in is not supported in this browser.');
if(pw.length<8)return bad('Password must be at least 8 characters.');
var done=function(a){closeAuth();setAcct(a);if(pendingSell){pendingSell=false;openForm()}};
if(mode==='register'){var co=f.co.value.trim();
if(!co)return bad('Please enter your company name.');
if(pw!==f.pw2.value)return bad('Passwords do not match.');
if(accs[em])return bad('An account with this email already exists.');
var salt=Math.random().toString(36).slice(2)+Date.now().toString(36);
hash(pw,salt).then(function(h){var a={id:'a'+Math.random().toString(36).slice(2,10),em:em,co:co,salt:salt,h:h};accs[em]=a;saveAccounts(accs);done(a)})}
else{var a=accs[em];if(!a)return bad('No account found for that email.');
hash(pw,a.salt).then(function(h){if(h!==a.h)return bad('Incorrect password.');done(a)})}};
/* ---- storefront: catalog, product page, cart, checkout ---- */
var SP={'Mega Stack Burger':{p:'$8.99'},'Grilled Chicken Shawarma':{p:'$10.50',w:'$12.00'},'Chocolate Lava Cake':{p:'$6.50'},'Double Hood Zip Jacket':{p:'$39.00',w:'$55.00',sz:['S','M','L','XL'],cl:['Black','Grey']},'Everyday Cotton Hoodie':{p:'$32.00',w:'$42.00',sz:['S','M','L','XL'],cl:['Charcoal']},'Classic Canvas Sneakers':{p:'$44.00',w:'$52.00',sz:['7','8','9','10','11'],cl:['Off-white']},'Wireless Headphones':{p:'$59.00',w:'$79.00',cl:['Black','White']},'iPhone 14 Pro Case':{p:'$12.00',w:'$16.00'},'Smart Fitness Band':{p:'$34.00',w:'$42.00'},'Portable Bluetooth Speaker':{p:'$48.00',cl:['Forest green']},'Green Dial Watch':{p:'$149.00'},'Ceramic Pour-Over Set':{p:'$28.00',w:'$35.00'},'Leather Card Holder':{p:'$24.00'},'Wide-Leg Sweatpants':{p:'$34.00',w:'$45.00',sz:['S','M','L','XL'],cl:['Black']},'Herb-Roasted Turkey':{p:'$34.00',w:'$42.00'}};
P.forEach(function(p,k){var x=SP[p.n]||{};p.id=p.id||'s'+k;p.p=p.p||x.p;p.w=p.w||x.w;p.sz=p.sz||x.sz;p.cl=p.cl||x.cl;p.t=p.t||k});
var revs={},cart=[],cartDelivery='s',sortf=document.getElementById('sortf'),catbar=document.getElementById('catbar'),pdlg=document.getElementById('pdlg'),pbody=document.getElementById('pbody'),cdlg=document.getElementById('cdlg'),kdlg=document.getElementById('kdlg'),kf=document.getElementById('kf'),pid=null;
try{revs=JSON.parse(localStorage.getItem('qg_rev')||'{}')}catch(error){console.error('Unable to load saved product reviews.',error)}
try{cart=JSON.parse(localStorage.getItem('qg_cart')||'[]')}catch(error){console.error('Unable to load the saved cart.',error)}
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function num(s){var v=parseFloat(String(s==null?'':s).replace(/[^0-9.]/g,''));return isNaN(v)?null:v}
function money(v){return '$'+v.toFixed(2)}
function byId(id){return all().filter(function(p){return p.id===id})[0]}
function showD(d){if(d.showModal){if(!d.open)d.showModal()}else d.setAttribute('open','')}
function closeD(d){if(!d)return;d.close?d.close():d.removeAttribute('open')}
function card(p){var c=el('div','pcard'),im=el('div','im'),g=new Image();g.src=p.i;g.alt=p.n;im.appendChild(g);if(p.w)im.appendChild(el('span','badge','SALE'));
im.style.cursor='pointer';im.onclick=function(){openProduct(p.id)};
var bd=el('div','bd');bd.appendChild(el('div','co',p.co));var h=el('h3',null,p.n);h.style.cursor='pointer';h.onclick=im.onclick;bd.appendChild(h);bd.appendChild(el('p',null,p.d));
var ft=el('div','ft'),pr=el('span','pr',p.p||p.c);if(p.w){pr.appendChild(document.createTextNode(' '));pr.appendChild(el('s','was',p.w))}ft.appendChild(pr);
if(p.owner&&(isOwner||(acct&&p.owner===acct.id))){var d=el('button','del','Remove');d.onclick=function(){removeListing(p)};ft.appendChild(d)}
bd.appendChild(ft);var ac=el('div','acts2');
if(num(p.p)!=null){var a=el('button','btn sm ghost','Add to cart');a.onclick=function(){addCart(p.id)};var b=el('button','btn sm','Buy now');b.onclick=function(){addCart(p.id,null,true)};ac.appendChild(a);ac.appendChild(b)}else{var v=el('button','btn sm ghost','View');v.onclick=im.onclick;ac.appendChild(v)}
bd.appendChild(ac);c.appendChild(im);c.appendChild(bd);return c}
function fill(id,arr){var s=document.getElementById(id),g=s.querySelector('.grid');g.innerHTML='';s.hidden=!arr.length;arr.forEach(function(p){g.appendChild(card(p))})}
function renderCatbar(){catbar.innerHTML='';['All'].concat(cats()).forEach(function(c){var b=el('button',(c==='All'?!catf.value:catf.value===c)?'on':'',c);b.onclick=function(){if(window.location.pathname==='/cart'){window.location.href='/#market';return}catf.value=c==='All'?'':c;renderMarket();document.getElementById('market').scrollIntoView({behavior:'smooth'})};catbar.appendChild(b)})}
function renderMarket(){var cv=catf.value||'';catf.innerHTML='';var o=el('option',null,'All categories');o.value='';catf.appendChild(o);
cats().forEach(function(c){var x=el('option',null,c);x.value=c;catf.appendChild(x)});catf.value=cv;
var t=q.value.trim().toLowerCase();
var items=all().filter(function(p){return(!catf.value||p.c===catf.value)&&(!t||(p.n+' '+p.co+' '+p.d).toLowerCase().indexOf(t)>-1)});
var s=sortf.value;items.sort(function(a,b){return s==='plh'?(num(a.p)||0)-(num(b.p)||0):s==='phl'?(num(b.p)||0)-(num(a.p)||0):(b.t||0)-(a.t||0)});
mk.innerHTML='';if(!items.length)mk.appendChild(el('div','empty','No products match yet.'));items.forEach(function(p){mk.appendChild(card(p))});
fill('offers',all().filter(function(p){return p.w&&p.featuredOffer}));
fill('arrivals',all().slice().sort(function(a,b){return(b.t||0)-(a.t||0)}).slice(0,4));
renderCatbar();renderCart();renderHdr();
note.textContent=store==='db'?'Listings are shared with everyone who opens this page.':'Listings are saved on this device only until the page is connected to shared storage.'}
sortf.onchange=renderMarket;
var hq=document.getElementById('hq');hq.oninput=function(){q.value=hq.value;renderMarket()};hq.onkeydown=function(e){if(e.key==='Enter')document.getElementById('market').scrollIntoView({behavior:'smooth'})};
q.oninput=function(){hq.value=q.value;renderMarket()};
/* product page */
function openProduct(id){var p=byId(id);if(!p)return;pid=id;pbody.innerHTML='';
var w=el('div','pg'),im=el('div','pim'),g=new Image();g.src=p.i;g.alt=p.n;im.appendChild(g);
var inf=el('div','pinf');inf.appendChild(el('div','co',p.co));inf.appendChild(el('h2',null,p.n));
var pr=el('div','pr big',p.p||'');if(p.w){pr.appendChild(document.createTextNode(' '));pr.appendChild(el('s','was',p.w))}inf.appendChild(pr);
inf.appendChild(el('p',null,p.d));inf.appendChild(el('p','note','Category: '+p.c+' · Brand/seller: '+p.co));
var ss=null,cs=null;function sel(l,arr){var lb=el('label',null,l),s=document.createElement('select');arr.forEach(function(v){var o=el('option',null,v);o.value=v;s.appendChild(o)});lb.appendChild(s);inf.appendChild(lb);return s}
if(p.sz)ss=sel('Size',p.sz);if(p.cl)cs=sel('Color',p.cl);
function opts(){return{sz:ss?ss.value:undefined,cl:cs?cs.value:undefined}}
var ac=el('div','acts2');
if(num(p.p)!=null){var a=el('button','btn ghost','Add to cart');a.onclick=function(){addCart(id,opts())};var b=el('button','btn','Buy now');b.onclick=function(){addCart(id,opts(),true)};ac.appendChild(a);ac.appendChild(b)}else ac.appendChild(el('p','note','Contact the seller to order.'));
inf.appendChild(ac);w.appendChild(im);w.appendChild(inf);pbody.appendChild(w);
var rv=el('div','revs');rv.id='rv';pbody.appendChild(rv);renderReviews();showD(pdlg)}
document.getElementById('px').onclick=function(){closeD(pdlg)};
window.__rr=function(){if(pdlg.open&&pid)renderReviews()};
function renderReviews(){var box=document.getElementById('rv');if(!box)return;box.innerHTML='';
var a=(revs[pid]||[]).slice().sort(function(x,y){return(x.ts||0)-(y.ts||0)});
var avg=a.length?a.reduce(function(s,x){return s+x.r},0)/a.length:0;
box.appendChild(el('h3',null,'Customer reviews'+(a.length?' · '+avg.toFixed(1)+'★ ('+a.length+')':'')));
if(!a.length)box.appendChild(el('p','note','No reviews yet. Be the first.'));
a.slice(-5).reverse().forEach(function(x){var d=el('div','rev');d.appendChild(el('b',null,'★'.repeat(x.r)+'  '+x.n));d.appendChild(el('p',null,x.t));box.appendChild(d)});
var f=el('div','rf'),st=document.createElement('select');[5,4,3,2,1].forEach(function(k){var o=el('option',null,k+' ★');o.value=k;st.appendChild(o)});
var nn=document.createElement('input');nn.placeholder='Your name';nn.maxLength=40;if(acct)nn.value=acct.co;
var tx=document.createElement('input');tx.placeholder='Write a review';tx.maxLength=200;
var sb=el('button','btn sm','Post review');sb.onclick=function(){if(!nn.value.trim()||!tx.value.trim())return;addReview({pid:pid,r:+st.value,n:nn.value.trim(),t:tx.value.trim(),ts:Date.now()})};
f.appendChild(st);f.appendChild(nn);f.appendChild(tx);f.appendChild(sb);box.appendChild(f);
if(store!=='db')box.appendChild(el('p','note','Reviews are saved on this device only until shared storage is connected.'))}
function addReview(r){if(store==='db'&&window.__db){window.__db.collection('reviews').add(r).catch(function(){})}else{(revs[r.pid]=revs[r.pid]||[]).push(r);try{localStorage.setItem('qg_rev',JSON.stringify(revs))}catch(error){console.error('Unable to save product reviews locally.',error)}renderReviews()}}
/* cart */
function saveCart(){try{localStorage.setItem('qg_cart',JSON.stringify(cart))}catch(error){console.error('Unable to save the cart locally.',error)}renderCart()}
function addCart(id,o,buy){var p=byId(id);if(!p)return;if(!o&&(p.sz||p.cl)){openProduct(id);return}o=o||{};
var k=cart.filter(function(x){return x.id===id&&x.sz===o.sz&&x.cl===o.cl})[0];if(k)k.q++;else cart.push({id:id,q:1,sz:o.sz,cl:o.cl});
saveCart();closeD(pdlg);if(buy)openCheckout();else openCart()}
function openCart(){if(window.location.pathname!=='/cart'){window.location.href='/cart';return}renderCart()}
function subtotal(){return cart.reduce(function(s,x){var p=byId(x.id);return s+(p?(num(p.p)||0)*x.q:0)},0)}
function renderCart(){cart=cart.filter(function(x){return byId(x.id)});var cl=document.getElementById('cl'),cnt=0;cl.innerHTML='';
cart.forEach(function(x,k){var p=byId(x.id),u=num(p.p)||0;cnt+=x.q;var r=el('article','cart-item'),g=new Image();g.src=p.i;g.alt='';g.loading='lazy';r.appendChild(g);
var m=el('div','cm');m.appendChild(el('b',null,p.n));m.appendChild(el('small',null,[p.co,x.sz,x.cl].filter(Boolean).join(' · ')||'Everyday essential'));m.appendChild(el('small','unit-price',money(u)+' each'));
var qc=el('div','qty');function qb(t,label,fn){var e=el('button',null,t);e.type='button';e.setAttribute('aria-label',label+' '+p.n);e.onclick=fn;qc.appendChild(e)}
qb('−','Decrease quantity for',function(){x.q--;if(x.q<1)cart.splice(k,1);saveCart()});var quantity=el('span',null,x.q);quantity.setAttribute('aria-label','Quantity');qc.appendChild(quantity);qb('+','Increase quantity for',function(){x.q++;saveCart()});m.appendChild(qc);r.appendChild(m);
var rt=el('div','rt',money(u*x.q)),rm=el('button','cart-remove','Remove');rm.type='button';rm.setAttribute('aria-label','Remove '+p.n+' from cart');rm.onclick=function(){cart.splice(k,1);saveCart()};rt.appendChild(rm);r.appendChild(rt);cl.appendChild(r)});
if(!cart.length){var empty=el('div','cart-empty');empty.appendChild(el('span','cart-empty-mark','Q'));empty.appendChild(el('b',null,'Your cart is waiting'));empty.appendChild(el('p',null,'Explore the marketplace and add something you love.'));cl.appendChild(empty)}
var summary=document.getElementById('ct'),delivery=document.getElementById('cart-delivery');summary.innerHTML='';delivery.value=cartDelivery;delivery.disabled=!cart.length;delivery.onchange=function(){cartDelivery=delivery.value;kf.elements.dl.value=cartDelivery;renderCart()};if(cart.length){var sub=subtotal(),fee=cartDelivery==='x'?3.99:1.99;function row(label,value,total){var d=el('div','srow'+(total?' tot':''));d.appendChild(el('span',null,label));d.appendChild(el('span',null,value));summary.appendChild(d)}row('Subtotal',money(sub));row('Delivery',money(fee));row('Tax (demo)',money(0));row('Estimated total',money(sub+fee),true)}
var upsellSection=document.getElementById('cart-upsells'),upsellGrid=document.getElementById('cart-upsell-grid');upsellGrid.innerHTML='';var picks=all().filter(function(p){return p.p&&!cart.some(function(x){return x.id===p.id})}).slice(0,4);upsellSection.hidden=!picks.length;picks.forEach(function(p){var card=el('article','cart-upsell-card'),image=new Image();image.src=p.i;image.alt=p.n;image.loading='lazy';card.appendChild(image);var details=el('div','cart-upsell-details');details.appendChild(el('b',null,p.n));details.appendChild(el('small',null,p.p));var add=el('button','btn ghost sm','Add to cart');add.type='button';add.setAttribute('aria-label','Add '+p.n+' to cart');add.onclick=function(){addCart(p.id,{},false)};details.appendChild(add);card.appendChild(details);upsellGrid.appendChild(card)});
document.getElementById('cc').textContent=cnt;document.getElementById('cart-item-count').textContent=cnt+' '+(cnt===1?'item':'items');document.getElementById('tocheckout').disabled=!cart.length}
document.getElementById('cartbtn').onclick=openCart;document.getElementById('cx').onclick=function(){if(cdlg)closeD(cdlg);else window.location.href='/#market'};document.getElementById('tocheckout').onclick=openCheckout;
/* checkout */
function totals(){var f=kf.elements,sub=subtotal(),fee=f.dl.value==='x'?3.99:1.99,disc=f.pc.value.trim().toUpperCase()==='QUICKGO'?fee:0,tax=0;return{sub:sub,fee:fee,tax:tax,disc:disc,tot:sub+fee+tax-disc}}
function renderSum(){var t=totals(),box=document.getElementById('ksum');box.innerHTML='';var rows=[['Subtotal',money(t.sub)],['Delivery',money(t.fee)],['Tax (demo)',money(t.tax)]];if(t.disc)rows.push(['Promo QUICKGO','-'+money(t.disc)]);rows.push(['Total',money(t.tot)]);
rows.forEach(function(r,i){var d=el('div','srow'+(i===rows.length-1?' tot':''));d.appendChild(el('span',null,r[0]));d.appendChild(el('span',null,r[1]));box.appendChild(d)})}
function openCheckout(){if(!cart.length)return;closeD(cdlg);kf.reset();kf.elements.dl.value=cartDelivery;kf.hidden=false;document.getElementById('kdone').hidden=true;if(acct){kf.elements.em.value=acct.em;kf.elements.nm.value=acct.co}renderSum();showD(kdlg)}
kf.oninput=renderSum;kf.onchange=function(){cartDelivery=kf.elements.dl.value;renderSum()};document.getElementById('kx').onclick=function(){closeD(kdlg);openCart()};document.getElementById('kclose').onclick=function(){closeD(kdlg)};
kf.onsubmit=function(e){e.preventDefault();var f=kf.elements,t=totals(),id='QG-'+Math.random().toString(36).slice(2,8).toUpperCase();
var ord={id:id,items:cart.slice(),total:t.tot,pay:f.py.value,ts:Date.now(),ship:{nm:f.nm.value,ph:f.ph.value,em:f.em.value,ad:f.ad.value,ci:f.ci.value,dl:f.dl.value}};
try{var os=JSON.parse(localStorage.getItem('qg_orders')||'[]');os.push(ord);localStorage.setItem('qg_orders',JSON.stringify(os))}catch(error){console.error('Unable to save the completed order locally.',error)}
cart=[];saveCart();kf.hidden=true;document.getElementById('kdone').hidden=false;
document.getElementById('kmsg').textContent='Order '+id+' received. Total '+money(t.tot)+', payment by '+f.py.value+'. This demo does not take payment or notify sellers yet.'};
/* posting with sizes, colors, sale price */
fm.onsubmit=function(e){e.preventDefault();var f=fm.elements,cat=f.c.value==='+ New category'?f.nc.value.trim():f.c.value;
function bad(t){msg.textContent=t;msg.className='msg err'}
if(!imgData)return bad('Please add a product photo.');if(!cat)return bad('Please name the category.');
var pv2=num(f.p.value);if(pv2==null||pv2<=0)return bad('Enter a numeric price, e.g. 9.99.');
var wv=f.w.value.trim()?num(f.w.value):null;if(wv!=null&&wv<=pv2)return bad('Original price must be higher than the sale price.');
function lst(v){return v.split(',').map(function(x){return x.trim()}).filter(Boolean).slice(0,12)}
var p={id:'l'+Date.now().toString(36)+Math.random().toString(36).slice(2,6),co:f.co.value.trim(),n:f.n.value.trim(),c:cat,p:money(pv2),d:f.d.value.trim(),i:imgData,owner:acct?acct.id:null,t:Date.now()};
if(wv!=null)p.w=money(wv);var sz=lst(f.sz.value),cl=lst(f.cl.value);if(sz.length)p.sz=sz;if(cl.length)p.cl=cl;
document.getElementById('go').disabled=true;
saveListing(p).then(function(){closeD(dlg);var k=all().findIndex(function(x){return x.id===p.id});if(k>-1)go(k)}).catch(function(){bad('Could not publish. You may need to sign in or ask the owner for access.')}).then(function(){document.getElementById('go').disabled=false})};
/* carousel CTA + footer subscribe */
var ob=document.querySelector('.info .btn');ob.onclick=function(e){e.preventDefault();openProduct(list[cur].id)};
document.getElementById('subb').onclick=function(){var m=document.getElementById('subm'),t=document.getElementById('subt');if(!/^[^@ ]+@[^@ ]+[.][^@ ]+$/.test(m.value.trim())){t.textContent='Please enter a valid email.';return}try{var s=JSON.parse(localStorage.getItem('qg_sub')||'[]');s.push(m.value.trim());localStorage.setItem('qg_sub',JSON.stringify(s))}catch(error){console.error('Unable to save the email subscription locally.',error)}m.value='';t.textContent='Thanks, you are subscribed.'};

/* ---- advanced header: account menu, categories, suggestions, dashboard ---- */
var $=function(i){return document.getElementById(i)};
function ini(s){return String(s||'?').trim().split(/ +/).slice(0,2).map(function(w){return w[0]}).join('').toUpperCase()}
function myOrders(){try{return JSON.parse(localStorage.getItem('qg_orders')||'[]').filter(function(o){return acct&&o.ship&&String(o.ship.em).toLowerCase()===acct.em})}catch{return[]}}
function hideMenus(){$('amenu').hidden=true;$('catmenu').hidden=true;$('sug').hidden=true;$('avb').setAttribute('aria-expanded','false');$('catbtn').setAttribute('aria-expanded','false')}
function mi(t,fn){var b=el('button',null,t);b.type='button';b.onclick=function(){hideMenus();fn()};return b}
function toMarket(c){if(window.location.pathname==='/cart'){window.location.href='/#market';return}catf.value=c;renderMarket();$('market').scrollIntoView({behavior:'smooth'})}
function renderHdr(){var a=acct;$('authbtn').textContent='Log in';
$('out').hidden=!!a;$('inn').hidden=!a;$('min').hidden=!a;$('mout').hidden=!!a;
if(a){$('ini').textContent=ini(a.co);$('an').textContent=a.co;var m=$('amenu');m.innerHTML='';var h=el('div','mh');h.appendChild(el('b',null,a.co));h.appendChild(el('small',null,a.em+' · '+(a.type==='shopper'?'Shopper':'Company account')));m.appendChild(h);
m.appendChild(mi('My dashboard',openDash));if(a.type!=='shopper')m.appendChild(mi('Post a product',openForm));m.appendChild(mi('My cart',openCart));m.appendChild(mi('Log out',function(){setAcct(null)}))}
var cm=$('catmenu');cm.innerHTML='';cm.appendChild(mi('All products',function(){toMarket('')}));cats().forEach(function(c){cm.appendChild(mi(c,function(){toMarket(c)}))})}
function setAcct(a){acct=a;try{if(a)localStorage.setItem(SES,a.em);else localStorage.removeItem(SES)}catch(error){console.error('Unable to update the saved account session.',error)}if(!a&&auth.currentUser)signOut(auth).catch(function(error){console.error('Unable to sign out of Firebase Authentication.',error)});renderMarket()}
var unsubscribeAuth=onAuthStateChanged(auth,function(user){if(!user){if(acct)setAcct(null);return}
var saved=accounts()[user.email]||{},account={id:user.uid,em:user.email,co:user.displayName||saved.co||user.email,type:saved.id===user.uid&&saved.type==='company'?'company':'shopper'};
var allAccounts=accounts();allAccounts[user.email]=account;saveAccounts(allAccounts);setAcct(account)});
$('avb').onclick=function(e){e.stopPropagation();var o=$('amenu').hidden;hideMenus();$('amenu').hidden=!o;this.setAttribute('aria-expanded',String(o))};
$('catbtn').onclick=function(e){e.stopPropagation();var o=$('catmenu').hidden;hideMenus();$('catmenu').hidden=!o;this.setAttribute('aria-expanded',String(o))};
var handleDocumentClick=function(e){if(!e.target.closest('.menu,.av,.lnk2,.sw'))hideMenus()};
document.addEventListener('click',handleDocumentClick);
var handleDocumentKeydown=function(e){if(e.key==='Escape')hideMenus()};
document.addEventListener('keydown',handleDocumentKeydown);
$('burger').onclick=function(){var p=$('mpanel');p.hidden=!p.hidden;this.setAttribute('aria-expanded',String(!p.hidden))};
$('mpanel').onclick=function(e){if(e.target.tagName==='A')this.hidden=true};
$('mlogin').onclick=function(){$('mpanel').hidden=true;window.location.href='/login'};
$('mdash').onclick=function(){$('mpanel').hidden=true;openDash()};$('mlogout').onclick=function(){$('mpanel').hidden=true;setAcct(null)};
$('mq').oninput=function(){q.value=this.value;hq.value=this.value;renderMarket()};$('mq').onkeydown=function(e){if(e.key==='Enter'){$('mpanel').hidden=true;$('market').scrollIntoView({behavior:'smooth'})}};
function suggest(){var t=hq.value.trim().toLowerCase(),box=$('sug');box.innerHTML='';if(!t){box.hidden=true;return}
var r=all().filter(function(p){return(p.n+' '+p.co+' '+p.c).toLowerCase().indexOf(t)>-1}).slice(0,5);
if(!r.length){var e0=el('div','empty','No matches');e0.style.padding='12px';box.appendChild(e0);box.hidden=false;return}
r.forEach(function(p){var b=el('button');b.type='button';var g=new Image();g.src=p.i;g.alt='';b.appendChild(g);var d=el('span');d.appendChild(el('b',null,p.n));d.appendChild(el('small',null,p.co+(p.p?' · '+p.p:'')));b.appendChild(d);b.onclick=function(){hideMenus();openProduct(p.id)};box.appendChild(b)});box.hidden=false}
hq.addEventListener('input',suggest);hq.addEventListener('focus',suggest);hq.addEventListener('keydown',function(e){if(e.key==='Enter')hideMenus()});
/* dashboard */
function openDash(){if(!acct)return;var b=$('mbody');b.innerHTML='';b.appendChild(el('h2',null,'Hello, '+acct.co));b.appendChild(el('p','note',acct.em+' · '+(acct.type==='shopper'?'Shopper account':'Company account')));
var os=myOrders();
if(acct.type!=='shopper'){var mine=all().filter(function(p){return p.owner===acct.id});var st=el('div','dstat');
[['Listings',mine.length],['On sale',mine.filter(function(p){return p.w}).length],['Orders',os.length]].forEach(function(s){var d=el('div');d.appendChild(el('b',null,String(s[1])));d.appendChild(el('small',null,s[0]));st.appendChild(d)});b.appendChild(st);
b.appendChild(el('h3',null,'My listings'));if(!mine.length)b.appendChild(el('p','note','Nothing posted yet.'));
mine.forEach(function(p){var r=el('div','crow'),g=new Image();g.src=p.i;g.alt='';r.appendChild(g);var m=el('div','cm');m.appendChild(el('b',null,p.n));m.appendChild(el('small',null,p.c+' · '+(p.p||'')));r.appendChild(m);var d=el('button','del','Remove');d.onclick=function(){if(removeListing(p))r.remove()};r.appendChild(d);b.appendChild(r)});
var pb=el('button','btn sm','+ Post a product');pb.onclick=function(){closeD($('mdlg'));openForm()};b.appendChild(pb)}
b.appendChild(el('h3',null,'My orders'));if(!os.length)b.appendChild(el('p','note','No orders yet.'));
os.slice().reverse().forEach(function(o){var r=el('div','srow');r.appendChild(el('span',null,o.id+' · '+new Date(o.ts).toLocaleDateString()+' · '+o.items.length+' item line(s)'));r.appendChild(el('span',null,money(o.total)));b.appendChild(r)});
showD($('mdlg'))}
$('mx').onclick=function(){closeD($('mdlg'))};
function removeListing(p){var ev=window.event,b=ev&&ev.target;
if(b&&b.tagName==='BUTTON'&&b.dataset.arm!=='1'){b.dataset.arm='1';var t0=b.textContent;b.textContent='Tap again to confirm';setTimeout(function(){b.dataset.arm='';b.textContent=t0},3000);return false}
if(store==='db'){window.__col.doc(p.id).delete()}else{posted=posted.filter(function(x){return x.id!==p.id});localSave();build()}return true}
/* login / sign-up upgrades */
function pwScore(pw){var s=0;if(pw.length>=8)s++;if(pw.length>=12)s++;if(/[a-z]/.test(pw)&&/[A-Z]/.test(pw))s++;if(/[0-9]/.test(pw))s++;if(/[^A-Za-z0-9]/.test(pw))s++;return s>=5?3:s===4?2:s===3?1:0}
function syncType(){$('aco').firstChild.nodeValue=af.elements.ty.value==='shopper'?'Your name':'Company name'}
[].forEach.call(af.querySelectorAll('input[name=ty]'),function(r){r.onchange=syncType});
function setMode(m){mode=m;var r=m==='register';$('at').textContent=r?'Create your account':'Log in';$('atype').hidden=!r;$('aco').hidden=!r;$('apw2').hidden=!r;
$('ago').textContent=r?'Create account':'Log in';$('aswitch').textContent=r?'I have an account':'Create account';af.elements.pw.autocomplete=r?'new-password':'current-password';
af.elements.pw.type='password';af.elements.pw2.type='password';$('showpw').checked=false;$('pwm').textContent='';amsg.textContent='';amsg.className='msg';syncType()}
$('showpw').onchange=function(){var t=this.checked?'text':'password';af.elements.pw.type=t;af.elements.pw2.type=t};
af.elements.pw.oninput=function(){$('pwm').textContent=mode==='register'&&this.value?'Strength: '+['Weak','Fair','Good','Strong'][pwScore(this.value)]:''};
var fails=0,lockUntil=0;
af.onsubmit=function(e){e.preventDefault();var f=af.elements,em=f.em.value.trim().toLowerCase(),pw=f.pw.value,accs=accounts();
function bad(t){amsg.textContent=t;amsg.className='msg err'}
if(!window.crypto||!crypto.subtle)return bad('Sign-in is not supported in this browser.');
if(Date.now()<lockUntil)return bad('Too many attempts. Try again in '+Math.ceil((lockUntil-Date.now())/1000)+'s.');
if(pw.length<8)return bad('Password must be at least 8 characters.');
var done=function(a){fails=0;closeAuth();setAcct(a);if(pendingSell){pendingSell=false;if(a.type!=='shopper')openForm()}};
if(mode==='register'){var ty=f.ty.value,co=f.co.value.trim();
if(!co)return bad(ty==='shopper'?'Please enter your name.':'Please enter your company name.');
if(pwScore(pw)<1)return bad('Choose a stronger password: mix upper and lower case, numbers or symbols.');
if(pw!==f.pw2.value)return bad('Passwords do not match.');
if(accs[em])return bad('An account with this email already exists.');
var salt=Math.random().toString(36).slice(2)+Date.now().toString(36);
hash(pw,salt).then(function(h){var a={id:'a'+Math.random().toString(36).slice(2,10),em:em,co:co,type:ty,salt:salt,h:h};accs[em]=a;saveAccounts(accs);done(a)})}
else{var a=accs[em];var chk=a?hash(pw,a.salt):Promise.resolve(null);
chk.then(function(h){if(!a||h!==a.h){if(++fails>=5){lockUntil=Date.now()+30000;fails=0}return bad('Incorrect email or password.')}done(a)})}};
build();if(window.location.pathname==='/cart')renderCart();
return function cleanup() { clearInterval(timer); unsubscribeAuth(); document.removeEventListener('click', handleDocumentClick); document.removeEventListener('keydown', handleDocumentKeydown); delete window.__rr; };
}
