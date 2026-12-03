const products = [
{id:1,name:"Strawberry Celebration Cake",category:"Cakes",price:1299,tag:"Bestseller",desc:"Vanilla sponge layered with fresh strawberry cream and seasonal berries.",img:"https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=85"},
{id:2,name:"Chocolate Truffle Cake",category:"Cakes",price:999,tag:"Crowd favourite",desc:"Rich chocolate sponge, silky ganache and delicate chocolate curls.",img:"https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=800&q=85"},
{id:3,name:"Blueberry Cheesecake",category:"Desserts",price:849,tag:"House special",desc:"Creamy baked cheesecake finished with a bright blueberry compote.",img:"https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=800&q=85"},
{id:4,name:"Red Velvet Slice",category:"Cakes",price:249,tag:"",desc:"Soft red velvet sponge with a smooth cream cheese frosting.",img:"https://images.unsplash.com/photo-1586788680434-30d324b2d46f?auto=format&fit=crop&w=800&q=85"},
{id:5,name:"Butter Croissant",category:"Pastries",price:149,tag:"Fresh daily",desc:"Golden, flaky layers made with cultured butter.",img:"https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=800&q=85"},
{id:6,name:"Double Choc Cookies",category:"Cookies",price:299,tag:"Pack of 4",desc:"Crisp edges, soft centres and generous chocolate chunks.",img:"https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=800&q=85"},
{id:7,name:"Almond Tea Cake",category:"Pastries",price:399,tag:"",desc:"A tender tea cake with toasted almonds and a hint of vanilla.",img:"https://images.unsplash.com/photo-1602351447937-745cb720612f?auto=format&fit=crop&w=800&q=85"},
{id:8,name:"Country Sourdough",category:"Breads",price:220,tag:"Small batch",desc:"Slow-fermented loaf with a crisp crust and airy crumb.",img:"https://images.unsplash.com/photo-1585478259715-876acc5be8eb?auto=format&fit=crop&w=800&q=85"}
];

function localProductFallback(product){
  const name=product.name.toLowerCase();
  if(name.includes("croissant")||name.includes("sourdough")||name.includes("bread")) return "assets/newsletter-sticker-croissant.png";
  if(name.includes("chocolate")||name.includes("brownie")||name.includes("cookie")) return "assets/seasonal-chocolate-cake.png";
  if(name.includes("gift")||name.includes("hamper")) return "assets/newsletter-sticker-gift.png";
  if(name.includes("macaron")) return "assets/newsletter-cake-clean.png";
  return "assets/promise-strawberry-cake.webp";
}
function productImageFallback(product){
  return `onerror="this.onerror=null;this.src='${localProductFallback(product)}';"`;
}

