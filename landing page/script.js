// Smooth scroll for nav links
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', (e) => {
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// Simple CTA feedback
const orderBtn = document.querySelector('.nav-cta');
const shopBtn = document.querySelector('.btn-primary');

function flashOrdered(btn) {
  const original = btn.textContent;
  btn.textContent = 'Added ✓';
  btn.disabled = true;
  setTimeout(() => {
    btn.textContent = original;
    btn.disabled = false;
  }, 1500);
}

if (orderBtn) orderBtn.addEventListener('click', () => flashOrdered(orderBtn));
if (shopBtn) shopBtn.addEventListener('click', () => flashOrdered(shopBtn));

// Story button scrolls to about section
const storyBtn = document.querySelector('.btn-ghost');
if (storyBtn) {
  storyBtn.addEventListener('click', () => {
    document.getElementById('about').scrollIntoView({ behavior: 'smooth' });
  });
}
