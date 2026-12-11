/* عيادتي — إعدادات المزامنة
   الـanon key مش سر: هو مصمم يبقى في المتصفح، والأمان كله على RLS في schema eyada.
   ممنوع أي مفتاح تاني (service role) يتحط هنا. */
window.__EYADA_SYNC={url:"https://rqsjqgtgpadihxopgnlq.supabase.co",anonKey:"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJxc2pxZ3RncGFkaWh4b3BnbmxxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTY5MDUyOTEsImV4cCI6MjExMjQ4MTI5MX0.F9lRakCXAYrfD-X8BkUValYPcE5fN_6RF8cDzrsg1SY"};
/* محرك المزامنة بيتحمّل بعد ما الشاشة ترسم، عشان الفتح ميتستناش الشبكة */
(function(){
  function start(){try{var s=document.createElement('script');s.src='eyada-sync.js';s.async=true;document.head.appendChild(s);}catch(e){}}
  function idle(){ if(window.requestIdleCallback){requestIdleCallback(start,{timeout:800});} else {setTimeout(start,120);} }
  if(document.readyState==='complete'){idle();}
  else{window.addEventListener('load',idle);}
})();
