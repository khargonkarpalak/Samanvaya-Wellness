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
    "file": "sujok-therapy.html",
    "category": "Wellness Articles",
    "title": "Sujok Therapy: What It Is, How It Works and Whether It Helps",
    "date": "2026-12-28",
    "cover": "https://images.unsplash.com/photo-1611073615830-9f76902c10fe?auto=format&fit=crop&w=800&q=70",
    "summary": "Seeds, rings, colours and hand points explained, with an honest look at what the trials found."
  },
  {
    "file": "pcod-diet-chart-indian-food.html",
    "category": "Healthy Living Guides",
    "title": "PCOD Diet Chart: How to Build One from Everyday Indian Food",
    "date": "2026-12-28",
    "cover": "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=70",
    "summary": "No imported superfoods and no banned roti. A simple way to plan breakfast, lunch, snacks and dinner."
  },
  {
    "file": "yoga-for-cervical-spondylosis-neck-pain.html",
    "category": "Healthy Living Guides",
    "title": "Yoga for Cervical Spondylosis and Neck Pain: A Safe Way to Start",
    "date": "2026-12-28",
    "cover": "https://images.unsplash.com/photo-1701826510629-051bb954fb8f?auto=format&fit=crop&w=800&q=70",
    "summary": "Gentle movements to begin with, poses to skip, and the signs that need a doctor today."
  },
  {
    "file": "bhramari-pranayama-benefits.html",
    "category": "Wellness Tips",
    "title": "Bhramari Pranayama: Benefits, Steps and Who Should Avoid It",
    "date": "2026-12-28",
    "cover": "https://images.unsplash.com/photo-1775133262728-df7a4db3f248?auto=format&fit=crop&w=800&q=70",
    "summary": "How to do humming bee breath properly, what small studies have found, and simple precautions."
  },
  {
    "file": "mud-therapy-benefits.html",
    "category": "Wellness Articles",
    "title": "Mud Therapy: Benefits, Types and What to Expect",
    "date": "2026-12-28",
    "cover": "https://images.unsplash.com/photo-1664549761426-6a1cb1032854?auto=format&fit=crop&w=800&q=70",
    "summary": "Mud packs and mud baths explained, where the evidence is good, and where the claims go too far."
  },
  {
    "file": "hip-bath-benefits.html",
    "category": "Wellness Articles",
    "title": "Hip Bath in Naturopathy: Benefits, Types and Precautions",
    "date": "2026-12-28",
    "cover": "https://images.unsplash.com/photo-1604478578618-57d582bfb230?auto=format&fit=crop&w=800&q=70",
    "summary": "Cold, warm or alternate? What a hip bath is used for, what the evidence shows and who should not try it."
  },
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
