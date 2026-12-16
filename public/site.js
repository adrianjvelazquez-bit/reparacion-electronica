  const EN={
    'nav.services':'Services','nav.coverage':'Coverage','nav.diag':'Diagnostics','nav.ind':'Industries','nav.contact':'Contact','nav.quote':'Get a quote',
    'hero.eyebrow':'Huamantla, Tlaxcala, Mexico · Industrial electronics',
    'hero.title':'Industrial equipment down? <em>Repair it, don\u2019t replace it.</em>',
    'hero.lead':'Industrial power solutions. Specialized component-level repair to reduce downtime and costs at your plant.',
    'hero.call':'Call now: +52 442 492 68 03','hero.wa':'Contact us on WhatsApp',
    'b.warranty':'6-month warranty','b.component':'Component level','b.ship':'Shipping from all of Mexico and abroad',
    'diag.eyebrow':'Diagnostic times','diag.title':'Choose the diagnosis your operation needs','diag.lead':'Get a clear technical report before any repair.',
    'diag.tagFree':'Free · Standard','diag.tagPaid':'Paid*',
    'diag.c1t':'Free diagnosis','diag.c1p':'Free standard option to evaluate your equipment at our lab.','diag.c1n':'2 to 20','diag.days':'business days for report',
    'diag.c2t':'Urgent diagnosis','diag.c2p':'Test-bench priority for production-critical equipment.','diag.c2n':'1 to 3',
    'diag.c3t':'On-site diagnosis','diag.c3p':'Our technician visits your facility to evaluate the equipment on site.','diag.c3n':'Immediate','diag.c3s':'service at your plant',
    'diag.note':'*Urgent and on-site diagnostics have a fee and are subject to availability. <a href="#contacto">Request your quote.</a>',
    'p1t':'Local lab in Huamantla','p1p':'Fast service, minutes from your plant.','p2t':'Component-level repair','p2p':'Equipment and boards of any brand.','p3p':'Every repair, fully backed.',
    'svc.title':'Equipment and systems we repair',
    'svc.lead':'Control and power electronics of any brand \u2014including PLCs and discontinued equipment without manufacturer support\u2014 diagnosed and repaired at component level.',
    'svc.1':'Variable frequency drives','svc.2':'Servo drives','svc.3':'UPS and battery chargers','svc.4':'HMI screens','svc.5':'Teach pendants','svc.6':'Power supplies','svc.7':'Power assemblies','svc.8':'Converters and electronic boards',
    'cov.eyebrow':'National & international coverage','cov.title':'Serving All of Mexico and Abroad',
    'cov.lead':'We receive industrial electronic boards and equipment from every state in Mexico and from abroad by courier. Your equipment arrives at our lab in Huamantla, Tlaxcala, and is shipped back repaired and under warranty.',
    'cov.from':'We receive equipment from:','cov.abroad':'And abroad',
    'cov.s1n':'Step 01','cov.s1t':'Contact & remote pre-diagnosis','cov.s1p':'Send us the brand, model, photos and a description of the fault via WhatsApp or email. We\u2019ll give you technical guidance and a preliminary quote.',
    'cov.s2n':'Step 02','cov.s2t':'Secure courier shipping','cov.s2p':'Pack your equipment with anti-static protection and ship it to our lab in Huamantla, Tlaxcala, Mexico, with your preferred courier.',
    'cov.s3n':'Step 03','cov.s3t':'Repair, testing & return','cov.s3p':'We repair at component level, run bench tests and ship your equipment back with a 6-month warranty.',
    'cov.ctaT':'Is your equipment outside Tlaxcala or outside Mexico?','cov.ctaP':'Start your free, no-obligation remote pre-diagnosis today.','cov.mail':'Email',
    'ind.title':'Proven experience across multiple sectors','ind.lead':'We have served industries as diverse as:',
    'ind.1':'Recycling','ind.2':'Textile','ind.3':'Metallurgy','ind.4':'Food & beverage','ind.5':'Petrochemical','ind.6':'Cement','ind.7':'Automotive','ind.8':'Aerospace',
    'ct.title':'Is your equipment down? Call us today.','ct.lead':'Tell us the brand, model and fault of your equipment. We\u2019ll advise you and send a no-obligation quote.',
    'ct.email':'Email','ct.shop':'Lab','ct.country':' Mexico.','ct.maps':'View on Google Maps','ct.main':'Main line (+52)','ct.alt':'Alternate line (+52)','ct.call':'Call',
    'ct.wT':'6-month warranty on every repair','ct.wP':'Free diagnosis · Any brand · Shipping from all of Mexico and abroad',
    'ft.rights':'All rights reserved.',
    'a.home':'Reparación Electrónica .Tech — home','a.logo':'Reparación Electrónica .Tech — Industrial Power Solutions','a.nav':'Main','a.pillars':'Value proposition','a.carriers':'Couriers',
    'a.quoteHref':'https://wa.me/524424926803?text=Hello%2C%20I%27d%20like%20a%20repair%20quote',
    'a.shipHref':'https://wa.me/524424926803?text=Hello%2C%20I%27d%20like%20to%20ship%20equipment%20for%20repair',
    'a.mailHref':'mailto:contacto@reparacionelectronica.tech?subject=Remote%20pre-diagnosis',
    'a.call1':'Call +52 442 492 68 03','a.wa1':'WhatsApp +52 442 492 68 03','a.call2':'Call +52 961 812 04 50','a.wa2':'WhatsApp +52 961 812 04 50','a.top':'Back to top',
    'menu.open':'Open menu','menu.close':'Close menu',
    'meta.title':'Component-Level Industrial Electronics Repair in Mexico & Abroad | PLC, VFDs, Servo Drives | Reparación Electrónica .Tech',
    'meta.desc':'Specialists in component-level industrial electronics repair in Mexico and abroad: PLCs, variable frequency drives, servo drives, power supplies, electronic boards and discontinued equipment without manufacturer support. 6-month warranty.'
  };
  const ES={'menu.open':'Abrir menú','menu.close':'Cerrar menú'};
  const metaDesc=document.querySelector('meta[name="description"]');
  ES['meta.title']=document.title; ES['meta.desc']=metaDesc.content;
  const textNodes=document.querySelectorAll('[data-i18n]');
  textNodes.forEach(n=>{ if(!(n.dataset.i18n in ES)) ES[n.dataset.i18n]=n.innerHTML; });
  const attrNodes=[...document.querySelectorAll('[data-i18n-attr]')].map(n=>({n,pairs:n.dataset.i18nAttr.split('|').map(p=>p.split(':'))}));
  attrNodes.forEach(({n,pairs})=>pairs.forEach(([attr,key])=>{ if(!(key in ES)) ES[key]=n.getAttribute(attr); }));

  const btn=document.getElementById('menuBtn'),links=document.getElementById('navLinks');
  let lang='es';
  const t=k=>(lang==='en'?EN:ES)[k] ?? ES[k];
  function setLang(next){
    lang=next==='en'?'en':'es';
    const dict=lang==='en'?EN:ES;
    document.documentElement.lang=lang;
    textNodes.forEach(n=>{const v=dict[n.dataset.i18n]; if(v!==undefined) n.innerHTML=v;});
    attrNodes.forEach(({n,pairs})=>pairs.forEach(([attr,key])=>{const v=dict[key]; if(v!==undefined) n.setAttribute(attr,v);}));
    document.title=t('meta.title'); metaDesc.content=t('meta.desc');
    btn.setAttribute('aria-label',t(links.classList.contains('open')?'menu.close':'menu.open'));
    document.querySelectorAll('.lang button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.lang===lang)));
    try{localStorage.setItem('re-lang',lang);}catch(e){}
  }
  document.querySelectorAll('.lang button').forEach(b=>b.addEventListener('click',()=>setLang(b.dataset.lang)));
  const urlLang=new URLSearchParams(location.search).get('lang');
  let saved=null; try{saved=localStorage.getItem('re-lang');}catch(e){}
  if((urlLang||saved)==='en') setLang('en');

  btn.addEventListener('click',()=>{const o=links.classList.toggle('open');btn.setAttribute('aria-expanded',o);btn.setAttribute('aria-label',t(o?'menu.close':'menu.open'));});
  links.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{links.classList.remove('open');btn.setAttribute('aria-expanded','false');btn.setAttribute('aria-label',t('menu.open'));}));
  document.getElementById('year').textContent=new Date().getFullYear();
