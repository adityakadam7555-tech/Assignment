// Shared navigation and footer for all pages.
const header = document.getElementById('site-header');
const footer = document.getElementById('site-footer');
const currentPage = location.pathname.split('/').pop() || 'index.html';
const links = [
  ['Home','index.html'],['About Us','about.html'],['Courses','courses.html'],
  ['Admission','admission.html'],['Contact','contact.html']
];
if (header) {
  header.innerHTML = `
  <nav class="navbar navbar-expand-lg sticky-top">
    <div class="container">
      <a class="navbar-brand" href="index.html"><span class="brand-mark">S</span>SUNBEAM</a>
      <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mainNav" aria-controls="mainNav" aria-expanded="false" aria-label="Toggle navigation"><span class="navbar-toggler-icon"></span></button>
      <div class="collapse navbar-collapse" id="mainNav">
        <ul class="navbar-nav ms-auto align-items-lg-center">
          ${links.map(([label,url]) => `<li class="nav-item"><a class="nav-link ${currentPage===url?'active':''}" ${currentPage===url?'aria-current="page"':''} href="${url}">${label}</a></li>`).join('')}
          <li class="nav-item ms-lg-2"><a class="btn btn-primary btn-sm" href="login.html">Login</a></li>
        </ul>
      </div>
    </div>
  </nav>`;
}
if (footer) {
  footer.innerHTML = `
  <footer class="site-footer"><div class="container">
    <div class="row g-4"><div class="col-md-6"><div class="brand"><span class="brand-mark">S</span>SUNBEAM</div><p class="mt-3 mb-0">Learn with purpose. Build with confidence.</p></div>
    <div class="col-6 col-md-3"><strong class="text-white">Explore</strong><div class="mt-2 d-grid gap-1"><a href="about.html">About Us</a><a href="courses.html">Courses</a><a href="admission.html">Admission</a></div></div>
    <div class="col-6 col-md-3"><strong class="text-white">Account</strong><div class="mt-2 d-grid gap-1"><a href="login.html">Login</a><a href="register.html">Register</a><a href="contact.html">Contact</a></div></div></div>
    <div class="footer-bottom d-flex flex-wrap justify-content-between gap-2"><span>© ${new Date().getFullYear()} Sunbeam Institute website demo.</span><span>Built with HTML, CSS, Bootstrap & JavaScript.</span></div>
  </div></footer>`;
}

// Bootstrap-style client-side validation for demo forms.
document.querySelectorAll('[data-demo-form]').forEach(form => {
  form.addEventListener('submit', event => {
    event.preventDefault();
    const password = form.querySelector('#regPassword');
    const confirm = form.querySelector('#confirmPassword');
    if (password && confirm) {
      confirm.setCustomValidity(password.value === confirm.value ? '' : 'Passwords do not match.');
    }
    if (!form.checkValidity()) {
      event.stopPropagation();
      form.classList.add('was-validated');
      return;
    }
    form.classList.add('was-validated');
    const message = form.querySelector('.form-message');
    if (message) {
      message.textContent = 'Form validated successfully. This demo is not connected to a server, so no data has been submitted or saved.';
      message.className = 'form-message mt-3 text-success';
    }
  });
});
