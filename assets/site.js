document.getElementById('year').textContent = new Date().getFullYear()

const header = document.querySelector('.nav')
const menu = header.querySelector('.menu')
const menuOpen = () => menu.getAttribute('aria-expanded') === 'true'
const closeMenu = () => menu.setAttribute('aria-expanded', 'false')

menu.hidden = false
menu.addEventListener('click', () => menu.setAttribute('aria-expanded', String(!menuOpen())))
matchMedia('(max-width: 860px)').addEventListener('change', closeMenu)
document.addEventListener('click', event => {
  if (menuOpen() && !menu.contains(event.target)) closeMenu()
})
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menuOpen()) {
    closeMenu()
    menu.focus()
  }
})
header.addEventListener('focusout', event => {
  if (event.relatedTarget && !header.contains(event.relatedTarget)) closeMenu()
})
