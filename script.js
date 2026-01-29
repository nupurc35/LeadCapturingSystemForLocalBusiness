document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('lead-form');
  if (!form) return;

  const submitBtn = form.querySelector('button[type="submit"]');
  let submitLocked = false;

  /* ---------- INTENT TRACKING ---------- */
  if (submitBtn) {
    submitBtn.addEventListener('click', () => {
      if (typeof gtag === 'function') {
        gtag('event', 'form_attempt', {
          event_category: 'lead',
          transport_type: 'beacon'
        });
      }
    });
  }

  /* ---------- SUBMIT TRACKING ---------- */
  form.addEventListener('submit', (e) => {
    if (submitLocked) return;
    submitLocked = true;

    e.preventDefault();

    if (typeof gtag === 'function') {
      gtag('event', 'form_submit', {
        event_category: 'lead',
        transport_type: 'beacon'
      },);
    }

     // 👇 PUT META EVENT RIGHT HERE
     
    if (typeof fbq === 'function') {
    fbq('track', 'Lead');
   }
 setTimeout(() => {
      HTMLFormElement.prototype.submit.call(form);
    }, 600);
  });
  const whatsappBtn = document.getElementById('whatsapp-btn');

if (whatsappBtn) {
  whatsappBtn.addEventListener('click', () => {
    if (typeof gtag === 'function') {
      gtag('event', 'whatsapp_click', {
        event_category: 'lead',
        lead_type: 'whatsapp',
        transport_type: 'beacon'
      });
    }
   // 👇 PUT META EVENT RIGHT HERE

   if (typeof fbq === 'function') {
  fbq('track', 'Contact', { method: 'whatsapp' });
}
  });
}

const callBtn = document.getElementById('call-btn');

if (callBtn) {
  callBtn.addEventListener('click', () => {
    if (typeof gtag === 'function') {
      gtag('event', 'call_click', {
        event_category: 'lead',
        lead_type: 'call',
        transport_type: 'beacon'
      });
    }
  // 👇 PUT META EVENT RIGHT HERE
  if (typeof fbq === 'function') {
  fbq('track', 'Contact', { method: 'phone' });
}
  });
}
});