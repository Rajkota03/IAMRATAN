/* I AM RATAN — where an enquiry goes.
   ====================================================================
   Two pages now take a consultation request: the booking form on
   bespoke.html and the cloth bag on fabrics.html. The fields differ, the
   destinations must not. Everything about WHERE a lead lands lives here
   and nowhere else, so the key below is pasted once rather than twice.

   PASTE THE WEB3FORMS KEY BETWEEN THE QUOTES and every submission lands
   in the manager's inbox. Free for 250 enquiries a month, no account and
   no server: request a key with an email address at web3forms.com and it
   arrives by return.

   Until that key is here both forms still work. They validate exactly the
   same way and then hand the details to WhatsApp on the house number, so
   nothing is ever collected and dropped. A visitor sees no difference.
   ==================================================================== */
window.IAR = window.IAR || {};
window.IAR.enquiry = (function () {
  'use strict';

  var ACCESS_KEY = '';
  var PHONE = '918282826264';
  var DIAL = '+91 82828 26264';

  /* The anon key. It is meant to be public: row level security on the table
     is what actually guards the data, and this key can only do what that
     policy allows. The service key never belongs in a page. */
  var SUPA = 'https://hckbqcphijihqbysibos.supabase.co/rest/v1/enquiries';
  var ANON = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imhja2JxY3BoaWppaHFieXNpYm9zIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODY3MDY1ODQsImV4cCI6MjEwMjI4MjU4NH0.wg5IdL1ArScKk4dWWTtX8xyi8s4Z-1B9gKQQJBvX9V8';

  /* ---------- the desk ----------
     This form used to go to an inbox and a WhatsApp thread and nowhere
     else, so the Enquiries screen and its "unanswered" count sat at zero
     however many people asked. A bespoke enquiry is the highest value
     thing anybody does on this site: a person asking to be measured, and
     an inbox is where those get lost between a courier notification and a
     newsletter.

     Fire and forget, deliberately. The visitor's confirmation must never
     wait on this and must never fail because of it. */
  function record(v) {
    try {
      fetch(SUPA, {
        method: 'POST', keepalive: true,
        headers: {
          'Content-Type': 'application/json',
          apikey: ANON, Authorization: 'Bearer ' + ANON,
          Prefer: 'return=minimal'
        },
        body: JSON.stringify([{
          name: (v.fn + ' ' + v.ln).trim(),
          phone: v.ph, email: v.em, service: v.service,
          message: v.cloth ? 'Cloth: ' + v.cloth : null
        }])
      }).catch(function () {});
    } catch (e) {}
  }

  /* v: { fn, ln, ph, em, service, cloth }
     Resolves { ok, message }. It never rejects: a caller should only ever
     have to decide what to say, not what went wrong. */
  function send(v) {
    record(v);

    if (!ACCESS_KEY) {
      var s = 'Consultation request\n\n' + v.fn + ' ' + v.ln + '\n' + v.ph +
              '\n' + v.em + '\n\nInterested in: ' + v.service +
              (v.cloth ? '\n\nCloth: ' + v.cloth : '');
      window.open('https://wa.me/' + PHONE + '?text=' + encodeURIComponent(s),
                  '_blank', 'noopener');
      return Promise.resolve({
        ok: true,
        message: 'Thank you, ' + v.fn +
                 '. Your details are on their way to the house. We will be in touch.'
      });
    }

    return fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        access_key: ACCESS_KEY,
        subject: 'Consultation request: ' + v.fn + ' ' + v.ln,
        from_name: 'I Am Ratan website',
        'First name': v.fn, 'Last name': v.ln,
        Mobile: v.ph, Email: v.em, Service: v.service,
        Cloth: v.cloth || 'Not stated',
        Summary: v.fn + ' ' + v.ln + ' · ' + v.ph + ' · ' + v.em + ' · ' +
                 v.service + (v.cloth ? ' · ' + v.cloth : '')
      })
    }).then(function (r) { return r.json(); }).then(function (r) {
      if (r && r.success) {
        return { ok: true,
                 message: 'Thank you, ' + v.fn + '. We have your details and will be in touch.' };
      }
      /* never a dead end: if the service refuses, hand them the phone */
      return { ok: false,
               message: 'That did not send. Please call the house on ' + DIAL + ' and we will book you in.' };
    }).catch(function () {
      return { ok: false,
               message: 'That did not send. You may be offline. Please try again, or call ' + DIAL + '.' };
    });
  }

  /* What counts as a usable answer. Shared so the cloth bag cannot drift
     into being stricter or looser than the booking form: the same person
     typing the same number must get the same result on either. */
  function fields() {
    return [
      { key: 'fn', label: 'first name',
        test: function (v) { return v.length >= 2; },
        why: 'Please give your first name.' },
      { key: 'ln', label: 'last name',
        test: function (v) { return v.length >= 1; },
        why: 'Please give your last name.' },
      /* Ten digits after the country code and any spaces, brackets or dashes
         are stripped. Deliberately loose: a real number typed in an unexpected
         shape is far more common than a fake one, and the house would rather
         ring a messy number than lose a client to a rejected form. */
      { key: 'ph', label: 'mobile number',
        test: function (v) { return v.replace(/[^0-9]/g, '').length >= 10; },
        why: 'That does not look like a full mobile number. Ten digits or more.' },
      { key: 'em', label: 'email',
        test: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v); },
        why: 'That email address is missing something. Check for a typo.' }
    ];
  }

  return { send: send, fields: fields, phone: PHONE, dial: DIAL };
})();
