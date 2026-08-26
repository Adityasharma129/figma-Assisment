// ============================================
// Simple, beginner-friendly JavaScript
// Har cheez easily interview me samjhayi ja sake
// ============================================

// 1) Smooth scroll for all nav links (# se shuru hone wale links)
document.querySelectorAll('a[href^="#"]').forEach(function (link) {
  link.addEventListener('click', function (e) {
    const targetId = this.getAttribute('href');
    const targetEl = document.querySelector(targetId);

    if (targetEl) {
      e.preventDefault();
      targetEl.scrollIntoView({ behavior: 'smooth' });

      // agar mobile menu open hai to link click hote hi close kar do
      const navCollapse = document.getElementById('mainNav');
      if (navCollapse && navCollapse.classList.contains('show')) {
        const bsCollapse = bootstrap.Collapse.getOrCreateInstance(navCollapse);
        bsCollapse.hide();
      }
    }
  });
});

// 2) "Back to top" button - scroll 300px ke baad dikhana
const backToTopBtn = document.getElementById('backToTop');

window.addEventListener('scroll', function () {
  if (window.scrollY > 300) {
    backToTopBtn.style.display = 'flex';
  } else {
    backToTopBtn.style.display = 'none';
  }
});

backToTopBtn.addEventListener('click', function () {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// 3) Navbar background thoda solid ho jaye jab user scroll kare
const navbar = document.querySelector('.custom-navbar');

window.addEventListener('scroll', function () {
  if (window.scrollY > 50) {
    navbar.style.backgroundColor = 'rgba(10, 10, 10, 0.97)';
  } else {
    navbar.style.backgroundColor = 'rgba(10, 10, 10, 0.85)';
  }
});