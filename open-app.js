/* Página que ve quien abre una invitación o un plan compartido sin tener Planit instalado. */
(function () {
  // Rellenar cuando la app esté publicada. Vacío = se ofrece la lista de espera.
  var STORES = { ios: '', android: '' };

  var kind = document.body.dataset.kind; // 'invite' | 'share'
  var params = new URLSearchParams(location.search);
  var code = (params.get('code') || '').toUpperCase();
  // Mismo formato que utils/invitationCodePolicy.ts en la app.
  var valid = /^[ABCDEFGHJKLMNPQRSTUVWXYZ23456789]{8,12}$/.test(code);
  var byId = function (id) { return document.getElementById(id); };

  if (!valid) {
    byId('ok').hidden = true;
    byId('bad').hidden = false;
    return;
  }

  var role = params.get('role') === 'co_org' ? '?role=co_org' : '';
  byId('open').href = 'planit://' + kind + '/' + code + role;

  if (kind === 'invite') {
    byId('code').textContent = code;
    byId('copy').addEventListener('click', function () {
      navigator.clipboard.writeText(code).then(
        function () { byId('copy').textContent = 'Copiado'; },
        function () { byId('copy').textContent = 'Cópialo a mano'; }
      );
    });
  }

  var published = false;
  ['ios', 'android'].forEach(function (os) {
    if (!STORES[os]) return;
    byId(os).href = STORES[os];
    byId(os).hidden = false;
    published = true;
  });
  byId('stores').hidden = !published;
  byId('soon').hidden = published;
})();
