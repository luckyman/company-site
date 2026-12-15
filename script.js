const btn = document.querySelector('.menu-btn');
const nav = document.getElementById('nav');
function setMenu(open){
  nav.classList.toggle('open', open);
  btn.setAttribute('aria-expanded', open);
}
btn.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
nav.addEventListener('click', e => { if (e.target.tagName === 'A') setMenu(false); });

const contactForm = document.getElementById('form');
if (contactForm) {
  contactForm.addEventListener('submit', e => {
    e.preventDefault();
    e.target.reset();
    document.getElementById('result').textContent = '入力を確認しました。サンプルサイトのため、内容はどこにも送信されません。';
  });
}
