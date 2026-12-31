const toggle = document.querySelector('.nav-toggle')
const nav = document.querySelector('#site-nav')
const links = [...document.querySelectorAll('.site-nav a')]
const sections = links
  .map((link) => document.querySelector(link.getAttribute('href')))
  .filter(Boolean)

toggle?.addEventListener('click', () => {
  const open = toggle.getAttribute('aria-expanded') === 'true'
  toggle.setAttribute('aria-expanded', String(!open))
  nav?.classList.toggle('is-open', !open)
})

links.forEach((link) => {
  link.addEventListener('click', () => {
    toggle?.setAttribute('aria-expanded', 'false')
    nav?.classList.remove('is-open')
  })
})

const setCurrent = () => {
  const fromTop = window.scrollY + 120
  let current = sections[0]
  for (const section of sections) {
    if (section.offsetTop <= fromTop) current = section
  }
  links.forEach((link) => {
    const match = current && link.getAttribute('href') === `#${current.id}`
    if (match) link.setAttribute('aria-current', 'true')
    else link.removeAttribute('aria-current')
  })
}

window.addEventListener('scroll', setCurrent, { passive: true })
setCurrent()
