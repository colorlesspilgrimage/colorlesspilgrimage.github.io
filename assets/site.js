// Fade headlines and cards up as they enter the view. Without JS, or with reduced motion, everything shows at once.
(() => {
  document.getElementById('year').textContent = new Date().getFullYear()
  const items = document.querySelectorAll('.rise')
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) {
    items.forEach((el) => el.classList.add('in'))
    return
  }
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) }
    }
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.1 })
  items.forEach((el) => io.observe(el))
})()
