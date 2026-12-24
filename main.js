(() => {
  const root = document.documentElement;
  const themeToggle = document.getElementById('themeToggle');
  const heroThemeSwitch = document.getElementById('heroThemeSwitch');

  const getCurrentTheme = () => (root.getAttribute('data-theme') === 'light' ? 'light' : 'dark');

  // 1. 深浅主题切换（同步更新页面中全部明暗适配截图）
  const syncThemeImages = (theme) => {
    document.querySelectorAll('img[data-dark][data-light]').forEach((img) => {
      const nextSrc = theme === 'light' ? img.dataset.light : img.dataset.dark;
      if (nextSrc && img.getAttribute('src') !== nextSrc) {
        img.src = nextSrc;
      }
    });
  };

  const applyTheme = (theme) => {
    root.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('snaprecord_web_theme', theme);
    } catch (_) { }
    syncThemeImages(theme);
  };

  const savedTheme = (() => {
    try {
      return localStorage.getItem('snaprecord_web_theme');
    } catch (_) {
      return null;
    }
  })();

  const urlTheme = new URLSearchParams(window.location.search).get('theme');
  const initialTheme = urlTheme === 'light' || urlTheme === 'dark' ? urlTheme : (savedTheme || 'dark');
  applyTheme(initialTheme);

  const toggleTheme = () => {
    applyTheme(getCurrentTheme() === 'dark' ? 'light' : 'dark');
  };

  themeToggle?.addEventListener('click', toggleTheme);
  heroThemeSwitch?.addEventListener('click', toggleTheme);

  // 2. 移动端菜单
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileNav = document.getElementById('mobileNav');

  mobileMenuBtn?.addEventListener('click', () => {
    if (!mobileNav) return;
    const isHidden = mobileNav.hasAttribute('hidden');
    if (isHidden) {
      mobileNav.removeAttribute('hidden');
      mobileMenuBtn.setAttribute('aria-expanded', 'true');
    } else {
      mobileNav.setAttribute('hidden', '');
      mobileMenuBtn.setAttribute('aria-expanded', 'false');
    }
  });

  mobileNav?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mobileNav.setAttribute('hidden', '');
      mobileMenuBtn?.setAttribute('aria-expanded', 'false');
    });
  });

  // 3. 交互式界面实拍展厅
  const tabs = document.querySelectorAll('.showcase-tab');
  const showcaseImg = document.getElementById('showcaseImg');
  const showcaseTitle = document.getElementById('showcaseTitle');
  const showcaseDesc = document.getElementById('showcaseDesc');
  const viewerZoomBtn = document.getElementById('viewerZoomBtn');

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      tabs.forEach((t) => {
        t.classList.remove('is-active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('is-active');
      tab.setAttribute('aria-selected', 'true');

      const { srcDark, srcLight, title, desc } = tab.dataset;
      const nextSrc = getCurrentTheme() === 'light' ? (srcLight || srcDark) : (srcDark || srcLight);
      if (showcaseImg && nextSrc) {
        if (srcDark) showcaseImg.dataset.dark = srcDark;
        if (srcLight) showcaseImg.dataset.light = srcLight;
        showcaseImg.style.opacity = '0.35';
        const next = new Image();
        next.onload = () => {
          showcaseImg.src = nextSrc;
          showcaseImg.alt = title || 'SnapRecord 界面实拍';
          showcaseImg.style.opacity = '1';
        };
        next.src = nextSrc;
      }
      if (showcaseTitle && title) showcaseTitle.textContent = title;
      if (showcaseDesc && desc) showcaseDesc.textContent = desc;
    });
  });

  // 4. 灯箱查看大图
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxClose = document.getElementById('lightboxClose');

  const openLightbox = (src, caption) => {
    if (!lightbox || !lightboxImg) return;
    lightboxImg.src = src;
    lightboxImg.alt = caption || '';
    if (lightboxCaption) lightboxCaption.textContent = caption || '';
    lightbox.removeAttribute('hidden');
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    if (!lightbox) return;
    lightbox.setAttribute('hidden', '');
    document.body.style.overflow = '';
  };

  document.querySelectorAll('.lightbox-trigger').forEach((img) => {
    img.addEventListener('click', () => {
      openLightbox(img.src, img.alt);
    });
  });

  viewerZoomBtn?.addEventListener('click', () => {
    if (showcaseImg) {
      openLightbox(showcaseImg.src, showcaseTitle?.textContent || showcaseImg.alt);
    }
  });

  lightboxClose?.addEventListener('click', closeLightbox);
  lightbox?.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox && !lightbox.hasAttribute('hidden')) {
      closeLightbox();
    }
  });

  // 5. 平台识别与下载按钮（macOS 支持 Apple / Intel 芯片选择）
  const DOWNLOAD_CONFIG = {
    'mac-arm64': {
      label: 'SnapRecord macOS (Apple 芯片 · arm64)',
      url: 'https://dl.snaprecord.cn/v1.0.0/SnapRecord-1.0.0-arm64.dmg',
    },
    'mac-x64': {
      label: 'SnapRecord macOS (Intel 芯片 · x64)',
      url: 'https://dl.snaprecord.cn/v1.0.0/SnapRecord-1.0.0-x64.dmg',
    },
    'win-x64': {
      label: 'SnapRecord Windows (x64 安装包)',
      url: 'https://dl.snaprecord.cn/v1.0.0/SnapRecord-1.0.0-x64.dmg',
    },
  };

  const btnDownloadMac = document.getElementById('btnDownloadMac');
  const btnDownloadWin = document.getElementById('btnDownloadWin');
  const macDropdown = document.getElementById('macDownloadDropdown');
  const macMenu = document.getElementById('macDownloadMenu');
  const downloadToast = document.getElementById('downloadToast');

  const detectOS = () => {
    const paramOs = new URLSearchParams(window.location.search).get('os');
    if (paramOs === 'win' || paramOs === 'windows') return 'win';
    if (paramOs === 'mac' || paramOs === 'macos') return 'mac';
    const uaPlatform = (navigator.userAgentData && navigator.userAgentData.platform) || navigator.platform || navigator.userAgent || '';
    if (/win/i.test(uaPlatform)) return 'win';
    return 'mac';
  };

  const activatePlatformButton = () => {
    if (!btnDownloadMac || !btnDownloadWin) return;
    const os = detectOS();
    if (os === 'win') {
      btnDownloadWin.classList.add('btn-primary');
      btnDownloadWin.classList.remove('btn-secondary');
      btnDownloadMac.classList.add('btn-secondary');
      btnDownloadMac.classList.remove('btn-primary');
    } else {
      btnDownloadMac.classList.add('btn-primary');
      btnDownloadMac.classList.remove('btn-secondary');
      btnDownloadWin.classList.add('btn-secondary');
      btnDownloadWin.classList.remove('btn-primary');
    }
  };

  const badgeMacArm = document.getElementById('badgeMacArm');
  const badgeMacIntel = document.getElementById('badgeMacIntel');

  const detectMacArch = async () => {
    const paramArch = new URLSearchParams(window.location.search).get('arch');
    if (paramArch === 'intel' || paramArch === 'x64' || paramArch === 'x86') return 'x86';
    if (paramArch === 'arm' || paramArch === 'arm64' || paramArch === 'apple') return 'arm';

    // 1. 优先使用 Chromium User-Agent Client Hints（底层架构返回值明确可靠）
    if (navigator.userAgentData && typeof navigator.userAgentData.getHighEntropyValues === 'function') {
      try {
        const hints = await navigator.userAgentData.getHighEntropyValues(['architecture']);
        if (hints && hints.architecture) {
          if (/^arm$/i.test(hints.architecture)) return 'arm';
          if (/^x86$/i.test(hints.architecture)) return 'x86';
        }
      } catch (_) { }
    }

    // 2. 兜底仅依赖明确的 WebGL 未屏蔽渲染器型号（避免 Safari 泛化 "Apple GPU" 误判）
    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
      if (gl) {
        const ext = gl.getExtension('WEBGL_debug_renderer_info');
        if (ext) {
          const renderer = String(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) || '');
          if (/apple\s*m\d/i.test(renderer)) return 'arm';
          if (/intel|amd|radeon|nvidia/i.test(renderer)) return 'x86';
        }
      }
    } catch (_) { }

    // 无法确切判断时返回 null，不做猜测
    return null;
  };

  const applyMacArchRecommendation = async () => {
    const os = detectOS();
    const arch = os === 'mac' ? await detectMacArch() : null;

    if (badgeMacArm) badgeMacArm.hidden = arch !== 'arm';
    if (badgeMacIntel) badgeMacIntel.hidden = arch !== 'x86';

    macMenu?.querySelectorAll('.download-option').forEach((opt) => {
      opt.classList.toggle('is-recommended', Boolean(arch && opt.dataset.arch === arch));
    });
  };

  activatePlatformButton();
  applyMacArchRecommendation();

  const closeMacMenu = () => {
    if (!macMenu || !btnDownloadMac) return;
    macMenu.setAttribute('hidden', '');
    btnDownloadMac.setAttribute('aria-expanded', 'false');
  };

  const toggleMacMenu = () => {
    if (!macMenu || !btnDownloadMac) return;
    const isHidden = macMenu.hasAttribute('hidden');
    if (isHidden) {
      macMenu.removeAttribute('hidden');
      btnDownloadMac.setAttribute('aria-expanded', 'true');
    } else {
      closeMacMenu();
    }
  };

  btnDownloadMac?.addEventListener('click', (e) => {
    e.stopPropagation();
    toggleMacMenu();
  });

  document.addEventListener('click', (e) => {
    if (macDropdown && !macDropdown.contains(e.target)) {
      closeMacMenu();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeMacMenu();
  });

  let toastTimer = null;
  const showToast = (msg) => {
    if (!downloadToast) return;
    downloadToast.textContent = msg;
    downloadToast.removeAttribute('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      downloadToast.setAttribute('hidden', '');
    }, 2600);
  };

  document.querySelectorAll('[data-download]').forEach((el) => {
    el.addEventListener('click', () => {
      const key = el.dataset.download;
      const item = DOWNLOAD_CONFIG[key];
      closeMacMenu();
      if (!item) return;
      if (item.url && !item.url.startsWith('#')) {
        window.location.href = item.url;
      }
      showToast(`已选择下载：${item.label}`);
    });
  });

  // 6. 滚动渐入
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
    );
    reveals.forEach((el) => observer.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('is-visible'));
  }
})();
