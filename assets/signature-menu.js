/* Accessible compact navigation; no-JS fallback keeps every original link visible. */
document.addEventListener("DOMContentLoaded",()=>{
 const header=document.querySelector("header");if(!header)return;
 let links=header.querySelector(".nav-links");
 if(!links){const nav=header.querySelector("nav");if(nav){links=nav.querySelector(":scope > div");if(!links&&nav.parentElement.querySelector(":scope > a img"))links=nav;}}
 if(!links||!links.querySelector("a"))return;
 const shell=links.parentElement; shell.classList.add("signature-nav-shell"); links.classList.add("signature-nav-links");links.id=links.id||"signature-menu";
 const toggle=document.createElement("button");toggle.type="button";toggle.className="signature-nav-toggle";toggle.setAttribute("aria-controls",links.id);toggle.setAttribute("aria-expanded","false");toggle.innerHTML='<span>Meniu</span><span class="signature-toggle-icon" aria-hidden="true"><span></span><span></span><span></span></span>';
 const setOpen=value=>{shell.dataset.navOpen=String(value);toggle.setAttribute("aria-expanded",String(value));};
 shell.insertBefore(toggle,links);setOpen(false);toggle.addEventListener("click",()=>setOpen(toggle.getAttribute("aria-expanded")!=="true"));links.addEventListener("click",e=>{if(e.target.closest("a"))setOpen(false);});header.addEventListener("keydown",e=>{if(e.key==="Escape"&&toggle.getAttribute("aria-expanded")==="true"){setOpen(false);toggle.focus();}});
});