const loginForm = document.getElementById('login-form');
const registerForm = document.getElementById('register-form');
const tabLogin = document.getElementById('tab-login');
const tabRegister = document.getElementById('tab-register');

function showTab(isLogin) {
  loginForm.hidden = !isLogin;
  registerForm.hidden = isLogin;
  tabLogin.setAttribute('aria-selected', isLogin);
  tabRegister.setAttribute('aria-selected', !isLogin);
}
tabLogin.addEventListener('click', () => showTab(true));
tabRegister.addEventListener('click', () => showTab(false));

const user = Auth.current();
if (user) {
  document.getElementById('auth-forms').hidden = true;
  document.getElementById('logged-in').hidden = false;
  document.getElementById('user-name').textContent = user.name;
}

loginForm.addEventListener('submit', async e => {
  e.preventDefault();
  const f = new FormData(loginForm);
  const r = await Auth.login(f.get('email'), f.get('password'));
  if (r.ok) { location.href = 'index.html'; return; }
  document.getElementById('login-result').textContent = r.message;
});

registerForm.addEventListener('submit', async e => {
  e.preventDefault();
  const f = new FormData(registerForm);
  const r = await Auth.register(f.get('name'), f.get('email'), f.get('password'));
  if (r.ok) { location.href = 'index.html'; return; }
  document.getElementById('register-result').textContent = r.message;
});
