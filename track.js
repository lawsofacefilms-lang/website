// Visitor tracking (Google Analytics 4). Paste the Measurement ID between the quotes to turn it on.
(function(){
  var GA_ID='';
  if(!GA_ID||!/(^|\.)lawsofacefilms\.com$/.test(location.hostname))return;
  var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+GA_ID;document.head.appendChild(s);
  window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}window.gtag=gtag;
  gtag('js',new Date());gtag('config',GA_ID);
  // clicks on any Book a call button, the scheduling link or the email link
  document.addEventListener('click',function(e){
    var a=e.target.closest&&e.target.closest('a');if(!a)return;
    var h=a.getAttribute('href')||'';
    if(/(^|\/)book\/$/.test(h)||/calendly\.com/.test(h))gtag('event','book_call_click',{link_text:(a.textContent||'').trim().slice(0,60),page:location.pathname});
    else if(/^mailto:/.test(h))gtag('event','email_click',{page:location.pathname});
  },true);
  // a call actually booked in the embedded calendar
  addEventListener('message',function(e){
    if(/calendly\.com$/.test(new URL(e.origin||'https://x').hostname)&&e.data&&e.data.event==='calendly.event_scheduled')gtag('event','call_booked');
  });
})();