const validCategories=["All","Cakes","Pastries","Cookies","Breads","Desserts","Gift Boxes"];
const pageParams=new URLSearchParams(location.search);
let activeCategory=pageParams.get("category")||"All", searchTerm=pageParams.get("q")||"", shopPriceMax=4999, cart=JSON.parse(localStorage.getItem("cc_cart")||"[]"), wishlist=JSON.parse(localStorage.getItem("cc_wishlist")||"[]"), toastTimer;
if(!validCategories.includes(activeCategory))activeCategory="All";
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)], money=n=>"₹"+Number(n).toLocaleString("en-IN");
function showToast(msg){const t=$("#toast");t.textContent=msg;t.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove("show"),2400)}
function renderProducts(){
  let list=products.filter(p=>(activeCategory==="All"||p.category===activeCategory)&&p.price<=shopPriceMax&&(`${p.name} ${p.category} ${p.desc}`).toLowerCase().includes(searchTerm.toLowerCase()));
  const sort=$("#sortSelect").value;
  if(sort==="low")list.sort((a,b)=>a.price-b.price);
  if(sort==="high")list.sort((a,b)=>b.price-a.price);
  if(sort==="name")list.sort((a,b)=>a.name.localeCompare(b.name));
  if(document.body.dataset.page==="shop"){
    $("#productGrid").innerHTML=list.map(p=>`<article class="product-card cc-shop-product-card"><div class="product-image cc-shop-product-image" data-product="${p.id}">${p.tag?`<span class="product-tag">${p.tag}</span>`:""}<img src="${p.img}" alt="${p.name}" loading="lazy" ${productImageFallback(p)}><button class="wish-btn ${wishlist.includes(p.id)?"active":""}" data-wish="${p.id}" aria-label="${wishlist.includes(p.id)?"Remove":"Add"} ${p.name} ${wishlist.includes(p.id)?"from":"to"} wishlist">${wishlist.includes(p.id)?"♥":"♡"}</button><button class="quick-view-btn" data-quick-view="${p.id}" type="button">View Product <span>↗</span></button></div><div class="product-info cc-shop-product-info"><span class="product-category">${p.category}</span><h3>${p.name}</h3><div class="cc-shop-product-meta"><b class="product-price">${money(p.price)}</b><span>Handcrafted</span></div><button class="cc-shop-add-btn" data-add="${p.id}" aria-label="Add ${p.name} to cart">Add to Cart <span aria-hidden="true">♧</span></button></div></article>`).join("");
    const count=$("#shopResultCount"); if(count)count.textContent=list.length?`Showing ${list.length} of ${products.length} available products`:`No products match these filters`;
    const priceValue=$("#shopPriceValue"); if(priceValue)priceValue.textContent=money(shopPriceMax);
    $$("[data-shop-category]").forEach(input=>input.checked=activeCategory==="All"?false:input.dataset.shopCategory===activeCategory);
  }else{
    $("#productGrid").innerHTML=list.map(p=>`<article class="product-card"><div class="product-image" data-product="${p.id}">${p.tag?`<span class="product-tag">${p.tag}</span>`:""}<img src="${p.img}" alt="${p.name}" loading="lazy" ${productImageFallback(p)}><button class="wish-btn ${wishlist.includes(p.id)?"active":""}" data-wish="${p.id}" aria-label="Add ${p.name} to wishlist">${wishlist.includes(p.id)?"♥":"♡"}</button><button class="quick-view-btn" data-quick-view="${p.id}" type="button">Quick view <span>↗</span></button></div><div class="product-info"><span class="product-category">${p.category}</span><h3>${p.name}</h3><p>${p.desc}</p><div class="product-bottom"><span class="product-price">${money(p.price)}</span><button class="add-btn" data-add="${p.id}" aria-label="Add ${p.name} to cart">+</button></div></div></article>`).join("");
  }
  $("#emptyState").classList.toggle("hidden",list.length>0);
}
function persist(){localStorage.setItem("cc_cart",JSON.stringify(cart));localStorage.setItem("cc_wishlist",JSON.stringify(wishlist));updateCounts()}
function updateCounts(){$("#cartCount").textContent=cart.reduce((s,x)=>s+x.qty,0);$("#drawerCount").textContent=`(${cart.reduce((s,x)=>s+x.qty,0)})`;$("#cartSubtotal").textContent=money(cart.reduce((s,x)=>s+x.price*x.qty,0))}
function addToCart(id,qty=1){const p=products.find(x=>x.id===Number(id));if(!p)return;const existing=cart.find(x=>x.id===p.id);if(existing)existing.qty+=qty;else cart.push({...p,qty});persist();renderCart();showToast(`${p.name} added to your bag`)}
function toggleWish(id){id=Number(id);wishlist=wishlist.includes(id)?wishlist.filter(x=>x!==id):[...wishlist,id];persist();renderProducts();renderWishlist();showToast(wishlist.includes(id)?"Saved to your wishlist":"Removed from wishlist")}
function renderCart(){const el=$("#cartItems");if(!cart.length){el.innerHTML='<div class="empty-state">Your bag is waiting for something sweet. ♡</div>';updateCounts();return}el.innerHTML=cart.map(x=>`<div class="cart-row"><img src="${x.img}" alt="${x.name}" ${productImageFallback(x)}><div><b>${x.name}</b><small>${money(x.price)} each</small><div class="qty-controls"><button data-qty="${x.id}" data-change="-1">−</button><span>${x.qty}</span><button data-qty="${x.id}" data-change="1">+</button></div></div><div><b>${money(x.price*x.qty)}</b><button class="remove-item" data-remove="${x.id}">Remove</button></div></div>`).join("");updateCounts()}
function renderWishlist(){const el=$("#wishlistItems");const items=products.filter(p=>wishlist.includes(p.id));el.innerHTML=items.length?items.map(p=>`<div class="cart-row"><img src="${p.img}" alt="${p.name}" ${productImageFallback(p)}><div><b>${p.name}</b><small>${money(p.price)}</small><button class="remove-item" data-wish="${p.id}">Remove</button></div><button class="add-btn" data-add="${p.id}">+</button></div>`).join(""):'<div class="empty-state">Your wishlist is a little empty. Save a treat you love! ♡</div>'}
function openDrawer(id){closeOverlays();$("#overlay").classList.add("show");$(id).classList.add("open")}
function closeOverlays(){$("#overlay").classList.remove("show");$$(".drawer,.modal").forEach(x=>x.classList.remove("open"))}
function openProduct(id){const p=products.find(x=>x.id===Number(id));if(!p)return;$("#productModalContent").innerHTML=`<div class="product-modal-layout"><img src="${p.img}" alt="${p.name}" ${productImageFallback(p)}><div><div class="eyebrow">${p.category} · CRUMB & CRAFT</div><h2>${p.name}</h2><p>${p.desc} Thoughtfully made in small batches with quality ingredients.</p><label>Choose your size<select id="modalSize"><option value="0">Regular</option><option value="250">Large (+₹250)</option><option value="500">Celebration (+₹500)</option></select></label><label>Personal message (optional)<input id="modalMessage" placeholder="Add a little note..." /></label><div class="modal-price" id="modalPrice">${money(p.price)}</div><button class="button button-dark full-width" id="modalAdd">Add to bag <span>→</span></button><small class="form-note">Sample product experience. Availability and final pricing will be confirmed at checkout.</small></div></div>`;$("#productModal").classList.add("open");$("#overlay").classList.add("show");$("#modalSize").addEventListener("change",e=>$("#modalPrice").textContent=money(p.price+Number(e.target.value)));$("#modalAdd").addEventListener("click",()=>{addToCart(p.id);closeOverlays();openDrawer("#cartDrawer")})}
$("#productGrid").addEventListener("click",e=>{const wish=e.target.closest("[data-wish]"),add=e.target.closest("[data-add]"),quick=e.target.closest("[data-quick-view]"),image=e.target.closest("[data-product]");if(wish){e.stopPropagation();toggleWish(wish.dataset.wish)}else if(add){e.stopPropagation();addToCart(add.dataset.add)}else if(quick){e.stopPropagation();openProduct(quick.dataset.quickView)}else if(image)openProduct(image.dataset.product)});
$("#cartItems").addEventListener("click",e=>{const q=e.target.closest("[data-qty]"),r=e.target.closest("[data-remove]");if(q){const item=cart.find(x=>x.id===Number(q.dataset.qty));item.qty+=Number(q.dataset.change);if(item.qty<=0)cart=cart.filter(x=>x.id!==item.id);persist();renderCart()}if(r){cart=cart.filter(x=>x.id!==Number(r.dataset.remove));persist();renderCart()}});
$("#wishlistItems").addEventListener("click",e=>{const w=e.target.closest("[data-wish]"),a=e.target.closest("[data-add]");if(w)toggleWish(w.dataset.wish);if(a)addToCart(a.dataset.add)});
$("#cartToggle").onclick=()=>{renderCart();openDrawer("#cartDrawer")};$("#wishlistToggle").onclick=()=>{renderWishlist();openDrawer("#wishlistDrawer")};$("#overlay").onclick=closeOverlays;$$("[data-close]").forEach(b=>b.addEventListener("click",closeOverlays));
$("#filterChips").addEventListener("click",e=>{const b=e.target.closest("[data-filter]");if(!b)return;activeCategory=b.dataset.filter;$$(".chip").forEach(x=>x.classList.toggle("active",x===b));$$(".category-card").forEach(x=>{const selected=x.dataset.category===activeCategory||(activeCategory==="All"&&x.dataset.category==="Cakes");x.classList.toggle("selected",selected);x.setAttribute("aria-pressed",selected?"true":"false")});renderProducts()});
$$(".category-card").forEach(b=>b.addEventListener("click",()=>{
  const category=b.dataset.category||"All";
  // Homepage and Collections cards are entry points into the Shop page.
  // On Shop itself, retain the existing in-page filter interaction.
  if(document.body.dataset.page!=="shop"){
    const target=new URL("shop.html",window.location.href);
    if(category!=="All")target.searchParams.set("category",category);
    window.location.href=target.href;
    return;
  }
  activeCategory=category;
  $$(".chip").forEach(x=>{const active=x.dataset.filter===activeCategory;x.classList.toggle("active",active);x.setAttribute("aria-pressed",active?"true":"false")});
  $$(".category-card").forEach(x=>{
    const selected=x.dataset.category===activeCategory;
    x.classList.toggle("selected",selected);
    x.setAttribute("aria-pressed",selected?"true":"false");
  });
  renderProducts();
  $("#shop").scrollIntoView({behavior:"smooth"});
}));
$("#sortSelect").onchange=renderProducts;
$("#viewAll")?.addEventListener("click",()=>{activeCategory="All";searchTerm="";$("#globalSearch").value="";$(".chip").forEach(x=>x.classList.toggle("active",x.dataset.filter==="All"));renderProducts()});
// Shop-only filters: current catalogue records support category, price, search and sorting.
$$("[data-shop-category]").forEach(input=>input.addEventListener("change",()=>{
  if(input.checked){activeCategory=input.dataset.shopCategory;$$("[data-shop-category]").forEach(other=>{if(other!==input)other.checked=false})}else activeCategory="All";
  $$("#filterChips .chip").forEach(chip=>{const active=chip.dataset.filter===activeCategory;chip.classList.toggle("active",active);chip.setAttribute("aria-pressed",active?"true":"false")});renderProducts();
}));
$("#shopPriceMax")?.addEventListener("input",event=>{shopPriceMax=Number(event.target.value);renderProducts()});
$("#shopFilterReset")?.addEventListener("click",()=>{activeCategory="All";searchTerm="";shopPriceMax=4999;$("#shopPriceMax").value="4999";$("#shopSearchInput").value="";$("#globalSearch").value="";$("#sortSelect").value="featured";$$("#filterChips .chip").forEach(chip=>{const active=chip.dataset.filter==="All";chip.classList.toggle("active",active);chip.setAttribute("aria-pressed",active?"true":"false")});renderProducts()});
$("#shopSearchForm")?.addEventListener("submit",event=>{event.preventDefault();searchTerm=$("#shopSearchInput").value.trim();$("#globalSearch").value=searchTerm;activeCategory="All";$$("#filterChips .chip").forEach(chip=>{const active=chip.dataset.filter==="All";chip.classList.toggle("active",active);chip.setAttribute("aria-pressed",active?"true":"false")});renderProducts()});
$("#shopSearchInput")?.addEventListener("input",event=>{searchTerm=event.target.value.trim();$("#globalSearch").value=searchTerm;activeCategory="All";$$("#filterChips .chip").forEach(chip=>{const active=chip.dataset.filter==="All";chip.classList.toggle("active",active);chip.setAttribute("aria-pressed",active?"true":"false")});renderProducts()});
$("#searchToggle").onclick=()=>{$("#searchPanel").classList.toggle("show");if($("#searchPanel").classList.contains("show"))$("#globalSearch").focus()};
function doSearch(){searchTerm=$("#globalSearch").value.trim();if(document.body.dataset.page!=="shop"){location.href=`shop.html?q=${encodeURIComponent(searchTerm)}`;return;}if($("#shopSearchInput"))$("#shopSearchInput").value=searchTerm;activeCategory="All";$$(".chip").forEach(x=>x.classList.toggle("active",x.dataset.filter==="All"));renderProducts();$("#shop").scrollIntoView({behavior:"smooth"});$("#searchPanel").classList.remove("show")}
$("#searchSubmit").onclick=doSearch;$("#globalSearch").addEventListener("keydown",e=>{if(e.key==="Enter")doSearch()});
$("#mobileMenuBtn").onclick=()=>$("#mainNav").classList.toggle("open");$$(".nav-link").forEach(a=>a.addEventListener("click",()=>$("#mainNav").classList.remove("open")));
$("#openStudio").onclick=()=>{$("#studioResult").classList.add("hidden");$("#studioForm").classList.remove("hidden");$("#studioModal").classList.add("open");$("#overlay").classList.add("show")};
// Live cake brief preview: reflects the selected flavour and size without pretending to generate an AI image.
function updateStudioPreview(){const flavour=$("#cakeFlavour")?.value||"Chocolate",size=$("#cakeSize")?.value||"1 kg";const title=$("#studioPreviewTitle"),detail=$("#studioPreviewDetail");if(title)title.textContent=`${flavour} · ${size}`;if(detail)detail.textContent=`A ${flavour.toLowerCase()} cake, planned around your celebration.`;const preview=$("#studioLivePreview");if(preview)preview.dataset.flavour=flavour.toLowerCase().replaceAll(" ","-")}
["#cakeFlavour","#cakeSize","#occasion"].forEach(selector=>$(selector)?.addEventListener("change",updateStudioPreview));updateStudioPreview();
$("#studioForm").addEventListener("submit",e=>{e.preventDefault();const data={occasion:$("#occasion").value,size:$("#cakeSize").value,flavour:$("#cakeFlavour").value,idea:$("#cakePrompt").value,budget:$("#cakeBudget").value,reference:"CC-"+Math.random().toString(36).slice(2,8).toUpperCase()};$("#studioForm").classList.add("hidden");$("#studioResult").classList.remove("hidden");$("#studioResult").innerHTML=`<h3>Your cake brief is ready ✨</h3><p><b>Reference:</b> ${data.reference}<br><b>Occasion:</b> ${data.occasion}<br><b>Size & flavour:</b> ${data.size} · ${data.flavour}<br><b>Budget:</b> ${data.budget}<br><b>Your idea:</b> ${data.idea}</p><p>This is a local demo preview. In the connected version, this brief will be sent to the bakery for review and quotation.</p><button class="button button-dark full-width" id="newBrief">Create another brief</button>`;$("#newBrief").onclick=()=>{$("#studioForm").reset();$("#studioForm").classList.remove("hidden");$("#studioResult").classList.add("hidden")};showToast("Your cake brief has been prepared")});
$("#newsletterForm").addEventListener("submit",e=>{e.preventDefault();showToast("Thank you for joining our sweet circle!");e.target.reset()});
$("#checkoutBtn").onclick=()=>showToast("Checkout will be connected in the backend phase.");
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeOverlays()});
if($("#globalSearch"))$("#globalSearch").value=searchTerm;
if($("#shopSearchInput"))$("#shopSearchInput").value=searchTerm;
$$(".chip").forEach(x=>{const active=x.dataset.filter===activeCategory;x.classList.toggle("active",active);x.setAttribute("aria-pressed",active?"true":"false")});
$$(".category-card").forEach(x=>{const selected=x.dataset.category===activeCategory||(activeCategory==="All"&&x.dataset.category==="Cakes");x.classList.toggle("selected",selected);x.setAttribute("aria-pressed",selected?"true":"false")});
renderProducts();renderCart();renderWishlist();
// Editorial hero carousel: each slide updates the image and ingredient story.
const heroSlides = [
  {eyebrow:"SIGNATURE CHOCOLATE",title:'Decadent <em>Chocolate</em><br>& Sweet Moments.',description:'Deep cocoa, silky ganache and delicate handmade details. A little indulgence for the moments worth celebrating.',image:'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=1400&q=90',alt:'Rich chocolate celebration cake',card:"Dark Belgian Cocoa",detail:"Deep, smooth chocolate layers",label:"01 · Chocolate"},
  {eyebrow:"BERRY BEAUTIFUL",title:'Strawberry <em>Celebration</em><br>& Fresh Cream.',description:'Soft vanilla sponge, cloud-like cream and bright seasonal berries, layered into something lovely.',image:'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=1400&q=90',alt:'Strawberry cream celebration cake',card:"Fresh Seasonal Berries",detail:"Picked for a brighter bite",label:"02 · Strawberry"},
  {eyebrow:"FRENCH PATISSERIE",title:'Flaky <em>Croissants</em><br>& Golden Pastries.',description:'Traditional slow-fermented French viennoiserie crafted with pure cultured butter, baked fresh before dawn for supreme aroma and crispness.',image:'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=1400&q=90',alt:'Golden butter croissants fresh from the oven',card:"Pure Cultured Butter",detail:"Delicate, golden layers",label:"03 · Pastries"}
];
let heroIndex=0, heroTimer;
function setHeroSlide(index){
  heroIndex=(index+heroSlides.length)%heroSlides.length;
  const slide=heroSlides[heroIndex], image=document.querySelector('#heroImage');
  const title=document.querySelector('#heroTitle'), desc=document.querySelector('#heroDescription');
  if(!image||!title||!desc)return;
  image.style.opacity='0';
  title.classList.add('slide-out'); desc.classList.add('slide-out');
  window.setTimeout(()=>{
    image.src=slide.image; image.alt=slide.alt;
    title.innerHTML=slide.title; desc.textContent=slide.description;
    document.querySelector('#heroEyebrow').textContent=slide.eyebrow;
    document.querySelector('#heroIngredient b').textContent=slide.card;
    document.querySelector('#heroIngredient div span').textContent=slide.detail;
    image.onload=()=>{image.style.opacity='1'};
    if(image.complete)image.style.opacity='1';
    title.classList.remove('slide-out');desc.classList.remove('slide-out');
    document.querySelectorAll('.hero-tab').forEach((tab,i)=>{tab.classList.toggle('active',i===heroIndex);tab.setAttribute('aria-selected',i===heroIndex?'true':'false')});
  },220);
  resetHeroTimer();
}
function resetHeroTimer(){clearInterval(heroTimer);if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches)heroTimer=setInterval(()=>setHeroSlide(heroIndex+1),7000)}
document.querySelector('#heroPrev')?.addEventListener('click',()=>setHeroSlide(heroIndex-1));
document.querySelector('#heroNext')?.addEventListener('click',()=>setHeroSlide(heroIndex+1));
document.querySelectorAll('.hero-tab').forEach(tab=>tab.addEventListener('click',()=>setHeroSlide(Number(tab.dataset.slide))));
const heroVisual=document.querySelector('.hero-visual-editorial');
if(heroVisual){heroVisual.addEventListener('mouseenter',()=>clearInterval(heroTimer));heroVisual.addEventListener('mouseleave',resetHeroTimer);let startX=0;heroVisual.addEventListener('touchstart',e=>{startX=e.changedTouches[0].clientX},{passive:true});heroVisual.addEventListener('touchend',e=>{const delta=e.changedTouches[0].clientX-startX;if(Math.abs(delta)>45)setHeroSlide(heroIndex+(delta<0?1:-1))},{passive:true});heroVisual.addEventListener('mousemove',e=>{if(matchMedia('(pointer:coarse)').matches)return;const r=heroVisual.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;const frame=heroVisual.querySelector('.hero-photo-frame');if(frame)frame.style.transform=`rotate(${2+x*2}deg) translate3d(${x*7}px,${y*7}px,0)`});heroVisual.addEventListener('mouseleave',()=>{const frame=heroVisual.querySelector('.hero-photo-frame');if(frame)frame.style.transform=''})}
resetHeroTimer();

