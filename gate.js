(function () {
  var PASS_HASH = 'ed8603c9041a3cb16a809fecb210135feeaa11005b40cc84a108fad77d7cb26e';
  function sha256(s) {
    return crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)).then(function (buf) {
      return Array.from(new Uint8Array(buf)).map(function (b) { return b.toString(16).padStart(2, '0'); }).join('');
    });
  }
  var unlocked = false;
  try { unlocked = localStorage.getItem('pcapp_gate') === 'ok'; } catch (e) {}
  if (unlocked) return;

  document.documentElement.style.background = '#eef2f9';
  var gate = document.createElement('div');
  gate.id = 'gate';
  gate.innerHTML =
    '<div class="g-title">PCAPP 项目文档</div>' +
    '<div class="g-sub">内部文档 · 请输入访问密码</div>' +
    '<input id="g-pwd" type="password" placeholder="访问密码" autocomplete="off" />' +
    '<button id="g-btn">进 入</button>' +
    '<div class="g-err" id="g-err"></div>';
  document.body.classList.add('gated');
  document.body.appendChild(gate);

  function tryPass() {
    var v = document.getElementById('g-pwd').value;
    if (!v) return;
    sha256(v).then(function (h) {
      if (h === PASS_HASH) {
        try { localStorage.setItem('pcapp_gate', 'ok'); } catch (e) {}
        gate.remove();
        document.body.classList.remove('gated');
      } else {
        document.getElementById('g-err').textContent = '密码错误，请重试';
      }
    });
  }
  document.getElementById('g-btn').addEventListener('click', tryPass);
  document.getElementById('g-pwd').addEventListener('keydown', function (e) {
    if (e.key === 'Enter') tryPass();
  });
  document.getElementById('g-pwd').focus();
})();
