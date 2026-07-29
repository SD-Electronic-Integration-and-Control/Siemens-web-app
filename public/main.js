$(function () {
  var loginForm = document.getElementById('login-form');
  if (!loginForm) return;

  var isDatabasePage = window.location.pathname.endsWith('database.html');

  loginForm.addEventListener('submit', function (event) {
    event.preventDefault();
    if (!isDatabasePage) {
      window.location.href = 'database.html';
    }
  });
});