// Homepage newsletter: isolated one-time reveal for this section only.
(() => {
  const section = document.querySelector('body[data-page="home"] #newsletter');
  if (!section) return;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const reveal = () => { section.classList.remove('newsletter-motion-pending'); section.classList.add('newsletter-motion-ready'); };
  if (reduced || !('IntersectionObserver' in window)) { reveal(); return; }
  section.classList.add('newsletter-motion-pending');
  const observer = new IntersectionObserver(entries => {
    if (entries.some(entry => entry.isIntersecting)) { reveal(); observer.disconnect(); }
  }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
  observer.observe(section);
})();

// Reveal sections as they enter the viewport; reduced-motion users see content immediately.
const revealTargets=document.querySelectorAll('.category-strip,.shop-section,.seasonal,.ai-section,.story-section,.promise-band,.reviews,.newsletter,.gallery-section,.product-card,.category-card,.footer-main');
if('IntersectionObserver' in window&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches){
  const revealObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('in-view');revealObserver.unobserve(entry.target)}}),{threshold:.08,rootMargin:'0px 0px -35px 0px'});
  revealTargets.forEach((el,i)=>{el.classList.add('reveal');if(el.classList.contains('category-card')||el.classList.contains('product-card'))el.style.setProperty('--reveal-delay',`${(i%5)*65}ms`);revealObserver.observe(el)});
}

