// Please see documentation at https://docs.microsoft.com/aspnet/core/client-side/bundling-and-minification
// for details on configuring this project to bundle and minify static web assets.

// Write your JavaScript code.

    let passwordVisible = false;

    function togglePassword() {
    const passwordInput = document.getElementById("password");
    const eyeIcon = document.getElementById("togglePassword");

    passwordVisible = !passwordVisible;

    passwordInput.type = passwordVisible ? "text" : "password";

    // 切换图标图片路径
    eyeIcon.src = passwordVisible
    ? "/images/eye_open.png"
    : "/images/eye_close.png";
  }


  // 导入HTML的脚本
  function includeHTML() {
      const elements = document.querySelectorAll('[include-html]');
      elements.forEach(el => {
          const file = el.getAttribute('include-html');
          fetch(file)
              .then(response => response.text())
              .then(text => {
                  el.innerHTML = text;
                  // 解析嵌套的include
                  const scripts = el.querySelectorAll('script');
                  scripts.forEach(script => {
                      eval(script.innerHTML);
                  });
              });
      });
  }
  includeHTML();
