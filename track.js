// Events for the Google tag that each page loads in its <head> (GTM-W6XVRMR2).
(function(){
  if(typeof window.gtag!=='function')return;
  // clicks on any Book a call button, the scheduling link or the email link
  document.addEventListener('click',function(e){
    var a=e.target.closest&&e.target.closest('a');if(!a)return;
    var h=a.getAttribute('href')||'';
    if(/(^|\/)book\/$/.test(h)||/calendly\.com/.test(h))gtag('event','book_call_click',{link_text:(a.textContent||'').trim().slice(0,60),page:location.pathname});
    else if(/^mailto:/.test(h))gtag('event','email_click',{page:location.pathname});
  },true);
  // a call actually booked in the embedded calendar
  addEventListener('message',function(e){
    var host='';try{host=new URL(e.origin).hostname}catch(x){}
    if(/(^|\.)calendly\.com$/.test(host)&&e.data&&e.data.event==='calendly.event_scheduled')gtag('event','call_booked');
  });
})();