// Accessible image lightbox for the bakery gallery.
const galleryImages=[
  'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=1400&q=90',
  'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=1400&q=90',
  'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=1400&q=90',
  'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=1400&q=90'
];
let galleryIndex=0;const lightbox=document.querySelector('#galleryLightbox'),lightboxImage=document.querySelector('#lightboxImage');
function showGalleryImage(i){galleryIndex=(i+galleryImages.length)%galleryImages.length;lightboxImage.src=galleryImages[galleryIndex]}
document.querySelectorAll('[data-gallery]').forEach(tile=>tile.addEventListener('click',()=>{showGalleryImage(Number(tile.dataset.gallery));lightbox.classList.add('open');document.body.style.overflow='hidden'}));
document.querySelector('#galleryClose')?.addEventListener('click',()=>{lightbox.classList.remove('open');document.body.style.overflow=''});
document.querySelector('#galleryPrev')?.addEventListener('click',()=>showGalleryImage(galleryIndex-1));
document.querySelector('#galleryNext')?.addEventListener('click',()=>showGalleryImage(galleryIndex+1));
lightbox?.addEventListener('click',e=>{if(e.target===lightbox){lightbox.classList.remove('open');document.body.style.overflow=''}});
document.addEventListener('keydown',e=>{if(!lightbox?.classList.contains('open'))return;if(e.key==='ArrowRight')showGalleryImage(galleryIndex+1);if(e.key==='ArrowLeft')showGalleryImage(galleryIndex-1);if(e.key==='Escape'){lightbox.classList.remove('open');document.body.style.overflow=''}});

