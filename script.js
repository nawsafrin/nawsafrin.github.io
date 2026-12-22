const $ = id => document.getElementById(id);
let year="all", allNews=false, allPubs=false;
const escapeHtml = s => String(s).replace(/[&<>"']/g, c=>({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;"}[c]));
function renderNews(){
 const entries=news.filter(n=>year==="all" || (year==="earlier"?n.year<2025:n.year===Number(year)));
 const shown=year==="all"&&!allNews?entries.slice(0,8):entries;
 $("news-list").innerHTML=shown.map(n=>'<article class="news-item"><time>'+escapeHtml(n.date)+'</time><p><strong>'+escapeHtml(n.title)+'.</strong> '+escapeHtml(n.body)+(n.url?' <a class="news-link" href="'+escapeHtml(n.url)+'">'+escapeHtml(n.link)+' ↗</a>':'')+'</p></article>').join("") || "<p>No updates for this year.</p>";
 $("more-news").hidden=year!=="all"||entries.length<=8;
 $("more-news").textContent=allNews?"Show fewer updates ↑":"Show earlier updates ↓";
}
function renderPubs(){
 const q=$("pub-search").value.trim().toLowerCase(),topic=$("pub-topic").value;
 const entries=publications.filter(p=>(topic==="all"||p[4]===topic)&&p.join(" ").toLowerCase().includes(q));
 const shown=(allPubs||q||topic!=="all")?entries:entries.slice(0,7);
 $("pub-count").textContent="Showing "+shown.length+" of "+entries.length+" publications";
 $("pub-list").innerHTML=shown.map(p=>'<article class="pub-item"><div class="pub-year">'+p[0]+'</div><div><h3>'+(p[5]?'<a href="'+escapeHtml(p[5])+'">'+escapeHtml(p[1])+'</a>':escapeHtml(p[1]))+'</h3><p>'+escapeHtml(p[2])+'</p><div class="pub-meta"><span>'+escapeHtml(p[3])+'</span><span>· '+escapeHtml(p[4])+'</span>'+(p[6]?'<span class="award">'+escapeHtml(p[6])+'</span>':'')+(p[5]?'<a href="'+escapeHtml(p[5])+'">Paper ↗</a>':'')+'</div></div></article>').join("")||"<p>No results. Try a different keyword or research area.</p>";
 $("more-pubs").hidden=!!q||topic!=="all"||entries.length<=7;
 $("more-pubs").textContent=allPubs?"Show fewer publications ↑":"Show all publications ↓";
}
document.querySelectorAll("#news-filters button").forEach(b=>b.addEventListener("click",()=>{year=b.dataset.year;document.querySelectorAll("#news-filters button").forEach(x=>{x.classList.toggle("active",x===b);x.setAttribute("aria-pressed",String(x===b));});renderNews();}));
$("more-news").addEventListener("click",()=>{allNews=!allNews;renderNews()});
$("more-pubs").addEventListener("click",()=>{allPubs=!allPubs;renderPubs()});
$("pub-search").addEventListener("input",renderPubs);
$("pub-topic").addEventListener("change",renderPubs);
document.querySelectorAll("[data-topic]").forEach(a=>a.addEventListener("click",()=>{$("pub-topic").value=a.dataset.topic;$("pub-search").value="";renderPubs()}));
const menu=document.querySelector(".menu-toggle");
menu.addEventListener("click",()=>{const open=$("nav").classList.toggle("open");menu.setAttribute("aria-expanded",String(open))});
document.querySelectorAll("#nav a").forEach(a=>a.addEventListener("click",()=>{$("nav").classList.remove("open");menu.setAttribute("aria-expanded","false")}));
$("print-cv").addEventListener("click",()=>window.print());
renderNews();renderPubs();
