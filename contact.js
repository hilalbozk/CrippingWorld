/* Contact messages are composed in the visitor's email app; this page does not submit them. */
(() => {
  const form = document.getElementById('contactForm');
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const reply = document.getElementById('contactReply').value.trim();
    const message = document.getElementById('contactMessage').value.trim();
    if (!message) return;
    const subject = siteLanguage.text('contactSubject', 'Message from Cripping Space');
    const body = `${message}\n\n${siteLanguage.text('contactReplyInMail', 'Reply email')}: ${reply}`;
    window.location.href = `mailto:me@hilalbozk.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
})();
