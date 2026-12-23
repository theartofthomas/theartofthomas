const $=s=>document.querySelector(s);
const gallery=$("#gallery");
const featured=collections.filter(c=>c.featured);
const dateFormatter=new Intl.DateTimeFormat("en-US",{month:"short",day:"numeric",year:"numeric",timeZone:"UTC"});
const displayDate=date=>/^\d{4}-\d{2}-\d{2}$/.test(date)?dateFormatter.format(new Date(date+"T00:00:00Z")):date;
let active=0,filter="all", currentProject=null, currentPhotos=[], currentPhoto=0, edition=0;
const lightbox=$("#lightbox");
function activeCollection(n,focus=false){
  active=(n+featured.length)%featured.length;
  const c=featured[active];
  [...gallery.children].forEach((el,i)=>{el.classList.toggle("active",i===active);if(i===active)el.setAttribute("aria-current","true");else el.removeAttribute("aria-current")});
  $("#current-name").textContent=c.name;
  $("#current-type").textContent=[c.type,displayDate(c.date)].filter(Boolean).join(" · ");
  $("#counter").textContent=String(active+1).padStart(2,"0")+" / "+String(featured.length).padStart(2,"0");
  if(focus)gallery.children[active].focus({preventScroll:true});
}
function makeCover(c){
  const img=document.createElement("img");
  img.src=c.cover;img.alt="";img.draggable=false;
  img.style.setProperty("--cover-zoom",String(c.coverZoom||1));
  img.style.setProperty("--cover-position",c.coverPosition||"center");
  return img;
}
featured.forEach((c,i)=>{
  const a=document.createElement("a");
  a.href="#collection/"+c.id;a.className="panel";a.setAttribute("aria-label","View "+c.name);
  const img=makeCover(c);img.loading=i===0?"eager":"lazy";
  a.append(img);
  const label=document.createElement("span");label.className="panel-title";label.textContent="VIEW PROJECT";a.append(label);
  a.addEventListener("pointerenter",e=>{if(e.pointerType!=="touch")activeCollection(i)});
  a.addEventListener("focus",()=>activeCollection(i));
  a.addEventListener("keydown",e=>{if(e.key==="ArrowRight"||e.key==="ArrowLeft"){e.preventDefault();activeCollection(i+(e.key==="ArrowRight"?1:-1),true)}});
  gallery.appendChild(a);
});
$("#prev").addEventListener("click",()=>activeCollection(active-1));
$("#next").addEventListener("click",()=>activeCollection(active+1));
let touchStart,touchMoved=false;
gallery.addEventListener("touchstart",e=>{touchStart=e.changedTouches[0].clientX;touchMoved=false},{passive:true});
gallery.addEventListener("touchend",e=>{if(touchStart===undefined)return;const dx=e.changedTouches[0].clientX-touchStart;if(Math.abs(dx)>45){touchMoved=true;activeCollection(active+(dx<0?1:-1))}touchStart=undefined;},{passive:true});
gallery.addEventListener("click",e=>{if(touchMoved){e.preventDefault();touchMoved=false}});
activeCollection(0);
function renderWork(){
  const work=$("#work-grid");
  work.replaceChildren();
  collections.filter(c=>filter==="all"||c.filters.includes(filter)).sort((a,b)=>(b.date||"").localeCompare(a.date||"")).forEach(c=>{
    const a=document.createElement("a");a.href="#collection/"+c.id;a.className="work-card";
    const fig=document.createElement("figure"),img=makeCover(c);
    img.alt=c.name+" project cover";img.loading="lazy";fig.append(img);
    const meta=document.createElement("div"),name=document.createElement("strong"),type=document.createElement("small");
    name.textContent=c.name;type.textContent=[c.type,displayDate(c.date)].filter(Boolean).join(" · ");meta.append(name,type);a.append(fig,meta);work.append(a);
  })
}
document.querySelectorAll("[data-filter]").forEach(b=>b.addEventListener("click",()=>{
  filter=b.dataset.filter;
  document.querySelectorAll("[data-filter]").forEach(x=>x.setAttribute("aria-pressed",x===b?"true":"false"));
  renderWork();
}));
renderWork();
function showPhoto(i){
  currentPhoto=(i+currentPhotos.length)%currentPhotos.length;
  $("#lightbox-image").src=currentPhotos[currentPhoto].src;
  $("#lightbox-image").alt=currentProject.name+" — photo "+(currentPhoto+1);
  $("#lightbox-count").textContent=(currentPhoto+1)+" / "+currentPhotos.length;
  $("#lightbox-caption").textContent=currentProject.name;
  $("#lightbox-prev").hidden=currentPhotos.length===1;
  $("#lightbox-next").hidden=currentPhotos.length===1;
}
function openPhoto(i){
  showPhoto(i);lightbox.showModal();document.body.style.overflow="hidden";$("#lightbox-close").focus();
}
lightbox.addEventListener("close",()=>{document.body.style.overflow=""});
lightbox.addEventListener("click",e=>{if(e.target===lightbox)lightbox.close()});
lightbox.addEventListener("keydown",e=>{
  if(e.key==="ArrowRight")showPhoto(currentPhoto+1);
  if(e.key==="ArrowLeft")showPhoto(currentPhoto-1);
});
$("#lightbox-close").addEventListener("click",()=>lightbox.close());
$("#lightbox-prev").addEventListener("click",()=>showPhoto(currentPhoto-1));
$("#lightbox-next").addEventListener("click",()=>showPhoto(currentPhoto+1));
function renderPhotos(){
  const c=currentProject;
  currentPhotos=c.editions?c.editions[edition].photos:c.photos;
  const photos=$("#project-photos");
  photos.replaceChildren();
  photos.className="project-photos"+(currentPhotos.length===1?" single-photo":currentPhotos.length>=7?" many-photos":"");
  currentPhotos.forEach((p,i)=>{
    const b=document.createElement("button");b.className="project-photo";b.type="button";
    b.setAttribute("aria-label","Open photo "+(i+1)+" of "+currentPhotos.length);
    if(p.width/p.height>1.2&&currentPhotos.length<7)b.classList.add("wide-photo");
    const img=document.createElement("img");img.src=p.src;img.alt=c.name+" — image "+(i+1);
    img.width=p.width;img.height=p.height;img.loading=i<3?"eager":"lazy";img.draggable=false;
    b.append(img);b.addEventListener("click",()=>openPhoto(i));photos.append(b);
  });
}
function renderProject(c,i){
  currentProject=c;edition=0;
  $("#detail-name").textContent=c.name;
  $("#detail-type").textContent=[c.type,displayDate(c.date)].filter(Boolean).join(" · ");
  const credits=$("#project-credits");credits.replaceChildren();
  (c.credits||[]).forEach(credit=>{
    const item=document.createElement("div"),dt=document.createElement("dt"),dd=document.createElement("dd");
    dt.textContent=credit.label;dd.textContent=credit.name;
    if(credit.instagram && /^[a-zA-Z0-9._]+$/.test(credit.instagram)){
      const a=document.createElement("a");a.className="credit-handle";a.href="https://www.instagram.com/"+credit.instagram+"/";a.textContent="@"+credit.instagram;a.target="_blank";a.rel="noopener noreferrer";dd.append(" ",a);
    }
    item.append(dt,dd);credits.append(item);
  });
  credits.hidden=!(c.credits||[]).length;
  const editions=$("#editions");editions.replaceChildren();editions.hidden=!c.editions;
  if(c.editions)c.editions.forEach((opt,n)=>{
    const b=document.createElement("button");b.type="button";b.textContent=opt.label;b.setAttribute("aria-pressed",n===edition?"true":"false");
    b.addEventListener("click",()=>{edition=n;[...editions.children].forEach((x,k)=>x.setAttribute("aria-pressed",k===n?"true":"false"));renderPhotos()});
    editions.append(b);
  });
  $(".project-metadata").hidden=credits.hidden&&editions.hidden;
  const next=collections[(i+1)%collections.length];
  $("#next-project").href="#collection/"+next.id;$("#next-project").textContent="Next: "+next.name;
  const f=featured.findIndex(p=>p.id===c.id);if(f>=0)activeCollection(f);
  renderPhotos();
}
function route(){
  const hash=location.hash.replace(/^#/,"")||"home";
  let view=["home","work","about"].includes(hash)?hash:"home";
  if(lightbox.open)lightbox.close();
  if(hash.startsWith("collection/")){
    const id=hash.split("/")[1];
    const i=collections.findIndex(c=>c.id===(id==="test-shoot"?"portrait":id));
    if(i>=0){view="detail";renderProject(collections[i],i)}
  }
  document.querySelectorAll(".view").forEach(s=>{s.hidden=s.id!==view});
  document.querySelectorAll("[data-nav]").forEach(a=>{
    const on=a.dataset.nav===(view==="detail"?"work":view);
    a.classList.toggle("active",on);if(on)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current");
  });
  document.title=(view==="detail"?$("#detail-name").textContent:view==="home"?"Portfolio":view[0].toUpperCase()+view.slice(1))+" — theartofthomas";
  window.scrollTo(0,0);
}
window.addEventListener("hashchange",route);
$("#year").textContent=new Date().getFullYear();
route();
