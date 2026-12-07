(()=>{
const t=document.querySelector(".menu-toggle"),l=document.querySelector(".nav-links");
if(t&&l)t.addEventListener("click",()=>{const e=t.getAttribute("aria-expanded")==="true";t.setAttribute("aria-expanded",String(!e));l.classList.toggle("open",!e)});
document.querySelectorAll("[data-year]").forEach(e=>e.textContent=new Date().getFullYear());
// copy buttons (auto-added to .code blocks, manual on .codebox)
document.querySelectorAll(".code").forEach(c=>{const w=document.createElement("div");w.className="codebox";const h=document.createElement("header");h.innerHTML='<span>terminal</span><button class="copy" type="button">Copy</button>';c.parentNode.insertBefore(w,c);c.classList.remove("code");const p=document.createElement("pre");p.innerHTML=c.innerHTML.replace(/<br\s*\/?>/g,"\n");c.remove();w.append(h,p)});
document.addEventListener("click",e=>{const b=e.target.closest(".copy");if(!b)return;const pre=b.closest(".codebox").querySelector("pre:not([hidden])");navigator.clipboard.writeText(pre.innerText).then(()=>{b.textContent="Copied";setTimeout(()=>b.textContent="Copy",1500)}).catch(()=>{})});
// snippet tabs
document.querySelectorAll(".tabs").forEach(tb=>{const box=tb.nextElementSibling;tb.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;tb.querySelectorAll("button").forEach(x=>x.setAttribute("aria-selected",x===b));box.querySelectorAll("pre").forEach(p=>p.hidden=p.dataset.tab!==b.dataset.tab);box.querySelector("header span").textContent=b.dataset.file})});
// live compatibility demo
const sim=document.getElementById("sim");
if(sim){
const R={cpu:{AM5:"AM5",LGA1700:"LGA1700"},ram:{DDR5:"DDR5",DDR4:"DDR4"}};
const mb={AM5:{ram:"DDR5",name:"B650 board"},LGA1700:{ram:"DDR4",name:"B660 board"}};
const $=id=>document.getElementById(id);
function run(){
const board=$("s-board").value,cpu=$("s-cpu").value,ram=$("s-ram").value,m=mb[board];
const okCpu=cpu===board,okRam=ram===m.ram;
$("slot-cpu").setAttribute("class","slot "+(okCpu?"on":"bad"));
$("slot-ram").setAttribute("class","slot "+(okRam?"on":"bad"));
$("slot-ram2").setAttribute("class","slot "+(okRam?"on":"bad"));
const v=$("verdict");
if(okCpu&&okRam){v.className="verdict ok";v.textContent="✔ Compatible. "+cpu+" matches the "+board+" socket and "+ram+" is supported.";}
else{v.className="verdict no";v.textContent="✖ "+(!okCpu?"Socket mismatch: a "+cpu+" CPU cannot fit an "+board+" board. ":"")+(!okRam?ram+" memory will not fit — this board uses "+m.ram+".":"")}
}
sim.addEventListener("change",run);run();
}
})();
