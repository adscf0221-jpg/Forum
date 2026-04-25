/* ================================================================
   曜天堂論壇 - 全站共用 JS  forum.js
   功能：導覽列注入、彈窗、手機選單、頁面高亮
   ================================================================ */

(function () {
  'use strict';

  // 等待 config.js 就緒
  function init() {
    if (typeof FORUM_CONFIG === 'undefined') { setTimeout(init, 30); return; }
    buildHeader();
    buildNav();
    buildFooter();
    initPopup();
    initMobile();
    highlightNav();
  }

  // ── 判斷根路徑 ──────────────────────────────────────────────
  function root() {
    return window.location.pathname.includes('/pages/') ? '../' : './';
  }

  // ================================================================
  // HEADER
  // ================================================================
  function buildHeader() {
    const C = FORUM_CONFIG;
    const r = root();
    document.getElementById('header-slot').outerHTML = `
    <header id="top-header">
      <a href="${r}index.html" class="logo-area">
        <span class="logo-icon">⚔️</span>
        <span class="logo-text">${C.forumName}</span>
      </a>
      <div class="header-right">
        <a href="${C.lineOfficial}" target="_blank" rel="noopener" class="btn-line-o">
          <span>LINE</span><span class="btn-label"> 官方客服</span>
        </a>
        <a href="${C.lineCommunity}" target="_blank" rel="noopener" class="btn-line-c">
          <span>LINE</span><span class="btn-label"> 社群</span>
        </a>
        <a href="${r}register.html" class="btn-register">
          📝<span class="btn-label"> 申辦帳號</span>
        </a>
        <button class="btn-hamburger" id="hamburger-btn" onclick="forumToggleSidebar()">☰</button>
      </div>
    </header>`;

    // 動態更新 document.title
    const h1 = document.querySelector('.page-hdr h1');
    const pageTitle = h1 ? h1.textContent.replace(/^[^\w\u4e00-\u9fff]+/, '') : '';
    document.title = (pageTitle ? pageTitle + ' - ' : '') + C.forumFullName;
  }

  // ================================================================
  // NAVIGATION STRUCTURE
  // ================================================================
  const NAV = [
    { section: '主要',
      items: [
        { icon:'🏠', text:'首頁',     href:'index.html' },
        { icon:'📥', text:'遊戲下載', href:'pages/download.html' },
        { icon:'🔧', text:'版本設定', href:'pages/version.html' },
        { icon:'📋', text:'更新歷程', href:'pages/updates.html' },
        { icon:'🎉', text:'活動公告', href:'pages/events.html' },
      ]
    },
    { section: '系統公告',
      items: [
        { icon:'📢', text:'系統公告', children: [
          { text:'🦊 免責聲明',      href:'pages/disclaimer.html' },
          { text:'⛔ 遊戲管理規章',  href:'pages/rules.html' },
          { text:'🚫 外掛懲處條例',  href:'pages/anti-cheat.html' },
          { text:'😈 防外掛偵測',    href:'pages/anti-detect.html' },
          { text:'🛡️ 轉職服務',      href:'pages/job-transfer.html' },
          { text:'🤔 加速器迷思',    href:'pages/accelerator.html' },
          { text:'💻 OFFICE 安裝',   href:'pages/office.html' },
        ]},
      ]
    },
    { section: '遊戲資料',
      items: [
        { icon:'⚔️', text:'遊戲特色', children: [
          { text:'⚔️ 職業之力',       href:'pages/features-jobs.html' },
          { text:'📚 職業特色技能',    href:'pages/features-job-skills.html' },
          { text:'✨ 法師召喚系統',    href:'pages/features-mage-summon.html' },
          { text:'🐾 寵物系統',        href:'pages/features-pet.html' },
          { text:'🏆 威望系統',        href:'pages/features-prestige.html' },
          { text:'🌙 赫卡特介紹',      href:'pages/features-hecate.html' },
          { text:'🎁 在線福袋',        href:'pages/features-online-bag.html' },
          { text:'📜 主線任務勳章',    href:'pages/features-main-quest.html' },
          { text:'📿 傲慢的掛飾',      href:'pages/features-pendant.html' },
          { text:'🔯 六芒星徽章',      href:'pages/features-hexagram.html' },
          { text:'🗿 戰馬雕像',        href:'pages/features-horse.html' },
          { text:'🪄 高寵介紹',        href:'pages/features-high-pet.html' },
        ]},
        { icon:'⚒️', text:'武器介紹', children: [
          { text:'⚔️ 武器總覽',       href:'pages/weapons-overview.html' },
          { text:'⚒️ 武器防具製作',   href:'pages/weapons-craft.html' },
          { text:'📜 強化說明',       href:'pages/weapons-enhance.html' },
          { text:'🔥 屬性強化卷軸',   href:'pages/weapons-elemental.html' },
        ]},
        { icon:'🛡️', text:'防具介紹', children: [
          { text:'🛡️ 防具總覽',       href:'pages/armor-overview.html' },
          { text:'⚒️ 防具製作',       href:'pages/armor-craft.html' },
        ]},
        { icon:'🎁', text:'道具介紹', children: [
          { text:'🎁 神奇扭蛋',       href:'pages/items-gacha.html' },
          { text:'👁️ 四龍之魔眼',     href:'pages/items-dragon-eye.html' },
          { text:'👑 貴賓卡',         href:'pages/items-vip-card.html' },
          { text:'🕯️ 回憶蠟燭',       href:'pages/items-candle.html' },
          { text:'🛡️ 戰場PVP徽章',   href:'pages/items-pvp-badge.html' },
        ]},
        { icon:'👹', text:'BOSS介紹', children: [
          { text:'🌍 世界BOSS時刻表', href:'pages/boss-schedule.html' },
          { text:'🎁 BOSS掉落物',     href:'pages/boss-drops.html' },
          { text:'🖼️ BOSS收藏圖鑑',   href:'pages/boss-collection.html' },
        ]},
        { icon:'🧸', text:'娃娃介紹', children: [
          { text:'🧸 娃娃介紹',       href:'pages/dolls-guide.html' },
          { text:'🧸 娃娃圖鑑清單',   href:'pages/dolls-list.html' },
          { text:'✨ 聖物系統',        href:'pages/dolls-sacred.html' },
        ]},
        { icon:'🎭', text:'變身介紹', children: [
          { text:'🎭 變身圖鑑大全',   href:'pages/transform-guide.html' },
          { text:'📖 變身收藏清單',   href:'pages/transform-list.html' },
        ]},
        { icon:'🗺️', text:'地圖介紹', href:'pages/map.html' },
      ]
    },
    { section: '玩家服務',
      items: [
        { icon:'💎', text:'贊助說明', href:'pages/sponsor.html' },
        { icon:'❓', text:'常見問題', href:'pages/faq.html' },
        { icon:'📢', text:'推文與直播', children: [
          { text:'📜 推文說明', href:'pages/promo.html' },
          { text:'🎥 直播說明', href:'pages/stream.html' },
        ]},
        { icon:'✍️', text:'文章格式化工具', href:'formatter.html' },
      ]
    },
  ];

  function buildNav() {
    const r = root();
    let html = '<nav id="sidebar">';
    for (const s of NAV) {
      html += `<div class="nav-label">${s.section}</div>`;
      for (const item of s.items) {
        if (item.children) {
          const id = 'nav-' + item.text.replace(/\s/g,'');
          html += `
          <div class="nav-parent" onclick="forumToggleNav(this)" data-id="${id}">
            <span class="nav-parent-left">
              <span class="nav-icon">${item.icon}</span>
              <span>${item.text}</span>
            </span>
            <span class="nav-chevron">▶</span>
          </div>
          <div class="nav-children" id="${id}">`;
          for (const c of item.children) {
            html += `<a href="${r}${c.href}" class="nav-link">${c.text}</a>`;
          }
          html += `</div>`;
        } else {
          html += `<a href="${r}${item.href}" class="nav-link">
            <span class="nav-icon">${item.icon}</span><span>${item.text}</span>
          </a>`;
        }
      }
    }
    html += '</nav><div id="sidebar-overlay" onclick="forumToggleSidebar()"></div>';
    document.getElementById('nav-slot').outerHTML = html;
  }

  // ================================================================
  // FOOTER
  // ================================================================
  function buildFooter() {
    const C = FORUM_CONFIG;
    const r = root();
    document.getElementById('footer-slot').outerHTML = `
    <footer id="footer">
      <div class="footer-links">
        <a href="${C.lineOfficial}" target="_blank" rel="noopener">LINE@ 官方客服</a>
        <a href="${C.lineCommunity}" target="_blank" rel="noopener">LINE 社群</a>
        <a href="${r}register.html">申辦帳號</a>
        <a href="${r}pages/disclaimer.html">免責聲明</a>
        <a href="${r}pages/rules.html">遊戲規章</a>
        <a href="${r}pages/faq.html">常見問題</a>
      </div>
      <div>客服 ID：${C.lineId} &nbsp;·&nbsp; ${C.teamName}</div>
      <div class="footer-gold">⚔️ ${C.forumFullName} ⚔️</div>
    </footer>`;
  }

  // ================================================================
  // POPUP
  // ================================================================
  function initPopup() {
    const C = FORUM_CONFIG;
    if (!C.popup || !C.popup.enabled) return;
    if (C.popup.showOnce && sessionStorage.getItem('forum_popup_shown')) return;

    const el = document.createElement('div');
    el.id = 'popup-overlay';
    el.innerHTML = `
      <div id="popup-box">
        <button id="popup-close" onclick="forumClosePopup()">×</button>
        <div class="popup-deco">📢</div>
        <div id="popup-title">${C.popup.title}</div>
        <div id="popup-content">${C.popup.content}</div>
        <a href="${C.popup.btnUrl}" target="_blank" rel="noopener" id="popup-btn"
           onclick="forumClosePopup()">${C.popup.btnText}</a>
      </div>`;
    el.addEventListener('click', function(e) {
      if (e.target === el) forumClosePopup();
    });
    document.body.appendChild(el);

    if (C.popup.showOnce) sessionStorage.setItem('forum_popup_shown', '1');
  }

  // ================================================================
  // MOBILE MENU
  // ================================================================
  function initMobile() {
    // Close sidebar on nav-link click (mobile)
    document.addEventListener('click', function(e) {
      const link = e.target.closest('.nav-link');
      if (link && window.innerWidth <= 900) forumCloseSidebar();
    });
  }

  // ================================================================
  // HIGHLIGHT ACTIVE NAV ITEM
  // ================================================================
  function highlightNav() {
    const curr = window.location.pathname.split('/').pop() || 'index.html';
    const links = document.querySelectorAll('.nav-link');
    links.forEach(function(a) {
      const href = (a.getAttribute('href') || '').split('/').pop();
      if (href === curr) {
        a.classList.add('active');
        // Open parent
        const children = a.closest('.nav-children');
        if (children) {
          children.classList.add('open');
          const parent = children.previousElementSibling;
          if (parent) parent.classList.add('open');
        }
      }
    });
  }

  // ================================================================
  // GLOBAL FUNCTIONS
  // ================================================================
  window.forumToggleNav = function(el) {
    el.classList.toggle('open');
    const id = el.dataset.id;
    if (id) {
      const c = document.getElementById(id);
      if (c) c.classList.toggle('open');
    }
  };

  window.forumToggleSidebar = function() {
    const sb = document.getElementById('sidebar');
    const ov = document.getElementById('sidebar-overlay');
    if (sb) sb.classList.toggle('open');
    if (ov) ov.classList.toggle('show');
  };

  window.forumCloseSidebar = function() {
    const sb = document.getElementById('sidebar');
    const ov = document.getElementById('sidebar-overlay');
    if (sb) sb.classList.remove('open');
    if (ov) ov.classList.remove('show');
  };

  window.forumClosePopup = function() {
    const el = document.getElementById('popup-overlay');
    if (el) { el.style.opacity = '0'; el.style.transition = '0.2s'; setTimeout(function(){ el.remove(); }, 200); }
  };

  // Start
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
