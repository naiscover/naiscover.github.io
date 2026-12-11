// Types out the page's .typing heading one character at a time.
// Screen readers get the full text through aria-label, and people who
// prefer reduced motion see the heading straight away.
document.addEventListener('DOMContentLoaded', () => {
  const heading = document.querySelector('.typing');
  if (!heading) return;

  const text = heading.textContent.trim();
  heading.setAttribute('aria-label', text);

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  heading.textContent = '';
  let i = 0;

  const typeNext = () => {
    if (i >= text.length) return;
    heading.textContent += text.charAt(i);
    i += 1;
    setTimeout(typeNext, 100);
  };

  typeNext();
});