// Keep the mobile navigation and search panel aligned with the announcement-free header.
document.querySelectorAll('.nav-link').forEach(link=>link.addEventListener('click',()=>document.querySelector('#mainNav')?.classList.remove('open')));

// Gentle pointer parallax: decorative hero layers follow the cursor slightly on desktop.
(() => {
  const hero = document.querySelector('.hero-editorial');
  if (!hero || !window.matchMedia('(hover: hover) and (pointer: fine)').matches || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const layers = [
    { selector: '.ribbon-top', factor: 5 },
    { selector: '.ribbon-bottom', factor: -7 },
    { selector: '.hero-chocolate-swoosh', factor: 4 },
    { selector: '.hero-sketch-mark', factor: -9 },
    { selector: '.hero-seal', factor: 7 },
    { selector: '.hero-ingredient-card', factor: -6 }
  ].map(item => ({ ...item, element: hero.querySelector(item.selector) })).filter(item => item.element);

  hero.addEventListener('pointermove', event => {
    const bounds = hero.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - .5;
    const y = (event.clientY - bounds.top) / bounds.height - .5;
    layers.forEach(({ element, factor }) => {
      element.style.translate = `${(x * factor).toFixed(2)}px ${(y * factor).toFixed(2)}px`;
    });
  });
  hero.addEventListener('pointerleave', () => {
    layers.forEach(({ element }) => { element.style.translate = ''; });
  });
})();

// Shared premium cake footer reveal: one-time, lightweight and reduced-motion aware.
(() => {
  const footer = document.querySelector('.site-footer');
  if (!footer) return;
  const activate = () => { footer.classList.add('is-visible', 'in-view'); };
  if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    activate();
    return;
  }
  const observer = new IntersectionObserver(entries => {
    if (entries.some(entry => entry.isIntersecting)) {
      activate();
      observer.disconnect();
    }
  }, { threshold: 0.12 });
  observer.observe(footer);
})();


