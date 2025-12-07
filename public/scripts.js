document.addEventListener('DOMContentLoaded', ()=>{
  if(window.AOS) AOS.init({duration:800,once:true});

  // Page transition overlay (red)
  const overlay = document.getElementById('page-transition');
  document.querySelectorAll('a').forEach(a=>{
    if(a.target==='_'||a.href.indexOf(window.location.origin)===-1) return; // external skip
    a.addEventListener('click', (e)=>{
      const href = a.getAttribute('href');
      if(!href || href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('javascript:')) return;
      e.preventDefault();
      overlay.classList.add('show');
      setTimeout(()=> window.location.href = href, 400);
    });
  });

  // index footer year
  const y = document.getElementById('year'); if(y) y.textContent = new Date().getFullYear();

  // Login form
  const loginForm = document.getElementById('login-form');
  if(loginForm){
    loginForm.addEventListener('submit', async (ev)=>{
      ev.preventDefault();
      const u = document.getElementById('username').value.trim();
      const p = document.getElementById('password').value;
      const err = document.getElementById('error');
      err.textContent = '';
      try{
        const res = await fetch('/api/login',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({username:u,password:p})});
        const data = await res.json();
        if(!res.ok){ err.textContent = data.error || 'خطأ'; return; }
        window.location.href = '/dashboard.html';
      }catch(e){ err.textContent = 'خطأ في الاتصال'; }
    });
  }

  // Dashboard: fetch user and users (admin)
  async function loadDashboard(){
    try{
      const r = await fetch('/api/dashboard-user');
      if(!r.ok) return window.location.href = '/login.html';
      const { user } = await r.json();
      const welcome = document.getElementById('welcome'); if(welcome) welcome.textContent = `مرحبا، ${user.username}`;
      if(user.role === 'admin'){
        const adminPanel = document.getElementById('admin-panel'); if(adminPanel) adminPanel.hidden = false;
        const res = await fetch('/api/users');
        if(res.ok){
          const dt = await res.json();
          const tbody = document.querySelector('#users-table tbody');
          tbody.innerHTML = '';
          dt.users.forEach(u=>{
            const tr = document.createElement('tr');
            tr.innerHTML = `<td>${u.id}</td><td>${u.username}</td><td>${u.role}</td><td>${new Date(u.created_at).toLocaleString()}</td>`;
            tbody.appendChild(tr);
          });
        }
      }
    }catch(e){ console.error(e); }
  }
  if(window.location.pathname.endsWith('/dashboard.html')) loadDashboard();

  // Logout
  const logoutBtn = document.getElementById('logout');
  if(logoutBtn) logoutBtn.addEventListener('click', async ()=>{
    await fetch('/api/logout');
    window.location.href = '/';
  });
});
