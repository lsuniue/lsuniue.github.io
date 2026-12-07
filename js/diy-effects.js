(function () {
  if (window.__isaiahDiyMounted) return;
  window.__isaiahDiyMounted = true;

  // 1. Click-to-pop colorful hearts (skip interactive controls so UI stays clean)
  var HEART_COLORS = [
    '#e74c3c', '#e67e22', '#f39c12', '#e84393',
    '#9b59b6', '#3498db', '#1abc9c', '#ff6b81'
  ];
  var SKIP_SELECTOR = 'a,button,input,textarea,select,label,.copy-btn,.sidebar-toggle,#global-aplayer-dock,#umaru-pet-root,#umaru-back-sprite,.fancybox-container';

  document.addEventListener('click', function (e) {
    if (e.button !== 0) return;
    if (e.target && e.target.closest && e.target.closest(SKIP_SELECTOR)) return;
    var heart = document.createElement('span');
    heart.className = 'diy-click-heart';
    heart.textContent = '♥';
    heart.style.left = e.clientX + 'px';
    heart.style.top = e.clientY + 'px';
    heart.style.color = HEART_COLORS[Math.floor(Math.random() * HEART_COLORS.length)];
    document.body.appendChild(heart);
    setTimeout(function () {
      if (heart.parentNode) heart.parentNode.removeChild(heart);
    }, 950);
  }, { passive: true });

  // 2. Browser tab visibility Easter egg (Pjax-aware so real title always stays accurate)
  var realTitle = document.title;
  var restoreTimer = null;
  var AWAY_TITLE = 'w(ﾟДﾟ)w 呀！页面崩溃啦！';
  var BACK_TITLE = '♪(^∇^*) 欢迎回来！';

  document.addEventListener('pjax:complete', function () {
    clearTimeout(restoreTimer);
    if (!document.hidden && document.title !== AWAY_TITLE && document.title !== BACK_TITLE) {
      realTitle = document.title;
    }
    linkSidebarAvatar();
  });

  document.addEventListener('visibilitychange', function () {
    if (document.hidden) {
      clearTimeout(restoreTimer);
      if (document.title !== AWAY_TITLE && document.title !== BACK_TITLE) {
        realTitle = document.title;
      }
      document.title = AWAY_TITLE;
    } else {
      document.title = BACK_TITLE;
      clearTimeout(restoreTimer);
      restoreTimer = setTimeout(function () {
        document.title = realTitle;
      }, 2000);
    }
  });

  // 3. Make sidebar avatar clickable back to home page (zero theme-file modification)
  function linkSidebarAvatar() {
    var img = document.querySelector('.site-author-image');
    if (!img || (img.parentElement && img.parentElement.tagName === 'A')) return;
    var a = document.createElement('a');
    a.href = '/';
    a.className = 'site-author-avatar-link';
    a.title = '返回首页';
    img.parentNode.insertBefore(a, img);
    a.appendChild(img);
  }

  linkSidebarAvatar();
})();
