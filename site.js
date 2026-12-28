/* ================= SETTINGS: edit these 3 lines ================= */
var SITE = {
  email: "khargonkarpalak@gmail.com",     // form messages are delivered here
  whatsapp: "919669481859",
  phoneDisplay: "+91 96694 81859",            // country code + number, digits only
  location: "Online across India · Home visits in Gurugram",
  bookingUrl: "",                      // paste Topmate link here, e.g. "https://topmate.io/palak"
  web3formsKey: ""                     // paste the Web3Forms access key here (optional, see notes)
};

(function(){
 var $=function(s,r){return (r||document).querySelectorAll(s)};
 // build connect blocks
 var tpl=document.getElementById("connect-tpl").innerHTML;
 $("[data-connect]").forEach(function(el){el.innerHTML=tpl;var v=el.getAttribute("data-connect");if(v)el.querySelector("[name=interest]").value=v});
 // contact details
 var wa="https://wa.me/"+SITE.whatsapp+"?text="+encodeURIComponent("Hello Samanvaya Wellness, I'd like to know more.");
 $("[data-wa]").forEach(function(a){a.href=wa;a.target="_blank";a.rel="noopener"});
 $("[data-wa-num]").forEach(function(s){s.textContent=SITE.phoneDisplay});
 $("[data-email]").forEach(function(a){a.href="mailto:"+SITE.email;if(!a.children.length&&!a.textContent)a.textContent=SITE.email});
 $("[data-email-txt]").forEach(function(s){s.textContent=SITE.email});
 $("[data-location]").forEach(function(s){s.textContent=SITE.location});
 if(SITE.bookingUrl)$("[data-book]").forEach(function(a){a.href=SITE.bookingUrl;a.target="_blank";a.rel="noopener"});
 var yr=document.getElementById("yr");if(yr)yr.textContent=new Date().getFullYear();

 // forms -> FormSubmit
 $(".connect form").forEach(function(f){
  f.addEventListener("submit",function(e){
   e.preventDefault();var st=f.querySelector(".status");st.className="status";
   if(!f.checkValidity()){f.reportValidity();return}
   if(/example\.com/.test(SITE.email)){st.className="status err";st.textContent="The form isn't connected to an email yet. Please use WhatsApp for now.";return}
   var data={};new FormData(f).forEach(function(v,k){data[k]=v});data._subject="New enquiry: "+data.interest;data._template="table";
   var btn=f.querySelector("button");btn.disabled=true;btn.textContent="Sending...";
   (SITE.web3formsKey?(delete data._template,delete data._honey,data.access_key=SITE.web3formsKey,data.subject=data._subject,delete data._subject,data.from_name="Samanvaya Wellness website",
   fetch("https://api.web3forms.com/submit",{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify(data)}))
   :fetch("https://formsubmit.co/ajax/"+SITE.email,{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify(data)}))
   .then(function(r){return r.json()}).then(function(res){
     if(res&&(res.success===true||res.success==="true")){st.className="status ok";st.textContent="Thank you. Your message has been sent. We'll be in touch soon.";f.reset()}
     else{st.className="status err";st.textContent=(res&&res.message?res.message+" ":"")+"You can also reach us on WhatsApp."}})
   .catch(function(){st.className="status err";st.textContent=(location.protocol==="file:"?"The form only works once the site is online (not from a file on your computer). ":"Couldn't reach the form service. ")+"Please message us on WhatsApp."})
   .finally(function(){btn.disabled=false;btn.textContent="Send message"});
  });
 });

 // menu
 var menu=document.querySelector(".menu");
 document.querySelector(".burger").onclick=function(){menu.classList.toggle("open")};
 // old one-page addresses go to the new pages
 var OLD={"about": "about.html", "founder": "dr-palak-khargonkar.html", "care": "consultation.html", "workshops": "workshops.html", "organisations": "corporate-wellness.html", "contact": "contact.html", "disclaimer": "health-disclaimer.html", "privacy": "privacy.html", "insights": "blog.html", "article": "blog.html"};
 function old(){var h=location.hash.slice(1).split("/")[0];if(document.body.hasAttribute("data-home")&&OLD[h])location.replace(OLD[h])}
 window.addEventListener("hashchange",old);old();
})();