// Homepage Our Story section reveals — isolated to #story and reduced-motion aware.
(() => {
  const section = document.querySelector('body[data-page="home"] .story-homepage');
  if (!section) return;
  const items = section.querySelectorAll('.story-reveal');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced || !('IntersectionObserver' in window)) {
    items.forEach(item => item.classList.add('story-in'));
    return;
  }
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('story-in');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -25px 0px' });
  items.forEach((item, index) => {
    item.style.transitionDelay = `${Math.min(index % 4, 3) * 75}ms`;
    observer.observe(item);
  });
})();


// Homepage #gallery-only reveal sequence. One-time observer; existing
// gallery lightbox, navigation, and all other page interactions stay intact.
(() => {
  const gallery = document.querySelector('body[data-page="home"] #gallery.gallery-section');
  if (!gallery) return;

  const reduceMotion = window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const reveal = () => {
    gallery.classList.remove('gallery-motion-pending');
    gallery.classList.add('gallery-motion-ready');
  };

  if (reduceMotion || !('IntersectionObserver' in window)) {
    reveal();
    return;
  }

  gallery.classList.add('gallery-motion-pending');

  const observer = new IntersectionObserver((entries) => {
    const entry = entries.find(item => item.target === gallery);
    if (!entry || !entry.isIntersecting) return;
    reveal();
    observer.unobserve(gallery);
    observer.disconnect();
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -8% 0px'
  });

  observer.observe(gallery);
})();
