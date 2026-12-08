(function () {
  if (window.__umaruPetMounted) return;
  window.__umaruPetMounted = true;

  var STORAGE_BASE = 'isaiah_pet_base_v3';  // 'chibi' (default) | 'elegant'
  var STORAGE_DOCK = 'isaiah_pet_dock';     // '0' | '1'
  var STORAGE_ENGINE = 'isaiah_pet_engine'; // 'sprite' | 'live2d'
  var IDLE_SLEEP_MS = 45000;

  var SPRITES = {
    elegant: '/images/pet/pet-elegant-hug.png?v=20261208a',
    read: '/images/pet/pet-read.png?v=20261208a',
    chibi: '/images/pet/pet-chibi.png',
    chibiStar: '/images/pet/pet-chibi-stareyes.png?v=20261208a',
    chibiJump: '/images/pet/pet-chibi-jump.png?v=20261208a',
    himouto: '/images/pet/pet-himouto-tall.png?v=20261208a',
    music: '/images/pet/pet-music.png',
    sleep: '/images/pet/pet-sleep.png'
  };

  // Multi-outfit wardrobe for Elegant mode (6 zero-overlap looks!)
  var ELEGANT_OUTFITS = [
    {
      state: 'elegant',
      src: '/images/pet/pet-elegant-hug.png?v=20261208a',
      quotes: [
        '早安～完美优等生土间埋上线！怀里这个小家伙可不是我哦 😉🥤',
        '酒红校服 + 怀抱迷你干物妹，点我可以换 6 套不同穿搭哦 ✨',
        '完美模式运行中：绝不能让人发现我私下喝可乐的样子……'
      ]
    },
    {
      state: 'elegant',
      src: '/images/pet/pet-elegant-neko.png?v=20261208a',
      quotes: [
        '喵～戴上毛绒猫耳和金铃铛，举起粉肉垫猫爪卖个萌 :3 🐾',
        '黑背带裙配猫耳发箍是不是反差感拉满？点我继续换装 ✨'
      ]
    },
    {
      state: 'elegant',
      src: '/images/pet/pet-elegant-casual.png?v=20261208a',
      quotes: [
        '周末换上天蓝连衣裙，带上小仓鼠包和奶茶逛博客啦 🧋✨',
        '今天也要优雅地写代码和读论文呀～点我继续换装！',
        '试试右下角的「Live2D」按钮，还能切到会转眼的动态小埋！'
      ]
    },
    {
      state: 'elegant',
      src: '/images/pet/pet-elegant-sunhat.png?v=20261208a',
      quotes: [
        '戴上宽檐草帽提着草莓雏菊篮，出门郊游野餐去啦 🍓🌼',
        '鹅黄田园背带裙是不是超元气？点我还能再换装哦 ✨'
      ]
    },
    {
      state: 'elegant',
      src: '/images/pet/pet-elegant-uniform.png?v=20261208a',
      quotes: [
        'Wink ✌️ 元气满满！点「变干物妹」或播放左侧音乐解锁隐藏形态～',
        '今天的夏装校服红领结也很精神呢 ✨'
      ]
    },
    {
      state: 'read',
      src: '/images/pet/pet-read.png?v=20261208a',
      quotes: [
        '换上秋日粉开衫与金丝眼镜，认真精读长文模式开启 📖✨',
        '这篇笔记干货满满，慢慢消化哦～',
        '学霸小埋陪你一起精读好文章！'
      ]
    }
  ];
  var elegantOutfitIdx = 0;

  var LAZY_OUTFITS = [
    {
      state: 'chibi',
      src: '/images/pet/pet-chibi.png',
      quotes: [
        '砰！回家披上仓鼠斗篷，可乐薯片启动！🥤🍟',
        'Wi-Fi、可乐、薯片、写博客——这就是天堂！',
        '点我可以解锁「星星眼飞扑」「原画起跳」和「大号干物女斗篷」哦 🐹'
      ]
    },
    {
      state: 'chibi',
      src: '/images/pet/pet-chibi-stareyes.png?v=20261208a',
      quotes: [
        '哇啊啊啊——星星眼全开！冰可乐和薯片我来啦！✨⭐🥤',
        '双眼冒星星飞扑启动！欧尼酱最好啦！🍟💛'
      ]
    },
    {
      state: 'chibi',
      src: '/images/pet/pet-chibi-jump.png?v=20261208a',
      quotes: [
        '欧尼酱快看！原画 Q 版小埋元气起跳啦！✨🐹',
        '今天也是超开心摸鱼充电的一天！🥤🍟'
      ]
    },
    {
      state: 'himouto',
      src: '/images/pet/pet-himouto-tall.png?v=20261208a',
      quotes: [
        '耶！换上落地仓鼠斗篷 + 居家裤，冰可乐在手天下我有！🥤✨',
        '大号干物女模式全开～在家就是要这样舒舒服服躺平看博客！',
        '再点我可以变回两头身 Q 版仓鼠小埋哦 🐹'
      ]
    }
  ];
  var lazyOutfitIdx = 0;

  var QUOTES = {
    elegant: [
      '今天也要优雅地写代码和读论文呀 ✨',
      '点「变干物妹」或播放左侧音乐，解锁隐藏形态哦～',
      '完美模式运行中：绝不能让人发现我私下的样子……',
      '试试右下角的「Live2D」按钮，还能切到会转眼的动态小埋！'
    ],
    read: [
      '戴上眼镜认真读文章模式开启 📖✨',
      '这篇笔记干货满满，慢慢消化哦～',
      '学霸小埋陪你一起精读长文！'
    ],
    chibi: [
      '砰！回家披上仓鼠斗篷，可乐薯片启动！🥤🍟',
      'Wi-Fi、可乐、薯片、写博客——这就是天堂！',
      '嘘～点我还能切换「大号干物女」居家斗篷态哦～',
      '点一下左侧播放器，我立刻戴耳机陪你听歌 🎧'
    ],
    himouto: [
      '耶！换上落地仓鼠斗篷 + 居家裤，冰可乐在手天下我有！🥤✨',
      '大号干物女模式全开～在家就是要这样舒舒服服躺平看博客！',
      '再点我可以变回两头身 Q 版仓鼠小埋哦 🐹'
    ],
    music: [
      '戴上大耳机摇摆～这首歌好好听 🎧🎵',
      '一边听歌一边看博客，幸福感拉满！',
      '音符飘起来啦～暂停音乐我就会摘耳机哦 🎶'
    ],
    sleep: [
      '呼噜呼噜……Zzz（点我叫醒）💤',
      '抱枕好软……再睡五分钟嘛……Zzz'
    ],
    cola: [
      '咕嘟咕嘟——冰可乐 + 薯片，满血复活！🥤✨',
      '哇！谢谢投喂可乐，仓鼠披风能量 100%！',
      '欧尼酱（博主）最好啦！干杯！🍟'
    ]
  };

  function pick(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function detectBaseMode() {
    try {
      localStorage.removeItem('isaiah_pet_base');
      localStorage.removeItem('isaiah_pet_base_v2');
      localStorage.removeItem(STORAGE_BASE);
      var saved = sessionStorage.getItem(STORAGE_BASE);
      if (saved === 'elegant' || saved === 'chibi') return saved;
    } catch (_) {}
    return 'chibi';
  }

  function isPostPage() {
    return /\/posts\//.test(window.location.pathname);
  }

  var root = document.createElement('div');
  root.id = 'umaru-pet-root';
  root.innerHTML = [
    '<button class="umaru-dock-tab" id="umaru-dock-tab" type="button" title="唤醒小埋" aria-label="唤醒小埋">',
    '  <span class="umaru-dock-icon">✨</span>',
    '  <span class="umaru-dock-label">小埋</span>',
    '</button>',
    '<div class="umaru-bubble" id="umaru-bubble"></div>',
    '<div class="umaru-stage" id="umaru-stage" title="点击互动 / 唤醒小埋">',
    '  <div class="umaru-puff" id="umaru-puff"></div>',
    '  <img class="umaru-sprite" id="umaru-sprite" src="/images/pet/pet-chibi.png" alt="干物妹多形态互动宠物" />',
    '</div>',
    '<div class="umaru-controls">',
    '  <button class="umaru-btn" id="umaru-toggle-mode" type="button">变干物妹</button>',
    '  <button class="umaru-btn" id="umaru-feed-cola" type="button">🥤可乐</button>',
    '  <button class="umaru-btn accent-l2d" id="umaru-toggle-l2d" type="button" title="切换动态 Live2D 小埋">Live2D</button>',
    '  <button class="umaru-btn secondary" id="umaru-dock" type="button">收起</button>',
    '</div>'
  ].join('');
  document.body.appendChild(root);

  // Floating return pill shown only when Live2D engine is active
  var backPill = document.createElement('button');
  backPill.id = 'umaru-back-sprite';
  backPill.type = 'button';
  backPill.textContent = '✨ 原画五态';
  backPill.title = '切回原画五态小埋';
  backPill.style.display = 'none';
  document.body.appendChild(backPill);

  var bubble = document.getElementById('umaru-bubble');
  var dockTab = document.getElementById('umaru-dock-tab');
  var stage = document.getElementById('umaru-stage');
  var puff = document.getElementById('umaru-puff');
  var sprite = document.getElementById('umaru-sprite');
  var btnMode = document.getElementById('umaru-toggle-mode');
  var btnCola = document.getElementById('umaru-feed-cola');
  var btnL2d = document.getElementById('umaru-toggle-l2d');
  var btnDock = document.getElementById('umaru-dock');

  var baseMode = detectBaseMode();
  var currentState = baseMode;
  var savedDock = localStorage.getItem(STORAGE_DOCK);
  var isNarrowViewport = function () { return window.innerWidth < 992; };
  // Always start neatly docked on mobile/tablet (<992px) so pet never covers reading text or footer
  var docked = isNarrowViewport() ? true : (savedDock === '1');
  var engine = localStorage.getItem(STORAGE_ENGINE) === 'live2d' ? 'live2d' : 'sprite';
  var musicPlaying = false;
  var bubbleTimer = null;
  var idleTimer = null;

  sprite.onerror = function () {
    var fb = (currentState === 'elegant' || currentState === 'read') ? SPRITES.elegant : SPRITES.chibi;
    if (sprite.src.indexOf(fb) === -1) sprite.src = fb;
  };

  function say(text, duration) {
    if (engine !== 'sprite') return;
    bubble.textContent = text;
    bubble.classList.add('show');
    clearTimeout(bubbleTimer);
    bubbleTimer = setTimeout(function () {
      bubble.classList.remove('show');
    }, duration || 3800);
  }

  function triggerPoof() {
    puff.classList.remove('poof');
    void puff.offsetWidth;
    puff.classList.add('poof');
  }

  function resolveRestingState() {
    if (musicPlaying) return 'music';
    if (baseMode === 'elegant' && isPostPage()) return 'read';
    return baseMode;
  }

  function applyState(nextState, withPoof, customText, customSrc) {
    currentState = nextState;
    root.setAttribute('data-mode', nextState);
    if (withPoof) triggerPoof();
    if (customSrc) {
      sprite.src = customSrc;
    } else if (nextState === 'elegant') {
      var curOutfit = ELEGANT_OUTFITS[elegantOutfitIdx % 5];
      sprite.src = curOutfit.src;
    } else {
      sprite.src = SPRITES[nextState] || SPRITES.elegant;
    }
    btnMode.textContent = baseMode === 'elegant' ? '变干物妹' : '变优雅态';
    if (customText) say(customText, 4000);
  }

  function resetIdleTimer() {
    clearTimeout(idleTimer);
    if (engine !== 'sprite' || docked || musicPlaying) return;
    idleTimer = setTimeout(function () {
      if (engine === 'sprite' && !docked && !musicPlaying && currentState !== 'sleep') {
        applyState('sleep', false, '好安静呀……披上斗篷打个盹 Zzz 💤');
      }
    }, IDLE_SLEEP_MS);
  }

  function applyDock(nextDock, persist) {
    docked = nextDock;
    root.classList.toggle('is-docked', docked);
    if (persist !== false) localStorage.setItem(STORAGE_DOCK, docked ? '1' : '0');
    btnDock.textContent = docked ? '探头' : '收起';
    resetIdleTimer();
  }

  // ===== Engine B: Lazy-loaded Authentic Live2D Umaru =====
  var l2dLoading = false;
  function loadLive2DEngine() {
    engine = 'live2d';
    localStorage.setItem(STORAGE_ENGINE, 'live2d');
    clearTimeout(idleTimer);
    root.style.display = 'none';
    backPill.style.display = 'inline-flex';

    if (window.__isaiahOml2d) {
      var sbShow = document.getElementById('oml2d-statusBar');
      if (sbShow) sbShow.style.display = '';
      try {
        window.__isaiahOml2d.statusBarClose();
        window.__isaiahOml2d.stageSlideIn();
      } catch (_) {}
      return;
    }
    if (l2dLoading) return;
    l2dLoading = true;
    backPill.textContent = '⏳ 正在唤醒动态 Live2D 小埋...';

    var script = document.createElement('script');
    script.src = 'https://cdn.jsdelivr.net/npm/oh-my-live2d@latest/dist/index.min.js';
    script.onload = function () {
      l2dLoading = false;
      if (typeof window.OML2D === 'undefined') {
        switchToSpriteEngine('Live2D 资源加载失败，已自动切回原画小埋～');
        return;
      }
      window.__isaiahOml2d = window.OML2D.loadOml2d({
        dockedPosition: 'right',
        mobileDisplay: false,
        primaryColor: '#e67e22',
        sayHello: true,
        menus: {
          style: {
            left: 'auto',
            right: '4px',
            top: '50%',
            bottom: 'auto',
            height: 'auto',
            transform: 'translateY(-50%)'
          },
          items: [
            {
              id: 'Rest',
              icon: 'icon-rest',
              title: '收起小埋',
              onClick: function (oml2d) {
                oml2d.clearTips();
                oml2d.stageSlideOut();
                oml2d.statusBarOpen('小埋去睡午觉啦～');
                oml2d.setStatusBarClickEvent(function () {
                  oml2d.statusBarClose();
                  oml2d.stageSlideIn();
                });
              }
            },
            {
              id: 'Cola',
              icon: 'icon-like',
              title: '投喂可乐 🥤',
              onClick: function (oml2d) {
                oml2d.tipsMessage(pick(QUOTES.cola), 3600, 10);
                triggerLive2DFeedFx();
                try {
                  if (oml2d.models && oml2d.models.model && typeof oml2d.models.model.motion === 'function') {
                    oml2d.models.model.motion('tap_head');
                  }
                } catch (_) {}
              }
            },
            {
              id: 'Music',
              icon: 'icon-switch',
              title: '联动听歌 / 切下一首 🎵',
              onClick: function (oml2d) {
                var ap = window.__isaiahAPlayer;
                if (!ap) {
                  oml2d.tipsMessage('左下角播放器还在热身中，稍后再点我哦 🎵', 3000, 10);
                  return;
                }
                if (ap.audio && ap.audio.paused) {
                  ap.play();
                  var cur0 = ap.list && ap.list.audios && ap.list.audios[ap.list.index];
                  oml2d.tipsMessage('开播啦～正在听《' + (cur0 ? cur0.name : '音乐') + '》🎧🎵', 3800, 10);
                } else {
                  ap.skipForward();
                  var cur1 = ap.list && ap.list.audios && ap.list.audios[ap.list.index];
                  oml2d.tipsMessage('切歌成功！现在陪你听《' + (cur1 ? cur1.name : '下一首') + '》🎶', 3800, 10);
                }
              }
            },
            {
              id: 'RandomPost',
              icon: 'icon-about',
              title: '随缘逛一篇好文 🎲',
              onClick: function (oml2d) {
                var featured = [
                  { title: '别让 AI 偷走你的科学直觉：科研读文献的边界在哪里？', url: '/posts/a7e4b912/' },
                  { title: 'Machine Learning 核心原理与 XGBoost', url: '/posts/c5317df1/' },
                  { title: 'Spatial Visualization with ggplot2', url: '/posts/bc13a62d/' },
                  { title: 'Spatial autocorrelation', url: '/posts/5f35651b/' },
                  { title: '如果“苏格拉底”会说话', url: '/posts/dbf3ad77/' },
                  { title: '理性的崛起！哲学家们都干了些什么', url: '/posts/f0183ead/' },
                  { title: '佛祖都说了些什么', url: '/posts/405d7bc9/' },
                  { title: '快速阅读术 · 读书笔记', url: '/posts/e2aac7d3/' },
                  { title: '工具书与随书代码整理', url: '/posts/527ffd1b/' },
                  { title: '使用 LaTeX 制作个人简历', url: '/posts/35c4a57b/' }
                ];
                var curPath = window.location.pathname;
                var pool = featured.filter(function (item) { return item.url !== curPath; });
                var target = pick(pool.length ? pool : featured);
                oml2d.tipsMessage('随缘传送门开启 → 《' + target.title + '》✨', 3200, 10);
                setTimeout(function () {
                  if (window.pjax && typeof window.pjax.loadUrl === 'function') {
                    window.pjax.loadUrl(target.url);
                  } else {
                    window.location.href = target.url;
                  }
                }, 450);
              }
            }
          ]
        },
        tips: {
          style: {
            width: '188px',
            minHeight: '38px',
            fontSize: '12px',
            lineHeight: '1.45',
            padding: '7px 11px',
            top: '-14px',
            userSelect: 'none',
            backgroundColor: 'rgba(255, 255, 255, 0.96)',
            color: '#333333',
            border: '1px solid rgba(230, 126, 34, 0.35)',
            boxShadow: '0 4px 14px rgba(0, 0, 0, 0.12)',
            borderRadius: '10px',
            filter: 'none'
          },
          idleTips: {
            wordTheDay: false,
            message: [
              'Live2D 动态小埋上线！视线会跟着你的鼠标转哦 👀',
              'Wi-Fi、可乐、薯片、写博客——这就是天堂！🥤',
              '点右下角按钮随时可以切回原画多态小埋 ✨'
            ]
          },
          welcomeTips: {
            message: {
              daybreak: '早安！今天也要元气满满 ✨',
              morning: '上午好！来看看新文章吧～',
              noon: '中午好，别忘了来瓶冰可乐 🥤',
              afternoon: '下午好！累了就摸会儿鱼～',
              dusk: '傍晚啦，披上仓鼠斗篷！',
              night: '晚上好～干物妹模式启动！🥤',
              lateNight: '夜深啦，早点休息哦 晚安～',
              weeHours: '凌晨啦，快去睡觉明天再战！'
            }
          }
        },
        models: [
          {
            name: 'umaru',
            path: 'https://cdn.jsdelivr.net/gh/evrstr/live2d-widget-models/live2d_evrstr/umaru/model.json',
            position: [8, 34],
            scale: 0.132,
            stageStyle: { height: 244, width: 158 }
          }
        ]
      });
      backPill.textContent = '✨ 原画五态';
    };
    script.onerror = function () {
      l2dLoading = false;
      switchToSpriteEngine('Live2D CDN 暂时不可达，已自动切回原画小埋～');
    };
    document.head.appendChild(script);
  }

  function triggerLive2DFeedFx() {
    var st = document.getElementById('oml2d-stage');
    var cv = document.getElementById('oml2d-canvas') || (st && st.querySelector('canvas'));
    if (cv) {
      cv.classList.remove('oml2d-happy-hop');
      void cv.offsetWidth;
      cv.classList.add('oml2d-happy-hop');
      setTimeout(function () { cv.classList.remove('oml2d-happy-hop'); }, 1150);
    }
    var icons = ['🥤', '🍟', '✨', '🧡', '🥤', '🍟'];
    var rect = st ? st.getBoundingClientRect() : { left: window.innerWidth - 180, top: window.innerHeight - 200, width: 160, height: 180 };
    icons.forEach(function (emoji, idx) {
      setTimeout(function () {
        var el = document.createElement('span');
        el.className = 'umaru-feed-particle';
        el.textContent = emoji;
        el.style.left = Math.round(rect.left + rect.width * (0.22 + Math.random() * 0.56)) + 'px';
        el.style.top = Math.round(rect.top + rect.height * (0.35 + Math.random() * 0.25)) + 'px';
        document.body.appendChild(el);
        setTimeout(function () {
          if (el.parentNode) el.parentNode.removeChild(el);
        }, 1150);
      }, idx * 95);
    });
  }

  function switchToSpriteEngine(msg) {
    engine = 'sprite';
    localStorage.setItem(STORAGE_ENGINE, 'sprite');
    if (window.__isaiahOml2d) {
      try {
        window.__isaiahOml2d.clearTips();
        window.__isaiahOml2d.stageSlideOut();
        window.__isaiahOml2d.statusBarClose();
      } catch (_) {}
    }
    var sb = document.getElementById('oml2d-statusBar');
    if (sb) sb.style.display = 'none';
    backPill.style.display = 'none';
    root.style.display = 'flex';
    applyState(resolveRestingState(), true, msg || '叮～已切回原画 5 形态小埋！✨');
    resetIdleTimer();
  }

  // ===== Bind APlayer Music Sync =====
  function bindAPlayer(retries) {
    var ap = window.__isaiahAPlayer;
    if (!ap || typeof ap.on !== 'function') {
      if (retries > 0) setTimeout(function () { bindAPlayer(retries - 1); }, 400);
      return;
    }
    ap.on('play', function () {
      musicPlaying = true;
      clearTimeout(idleTimer);
      if (engine === 'sprite') {
        if (docked && !isNarrowViewport()) applyDock(false);
        var cur = ap.list && ap.list.audios && ap.list.audios[ap.list.index];
        var title = cur ? '《' + cur.name + '》' : '音乐';
        applyState('music', currentState !== 'music', docked ? '' : ('戴上耳机陪你听 ' + title + ' 🎧🎵'));
      }
    });
    var onStop = function () {
      musicPlaying = false;
      if (engine === 'sprite' && currentState === 'music') {
        applyState(resolveRestingState(), false, '音乐暂停啦，摘下耳机继续看文章～');
      }
      resetIdleTimer();
    };
    ap.on('pause', onStop);
    ap.on('ended', onStop);
  }

  // ===== Event Listeners =====
  stage.addEventListener('click', function () {
    resetIdleTimer();
    if (docked) {
      applyDock(false);
      say('嘿咻～我又探头出来啦！', 3000);
      return;
    }
    if (currentState === 'sleep') {
      applyState(resolveRestingState(), true, '唔哇！被你叫醒啦，继续陪你看博客 ✨');
      return;
    }
    // Clicking in elegant/read cycles smoothly across all 5 distinct outfits & expressions
    if (!musicPlaying && baseMode === 'elegant') {
      elegantOutfitIdx = (elegantOutfitIdx + 1) % ELEGANT_OUTFITS.length;
      var nextOutfit = ELEGANT_OUTFITS[elegantOutfitIdx];
      applyState(nextOutfit.state, true, pick(nextOutfit.quotes), nextOutfit.src);
      return;
    }
    // Clicking in chibi/himouto cycles playfully across Q-chibi -> Q-jump -> tall home-cloak himouto
    if (!musicPlaying && baseMode === 'chibi') {
      lazyOutfitIdx = (lazyOutfitIdx + 1) % LAZY_OUTFITS.length;
      var nextLazy = LAZY_OUTFITS[lazyOutfitIdx];
      applyState(nextLazy.state, true, pick(nextLazy.quotes), nextLazy.src);
      return;
    }
    say(pick(QUOTES[currentState] || QUOTES[baseMode]), 3800);
  });

  btnMode.addEventListener('click', function (e) {
    e.stopPropagation();
    if (docked) applyDock(false);
    baseMode = baseMode === 'elegant' ? 'chibi' : 'elegant';
    try { sessionStorage.setItem(STORAGE_BASE, baseMode); } catch (_) {}
    if (baseMode === 'elegant' && !musicPlaying) {
      if (isPostPage()) {
        elegantOutfitIdx = 5;
        applyState('read', true, '叮～切换优雅学霸形态！点我可以换 6 套不同穿搭哦 ✨', SPRITES.read);
      } else {
        var outfit = ELEGANT_OUTFITS[elegantOutfitIdx % 5];
        applyState('elegant', true, pick(outfit.quotes), outfit.src);
      }
    } else {
      lazyOutfitIdx = 0;
      var target = musicPlaying ? 'music' : resolveRestingState();
      applyState(
        target,
        true,
        baseMode === 'chibi' ? '砰！切换 Q 版仓鼠干物妹形态！🥤' : '叮～切换优雅完美学霸形态！✨'
      );
    }
    resetIdleTimer();
  });

  btnCola.addEventListener('click', function (e) {
    e.stopPropagation();
    if (docked) applyDock(false);
    stage.classList.remove('is-hopping');
    void stage.offsetWidth;
    stage.classList.add('is-hopping');
    baseMode = 'chibi';
    try { sessionStorage.setItem(STORAGE_BASE, 'chibi'); } catch (_) {}
    lazyOutfitIdx = lazyOutfitIdx === 1 ? 3 : 1;
    var colaLook = LAZY_OUTFITS[lazyOutfitIdx];
    applyState(colaLook.state, true, pick(QUOTES.cola), colaLook.src);
    resetIdleTimer();
  });

  btnL2d.addEventListener('click', function (e) {
    e.stopPropagation();
    loadLive2DEngine();
  });

  backPill.addEventListener('click', function () {
    switchToSpriteEngine();
  });

  if (dockTab) {
    dockTab.addEventListener('click', function (e) {
      e.stopPropagation();
      applyDock(false, !isNarrowViewport());
      say('嘿咻～我又探头出来啦！', 2800);
    });
  }

  btnDock.addEventListener('click', function (e) {
    e.stopPropagation();
    applyDock(!docked, !isNarrowViewport());
  });

  // Keep Q-version Chibi as steady default even when OS color scheme toggles
  if (window.matchMedia) {
    var mq = window.matchMedia('(prefers-color-scheme: dark)');
    var onScheme = function (ev) {
      if (ev.matches && baseMode !== 'chibi') {
        baseMode = 'chibi';
        try { sessionStorage.setItem(STORAGE_BASE, baseMode); } catch (_) {}
        if (engine === 'sprite' && !musicPlaying) {
          applyState(resolveRestingState(), true, '深色模式开启，砰！换上仓鼠斗篷～');
        }
      }
    };
    if (mq.addEventListener) mq.addEventListener('change', onScheme);
  }

  // React to NexT Pjax navigation (auto switches to scholarly 'read' state on posts!)
  document.addEventListener('pjax:complete', function () {
    if (engine !== 'sprite' || docked || musicPlaying) return;
    var desired = resolveRestingState();
    if (desired !== currentState) {
      applyState(desired, false, desired === 'read' ? pick(QUOTES.read) : pick(QUOTES[desired]));
    } else if (Math.random() < 0.35) {
      say(pick(QUOTES[currentState] || QUOTES[baseMode]), 3200);
    }
    resetIdleTimer();
  });

  ['mousemove', 'keydown', 'scroll'].forEach(function (ev) {
    window.addEventListener(ev, resetIdleTimer, { passive: true });
  });

  // Boot initial state (auto-dock cleanly whenever viewport shrinks below 992px)
  applyDock(docked, false);
  window.addEventListener('resize', function () {
    if (isNarrowViewport()) {
      applyDock(true, false);
    } else {
      applyDock(localStorage.getItem(STORAGE_DOCK) === '1', false);
    }
  });
  if (engine === 'live2d') {
    loadLive2DEngine();
  } else {
    applyState(resolveRestingState(), false);
    if (!docked) {
      setTimeout(function () {
        say(
          currentState === 'read'
            ? '戴上眼镜陪你精读这篇文章 📖✨'
            : (baseMode === 'chibi' ? '欢迎来到 Isaiah 的博客～仓鼠斗篷模式已就绪！🥤' : '欢迎来到 Isaiah 的博客 ✨'),
          4000
        );
      }, 900);
    }
    resetIdleTimer();
  }
  bindAPlayer(15);
})();
