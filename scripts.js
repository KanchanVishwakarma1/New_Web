
document.getElementById('year').textContent = new Date().getFullYear();


const toggle = document.getElementById('menu-toggle');
toggle && toggle.addEventListener('click', () => {
  document.getElementById('navLinks').classList.toggle('show');
});


document.getElementById('contactForm')?.addEventListener('submit', (e) => {
  e.preventDefault();

  const btn = e.target.querySelector('button[type="submit"]');
  const original = btn.textContent;
  btn.textContent = 'Sending...';
  setTimeout(() => {
    btn.textContent = 'Sent ✓';
    e.target.reset();
    setTimeout(() => btn.textContent = original, 2000);
  }, 900);
});


const title = document.querySelector('.animated-title');
if(title){
  title.innerHTML = title.textContent.replace(/\s+/g, ' ').split(' ').map(w=>`<span class="word">${w}</span>`).join(' ');
  const words = document.querySelectorAll('.animated-title .word');
  words.forEach((w,i)=> w.style.transitionDelay = (i*60)+'ms');
  setTimeout(()=> document.querySelectorAll('.animated-title .word').forEach(s=> s.classList.add('reveal')), 500);
}
