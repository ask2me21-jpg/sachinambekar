// Sachin Ambekar Website Script
document.addEventListener('DOMContentLoaded', function () {
  if (window.lucide) lucide.createIcons();

  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  var menuBtn = document.getElementById('menuBtn');
  var nav = document.getElementById('nav');
  if (menuBtn && nav) {
    menuBtn.addEventListener('click', function () { nav.classList.toggle('open'); });
    nav.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { nav.classList.remove('open'); });
    });
  }

  var form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = document.getElementById('name').value.trim();
      var mobile = document.getElementById('mobile').value.trim();
      var email = document.getElementById('email').value.trim();
      var service = document.getElementById('service').value;
      var message = document.getElementById('message').value.trim();
      var text = 'Hello Sir, I am ' + name + '.\n' +
        'Mobile: ' + mobile + '\n' +
        (email ? 'Email: ' + email + '\n' : '') +
        'Service: ' + service + '\n' +
        'Message: ' + message;
      window.open('https://wa.me/919284157202?text=' + encodeURIComponent(text), '_blank');
    });
  }
});
