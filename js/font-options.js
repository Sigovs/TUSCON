/* Font options for the client to compare, 15 Dec 2026. Preview only: loaded by the *_fonts pages, never by the v5 pages. */
(function(){
 var O={
  A:{n:'A · Montserrat ExtraBold',f:'Montserrat',w:800,k:1.16,lh:1.0,ls:'-0.022em',lab:null},
  B:{n:'B · Big Shoulders, capitals',f:'Big Shoulders Display',w:800,k:1.62,lh:.92,ls:'0.002em',up:1,lab:'Mulish'},
  C:{n:'C · Rokkitt slab',f:'Rokkitt',w:800,k:1.36,lh:.92,ls:'-0.012em',ws:'-0.07em',lab:'Mulish'}};
 var link=document.createElement('link');link.rel='stylesheet';link.href='https://fonts.googleapis.com/css2?family=Montserrat:wght@500..800&family=Mulish:wght@400..800&family=Big+Shoulders+Display:wght@700..900&family=Rokkitt:wght@600..900&display=block';document.head.appendChild(link);
 var touched=[];
 function clear(){touched.forEach(function(t){for(var k in t[1]){t[0].style.removeProperty(k);if(t[1][k])t[0].style.setProperty(k,t[1][k])}});touched=[]}
 function set(e,p){var old={};for(var q in p)old[q]=e.style.getPropertyValue(q);touched.push([e,old]);for(var k in p)e.style.setProperty(k,p[k],'important')}
 window.setType=function(v){
  clear();var o=O[v];if(!o)return;var list=[];
  document.querySelectorAll('body *').forEach(function(e){if(e.closest('#typebar,svg,#aan-accessibility'))return;var s=getComputedStyle(e);var fam=s.fontFamily.replace(/["']/g,'');var px=parseFloat(s.fontSize);
   list.push([e,fam,px,parseFloat(s.lineHeight)||px*1.2,+s.fontWeight,s.whiteSpace])});
  var vw=innerWidth;
  list.forEach(function(a){var e=a[0],px=a[2];
   if(a[1].indexOf('Montserrat')===0){
    if(px>=16){var k=o.k;if(vw<600)k=1+(o.k-1)*.8;if(/ft__word/.test(e.className)||(e.parentElement&&/ft__word/.test(e.parentElement.className)))k=o.kf||({A:1.02,B:1.44,C:1.2})[v];
     if(px<20)k=1+(k-1)*(v==='B'?.8:.55);
     if(/ledger__h/.test(e.className))k=1+(k-1)*(v==='B'?.75:.3);
     if(vw>=600&&v==='B'&&innerHeight<880&&e.closest('h1')&&/cover/.test(e.closest('h1').className))k=1.3;
     if(vw<600&&v==='B'&&(e.closest('h1')||/cover__t/.test(e.parentElement.className+e.className)))k=px<20?1.2:1.28;
     if(vw<600&&/visit__h|nw/.test(e.className))k=1+(o.k-1)*(v==='B'?.55:v==='C'?.35:0);
     var n=px*k;var p={'font-family':'"'+o.f+'"','font-weight':o.w,'font-size':n+'px','line-height':Math.max(o.lh,px<20?1.3:(px<34?1.06:o.lh))+'','letter-spacing':o.ls};
     if(o.up)p['text-transform']='uppercase';if(/srp__h|about__h|about__lead/.test(e.className))p['max-width']='none';if(/sell__h/.test(e.className))p['max-width']=v==='B'?'8.4ch':'7ch';if(o.ws)p['word-spacing']=o.ws;set(e,p)}
    else set(e,o.lab?{'font-family':o.lab,'font-weight':800}:{'font-weight':700});
   } else if(a[1].indexOf('Mulish')===0){
    var price=/price/.test(e.className)&&px>=18;
    if(price){set(e,{'font-family':'"'+o.f+'"','font-weight':o.w,'font-size':px*(v==='A'?1.08:v==='B'?1.42:1.25)+'px','letter-spacing':'0','line-height':'1.1'})}
    else if(a[4]<500)set(e,{'font-weight':500,'text-wrap':'pretty'}); else if(a[4]<700)set(e,{'font-weight':700});
   }
  });
 };
 window.typeOpts=O;
 /* the bar: Current / A / B / C; the choice follows the visitor from page to page (?font=B links to one option) */
 var N=[['0','Current'],['A','Option A'],['B','Option B'],['C','Option C']];
 function store(v){try{if(v===undefined)return sessionStorage.getItem('tcmFont');sessionStorage.setItem('tcmFont',v)}catch(e){}}
 var q=(new URLSearchParams(location.search).get('font')||'').toUpperCase(),solo=/^(0|A|B|C|CURRENT)$/.test(q),cur=solo?(q==='CURRENT'?'0':q):(store()||'0');
 /* ?font=current|A|B|C: one option on its own, no bar; the option travels in the links, so several tabs never mix */
 try{if(solo)sessionStorage.setItem('tcmSolo','1');else solo=sessionStorage.getItem('tcmSolo')==='1'}catch(e){}
 if(solo){var val=cur==='0'?'current':cur;
  document.querySelectorAll('a[href*="_fonts"]').forEach(function(a){var m=a.getAttribute('href').match(/^([^?#]*)(\?[^#]*)?(#.*)?$/);if(m)a.setAttribute('href',m[1]+(m[2]?m[2]+'&':'?')+'font='+val+(m[3]||''))});
  document.querySelectorAll('form[action*="_fonts"]').forEach(function(x){var i=document.createElement('input');i.type='hidden';i.name='font';i.value=val;x.appendChild(i)})}
 var css=document.createElement('style');css.textContent='#typebar{position:fixed;z-index:99999;left:50%;bottom:16px;transform:translateX(-50%);display:flex;gap:4px;padding:6px;background:#101316;border:1px solid #4E545A;border-radius:8px;max-width:calc(100vw - 16px)}#typebar button{border:0;border-radius:5px;min-height:44px;padding:0 16px;cursor:pointer;white-space:nowrap;font:600 15px/1 Arial,sans-serif;background:transparent;color:#fff}#typebar button:hover{background:#2b3136}#typebar button[aria-pressed=true]{background:#fff;color:#101316}#typebar button:focus-visible{outline:2px solid #fff;outline-offset:2px}@media(min-width:900px){#typebar{left:auto;right:24px;transform:none}}@media(max-width:599px){#typebar button{padding:0 10px;font-size:14px}}';document.head.appendChild(css);
 var b=document.createElement('div');b.id='typebar';b.setAttribute('role','group');b.setAttribute('aria-label','Font options');
 function go(v){cur=v;store(v);setType(v);[].forEach.call(b.children,function(x){x.setAttribute('aria-pressed',x.dataset.v===v)})}
 N.forEach(function(x){var t=document.createElement('button');t.type='button';t.dataset.v=x[0];t.textContent=x[1];t.setAttribute('aria-pressed',x[0]===cur);t.onclick=function(){go(x[0])};b.appendChild(t)});
 if(!solo)document.body.appendChild(b);
 addEventListener('load',function(){setTimeout(function(){go(cur)},300)});
 var rt,lw=innerWidth;addEventListener('resize',function(){if(innerWidth===lw)return;lw=innerWidth;clearTimeout(rt);rt=setTimeout(function(){go(cur)},200)});
})();
