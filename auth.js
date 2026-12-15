// ログイン機能（サンプル）。
// サーバーがない学習用サイトのため、アカウントとログイン状態はこのブラウザの中（localStorage）にだけ保存します。
const USERS_KEY = 'skyline_users';
const SESSION_KEY = 'skyline_session';

const Auth = {
  users() {
    try { return JSON.parse(localStorage.getItem(USERS_KEY)) || {}; } catch { return {}; }
  },
  async hash(password, salt) {
    const data = new TextEncoder().encode(salt + password);
    const buf = await crypto.subtle.digest('SHA-256', data);
    return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('');
  },
  async register(name, email, password) {
    const users = this.users();
    const key = email.trim().toLowerCase();
    if (users[key]) return { ok: false, message: 'このメールアドレスは、すでに登録されています。' };
    const salt = crypto.randomUUID();
    users[key] = { name: name.trim(), email: key, salt, hash: await this.hash(password, salt) };
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
    localStorage.setItem(SESSION_KEY, key);
    return { ok: true };
  },
  async login(email, password) {
    const key = email.trim().toLowerCase();
    const user = this.users()[key];
    if (!user || user.hash !== await this.hash(password, user.salt)) {
      return { ok: false, message: 'メールアドレスまたはパスワードが違います。' };
    }
    localStorage.setItem(SESSION_KEY, key);
    return { ok: true };
  },
  logout() { localStorage.removeItem(SESSION_KEY); },
  current() {
    const key = localStorage.getItem(SESSION_KEY);
    return key ? this.users()[key] || null : null;
  }
};

// メニューの「ログイン」を、ログイン中は「ログアウト」に切り替える
document.querySelectorAll('.auth-link').forEach(link => {
  const user = Auth.current();
  if (!user) return;
  link.textContent = 'ログアウト（' + user.name + '）';
  link.setAttribute('href', '#');
  link.addEventListener('click', e => {
    e.preventDefault();
    Auth.logout();
    location.href = 'index.html';
  });
});
