/* ACP Lending - /double-close-funding page. Added 8 Dec 2026.
   Shows the thank-you (or error) message after the form posts to /double-close/submit. */
(function () {
  var qs = new URLSearchParams(location.search);
  var form = document.getElementById('dc-form');
  var msg = document.getElementById('dc-msg');
  if (!form || !msg) return;
  if (qs.get('sent')) {
    msg.textContent = 'Thanks, your deal is in. Steve Waller will review the numbers and send you the short list of documents we need. Need to talk sooner? Call or text 936-522-8951.';
    msg.hidden = false;
    form.hidden = true;
    document.getElementById('dc-box').scrollIntoView();
  } else if (qs.get('error')) {
    msg.textContent = qs.get('error') === 'missing'
      ? 'Please fill in every field marked * with a valid email.'
      : qs.get('error') === 'max'
      ? 'We fund A-B purchases up to $1,000,000. Call or text 936-522-8951 to talk about a larger deal.'
      : 'Something went wrong sending your deal. Please try again, or call or text 936-522-8951.';
    msg.className = 'ask-msg ask-err';
    msg.hidden = false;
  }
})();
