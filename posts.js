/* ============ BLOG LIST ============
   To add an article:
   1. Copy _article-template.html, rename it (example: better-sleep.html), write the article inside it.
   2. Copy one { ... }, block below, paste it at the top of the list, and change the details.
   3. Upload both files to GitHub, and add the new address to sitemap.xml.
   The Blog page and the homepage update by themselves. Newest date shows first.
   category: "Wellness Articles", "Healthy Living Guides", "Wellness Tips" or "Health Awareness"
*/
var POSTS = [
  {
    "file": "what-is-naturopathy.html",
    "category": "Wellness Articles",
    "title": "What Is Naturopathy, and What Does a BNYS Doctor Do?",
    "date": "2026-12-28",
    "cover": "https://images.unsplash.com/photo-1577117633143-a2437fb9bdda?auto=format&fit=crop&w=800&q=70",
    "summary": "More than home remedies: the therapies, the five and a half year degree, and when naturopathy is not the right first step."
  },
  {
    "file": "pcos-is-now-pmos.html",
    "category": "Health Awareness",
    "title": "PCOS Is Now Called PMOS: What Changed and What Helps",
    "date": "2026-12-28",
    "cover": "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=70",
    "summary": "Why the name changed in 2026, what it says about the condition, and the lifestyle steps that guidelines support."
  },
  {
    "file": "yoga-for-lower-back-pain.html",
    "category": "Healthy Living Guides",
    "title": "Yoga for Lower Back Pain: What the Research Really Says",
    "date": "2026-12-28",
    "cover": "https://images.unsplash.com/photo-1588286840104-8957b019727f?auto=format&fit=crop&w=800&q=70",
    "summary": "An honest look at 21 trials, who yoga may suit, and the warning signs that need a doctor first."
  }
];

(function(){
 function esc(s){return String(s||"").replace(/[&<>"']/g,function(c){return "&#"+c.charCodeAt(0)+";"})}
 function day(d){return new Date(d+"T00:00:00").toLocaleDateString("en-IN",{day:"numeric",month:"long",year:"numeric"})}
 var all=POSTS.slice().sort(function(a,b){return a.date<b.date?1:a.date>b.date?-1:0});
 function card(p){return '<a class="pc" href="'+esc(p.file)+'"><div class="ph-wrap"><div class="ph" style="background-image:url(\''+esc(p.cover)+'\')"></div></div><div class="b"><span class="tag">'+esc(p.category)+'</span><p class="meta">'+day(p.date)+'</p><h3>'+esc(p.title)+'</h3><p>'+esc(p.summary)+'</p><span class="go">Read article \u2192</span></div></a>'}
 document.querySelectorAll("[data-posts]").forEach(function(el){
  var n=parseInt(el.getAttribute("data-posts"),10);el.innerHTML=(n?all.slice(0,n):all).map(card).join("")});
 var chips=document.querySelector("[data-chips]");
 if(chips){var cats=["All"];all.forEach(function(p){if(cats.indexOf(p.category)<0)cats.push(p.category)});
  chips.innerHTML=cats.map(function(c,i){return '<button type="button" aria-pressed="'+(i===0)+'">'+esc(c)+'</button>'}).join("");
  chips.onclick=function(e){var b=e.target.closest("button");if(!b)return;
   chips.querySelectorAll("button").forEach(function(x){x.setAttribute("aria-pressed",x===b)});
   document.querySelector("[data-posts]").innerHTML=all.filter(function(p){return b.textContent==="All"||p.category===b.textContent}).map(card).join("")}}
})();
