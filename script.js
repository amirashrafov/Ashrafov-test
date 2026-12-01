(function () {
  'use strict';

  var STORAGE_KEY = 'ashrafov_lang';
  var SUPPORTED_LANGS = ['en', 'ru', 'uz'];
  var DEFAULT_LANG = 'en';

  var TRANSLATIONS = {
    en: {
      pageTitle: 'ASHRAFOV. — Amir Ashrafov | Official Personal Website',
      metaDescription: 'Official personal website of Amir Ashrafov. Direct links to official social channels, contacts, and voluntary support.',
      skipToContent: 'Skip to main content',
      brandAria: 'ASHRAFOV. — Home',
      primaryNavAria: 'Primary navigation',
      langSelectorAria: 'Language selector',
      menuToggleAria: 'Toggle navigation menu',
      navHome: 'HOME',
      navSocials: 'SOCIALS',
      navContact: 'CONTACT',
      navSupport: 'SUPPORT',
      heroEyebrow: 'OFFICIAL DIGITAL HEADQUARTERS',
      heroDescription: 'Official personal website of Amir Ashrafov. Verified platforms, direct channels, and contact information.',
      socialsTitle: 'SOCIALS',
      groupSocialMedia: 'SOCIAL MEDIA',
      groupYoutubeStreaming: 'YOUTUBE & STREAMING',
      groupEntertainmentGaming: 'ENTERTAINMENT & GAMING',
      ytMain: 'Main',
      ytMusic: 'Music',
      ytGaming: 'Gaming',
      opensNewTab: 'opens in a new tab',
      contactTitle: 'CONTACT',
      contactPersonalLabel: 'Personal contact',
      contactOpenTelegram: 'Direct message',
      contactBusinessLabel: 'Business cooperation',
      contactSendEmail: 'Send email',
      supportTitle: 'SUPPORT',
      supportIntro: 'If you appreciate what I do, you are welcome to support me. Any support is strictly voluntary and carries no obligations.',
      supportExternalPlatform: 'Voluntary contribution platform',
      cryptoWarning: 'Important: Send USDT via the TRON (TRC20) network only.',
      copyButton: 'Copy address',
      copyButtonAria: 'Copy USDT TRON (TRC20) wallet address',
      copiedFeedback: 'Address copied to clipboard.',
      copyFailedFeedback: 'Unable to copy automatically. Please copy the address manually.',
      footerRights: '© 2026 AMIR ASHRAFOV. All rights reserved.',
      footerNote: 'Official personal headquarters — ashrafov.com'
    },
    ru: {
      pageTitle: 'ASHRAFOV. — Амир Ашрафов | Официальный персональный сайт',
      metaDescription: 'Официальный персональный сайт Амира Ашрафова. Официальные социальные сети, контакты и добровольная поддержка.',
      skipToContent: 'Перейти к основному содержанию',
      brandAria: 'ASHRAFOV. — Главная',
      primaryNavAria: 'Основная навигация',
      langSelectorAria: 'Выбор языка',
      menuToggleAria: 'Открыть или закрыть меню навигации',
      navHome: 'ГЛАВНАЯ',
      navSocials: 'СОЦСЕТИ',
      navContact: 'КОНТАКТЫ',
      navSupport: 'ПОДДЕРЖКА',
      heroEyebrow: 'ОФИЦИАЛЬНАЯ ПЕРСОНАЛЬНАЯ ПЛОЩАДКА',
      heroDescription: 'Официальный персональный сайт Амира Ашрафова. Проверенные площадки, официальные каналы и актуальные контакты.',
      socialsTitle: 'СОЦСЕТИ',
      groupSocialMedia: 'СОЦИАЛЬНЫЕ СЕТИ',
      groupYoutubeStreaming: 'YOUTUBE И СТРИМИНГ',
      groupEntertainmentGaming: 'РАЗВЛЕЧЕНИЯ И ИГРЫ',
      ytMain: 'Основной',
      ytMusic: 'Музыка',
      ytGaming: 'Игры',
      opensNewTab: 'открывается в новой вкладке',
      contactTitle: 'КОНТАКТЫ',
      contactPersonalLabel: 'Личный контакт',
      contactOpenTelegram: 'Написать сообщение',
      contactBusinessLabel: 'Деловое сотрудничество',
      contactSendEmail: 'Отправить письмо',
      supportTitle: 'ПОДДЕРЖКА',
      supportIntro: 'Если тебе нравится то, что я делаю, ты можешь поддержать меня. Любая поддержка исключительно добровольная и не предполагает никаких обязательств.',
      supportExternalPlatform: 'Платформа добровольной поддержки',
      cryptoWarning: 'Важно: отправляйте USDT только через сеть TRON (TRC20).',
      copyButton: 'Скопировать адрес',
      copyButtonAria: 'Скопировать адрес кошелька USDT TRON (TRC20)',
      copiedFeedback: 'Адрес скопирован в буфер обмена.',
      copyFailedFeedback: 'Не удалось скопировать автоматически. Скопируйте адрес вручную.',
      footerRights: '© 2026 AMIR ASHRAFOV. Все права защищены.',
      footerNote: 'Официальный персональный сайт — ashrafov.com'
    },
    uz: {
      pageTitle: 'ASHRAFOV. — Amir Ashrafov | Rasmiy shaxsiy veb-sayt',
      metaDescription: 'Amir Ashrafovning rasmiy shaxsiy veb-sayti. Rasmiy ijtimoiy tarmoqlar, aloqa kanallari va ixtiyoriy qo‘llab-quvvatlash.',
      skipToContent: 'Asosiy mazmunga o‘tish',
      brandAria: 'ASHRAFOV. — Bosh sahifa',
      primaryNavAria: 'Asosiy navigatsiya',
      langSelectorAria: 'Tilni tanlash',
      menuToggleAria: 'Navigatsiya menyusini ochish yoki yopish',
      navHome: 'BOSH SAHIFA',
      navSocials: 'IJTIMOIY TARMOQLAR',
      navContact: 'ALOQA',
      navSupport: 'QO‘LLAB-QUVVATLASH',
      heroEyebrow: 'RASMIY SHAXSIY SAHIFA',
      heroDescription: 'Amir Ashrafovning rasmiy shaxsiy veb-sayti. Tasdiqlangan platformalar, rasmiy kanallar va aloqa ma’lumotlari.',
      socialsTitle: 'IJTIMOIY TARMOQLAR',
      groupSocialMedia: 'IJTIMOIY TARMOQLAR',
      groupYoutubeStreaming: 'YOUTUBE VA STRIMING',
      groupEntertainmentGaming: 'KO‘NGILOCHAR VA O‘YINLAR',
      ytMain: 'Asosiy',
      ytMusic: 'Musiqa',
      ytGaming: 'O‘yinlar',
      opensNewTab: 'yangi oynada ochiladi',
      contactTitle: 'ALOQA',
      contactPersonalLabel: 'Shaxsiy aloqa',
      contactOpenTelegram: 'Xabar yozish',
      contactBusinessLabel: 'Hamkorlik masalalari',
      contactSendEmail: 'Xat yuborish',
      supportTitle: 'QO‘LLAB-QUVVATLASH',
      supportIntro: 'Agar qilayotgan ishlarim sizga ma’qul bo‘lsa, meni qo‘llab-quvvatlashingiz mumkin. Har qanday qo‘llab-quvvatlash mutlaqo ixtiyoriy bo‘lib, hech qanday majburiyat yuklamaydi.',
      supportExternalPlatform: 'Ixtiyoriy qo‘llab-quvvatlash platformasi',
      cryptoWarning: 'Muhim: USDT mablag‘larini faqat TRON (TRC20) tarmog‘i orqali yuboring.',
      copyButton: 'Manzilni nusxalash',
      copyButtonAria: 'USDT TRON (TRC20) hamyon manzilini nusxalash',
      copiedFeedback: 'Manzil buferga nusxalandi.',
      copyFailedFeedback: 'Avtomatik nusxalab bo‘lmadi. Manzilni qo‘lda nusxalang.',
      footerRights: '© 2026 AMIR ASHRAFOV. Barcha huquqlar himoyalangan.',
      footerNote: 'Rasmiy shaxsiy sahifa — ashrafov.com'
    }
  };

  var currentLang = DEFAULT_LANG;
  var copyFeedbackTimer = null;

  function getSavedLanguage() {
    try {
      var saved = localStorage.getItem(STORAGE_KEY);
      if (saved && SUPPORTED_LANGS.indexOf(saved) !== -1) {
        return saved;
      }
    } catch (e) {}
    return null;
  }

  function detectBrowserLanguage() {
    var candidates = [];
    if (Array.isArray(navigator.languages) && navigator.languages.length > 0) {
      candidates = navigator.languages;
    } else if (navigator.language) {
      candidates = [navigator.language];
    }

    for (var i = 0; i < candidates.length; i++) {
      var primary = String(candidates[i]).toLowerCase().trim().split('-')[0];
      if (SUPPORTED_LANGS.indexOf(primary) !== -1) {
        return primary;
      }
    }
    return DEFAULT_LANG;
  }

  function resolveInitialLanguage() {
    var saved = getSavedLanguage();
    if (saved) {
      return saved;
    }
    return detectBrowserLanguage();
  }

  function saveLanguagePreference(lang) {
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) {}
  }

  function updateDynamicAriaLabels(dict) {
    var externalLinks = document.querySelectorAll('.directory-link, .support-row');
    externalLinks.forEach(function (link) {
      var platform = link.getAttribute('data-platform') || '';
      var ytRole = link.getAttribute('data-yt-role');
      var label = platform;
      if (ytRole && dict[ytRole]) {
        label = platform + ' — ' + dict[ytRole];
      }
      link.setAttribute('aria-label', label + ' (' + dict.opensNewTab + ')');
    });

    var tgContact = document.querySelector('[data-contact-type="telegram"]');
    if (tgContact) {
      tgContact.setAttribute(
        'aria-label',
        'Telegram — ' + dict.contactPersonalLabel + ' (' + dict.opensNewTab + ')'
      );
    }

    var emailContact = document.querySelector('[data-contact-type="email"]');
    if (emailContact) {
      emailContact.setAttribute(
        'aria-label',
        'Email — ' + dict.contactBusinessLabel + ': cooperation@ashrafov.com'
      );
    }
  }

  function applyLanguage(lang) {
    if (SUPPORTED_LANGS.indexOf(lang) === -1) {
      lang = DEFAULT_LANG;
    }
    currentLang = lang;
    var dict = TRANSLATIONS[lang];

    document.documentElement.lang = lang;
    document.documentElement.setAttribute('data-lang', lang);
    document.title = dict.pageTitle;

    var metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', dict.metaDescription);
    }

    var ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) {
      ogTitle.setAttribute('content', dict.pageTitle);
    }

    var ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) {
      ogDesc.setAttribute('content', dict.metaDescription);
    }

    var twDesc = document.querySelector('meta[name="twitter:description"]');
    if (twDesc) {
      twDesc.setAttribute('content', dict.metaDescription);
    }

    var i18nNodes = document.querySelectorAll('[data-i18n]');
    i18nNodes.forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) {
        el.textContent = dict[key];
      }
    });

    var ariaNodes = document.querySelectorAll('[data-i18n-aria]');
    ariaNodes.forEach(function (el) {
      var key = el.getAttribute('data-i18n-aria');
      if (dict[key] !== undefined) {
        el.setAttribute('aria-label', dict[key]);
      }
    });

    updateDynamicAriaLabels(dict);

    var langButtons = document.querySelectorAll('[data-lang-btn]');
    langButtons.forEach(function (btn) {
      var isSelected = btn.getAttribute('data-lang-btn') === lang;
      btn.setAttribute('aria-pressed', isSelected ? 'true' : 'false');
    });

    // Clear transient copy message on language change so stale language text does not remain
    var copyStatus = document.getElementById('copy-status');
    if (copyStatus && copyStatus.textContent) {
      copyStatus.textContent = '';
    }
  }

  function initLanguageSwitcher() {
    var initialLang = resolveInitialLanguage();
    applyLanguage(initialLang);

    var langButtons = document.querySelectorAll('[data-lang-btn]');
    langButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var selected = btn.getAttribute('data-lang-btn');
        if (SUPPORTED_LANGS.indexOf(selected) !== -1) {
          saveLanguagePreference(selected);
          applyLanguage(selected);
        }
      });
    });
  }

  function initMobileNav() {
    var toggle = document.getElementById('menu-toggle');
    var nav = document.getElementById('primary-nav');
    if (!toggle || !nav) return;

    function closeMenu() {
      toggle.setAttribute('aria-expanded', 'false');
      nav.classList.remove('is-open');
    }

    function openMenu() {
      toggle.setAttribute('aria-expanded', 'true');
      nav.classList.add('is-open');
    }

    toggle.addEventListener('click', function () {
      var expanded = toggle.getAttribute('aria-expanded') === 'true';
      if (expanded) {
        closeMenu();
      } else {
        openMenu();
      }
    });

    var navLinks = nav.querySelectorAll('.nav-link');
    navLinks.forEach(function (link) {
      link.addEventListener('click', function () {
        closeMenu();
      });
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        closeMenu();
        toggle.focus();
      }
    });

    document.addEventListener('click', function (event) {
      if (
        toggle.getAttribute('aria-expanded') === 'true' &&
        !nav.contains(event.target) &&
        !toggle.contains(event.target)
      ) {
        closeMenu();
      }
    });
  }

  function fallbackCopyText(text) {
    var textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.top = '-9999px';
    textarea.style.left = '-9999px';
    document.body.appendChild(textarea);
    textarea.select();
    var success = false;
    try {
      success = document.execCommand('copy');
    } catch (e) {
      success = false;
    }
    document.body.removeChild(textarea);
    return success;
  }

  function initClipboard() {
    var copyBtn = document.getElementById('copy-wallet-btn');
    var statusEl = document.getElementById('copy-status');
    if (!copyBtn || !statusEl) return;

    copyBtn.addEventListener('click', function () {
      var address = copyBtn.getAttribute('data-copy-target') || '';
      var dict = TRANSLATIONS[currentLang] || TRANSLATIONS[DEFAULT_LANG];

      function showConfirmation(ok) {
        if (copyFeedbackTimer) {
          clearTimeout(copyFeedbackTimer);
        }
        statusEl.textContent = ok ? dict.copiedFeedback : dict.copyFailedFeedback;
        if (ok) {
          copyBtn.classList.add('is-copied');
        }
        copyFeedbackTimer = setTimeout(function () {
          statusEl.textContent = '';
          copyBtn.classList.remove('is-copied');
        }, 3200);
      }

      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(address).then(
          function () {
            showConfirmation(true);
          },
          function () {
            showConfirmation(fallbackCopyText(address));
          }
        );
      } else {
        showConfirmation(fallbackCopyText(address));
      }
    });
  }

  function initScrollSpyAndReveal() {
    var reveals = document.querySelectorAll('.reveal');
    var sections = document.querySelectorAll('main section[id]');
    var navLinks = document.querySelectorAll('.nav-link');

    if ('IntersectionObserver' in window) {
      var revealObserver = new IntersectionObserver(
        function (entries, observer) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12 }
      );

      reveals.forEach(function (el) {
        revealObserver.observe(el);
      });

      var sectionObserver = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              var id = entry.target.getAttribute('id');
              navLinks.forEach(function (link) {
                var href = link.getAttribute('href');
                if (href === '#' + id) {
                  link.classList.add('is-active');
                } else {
                  link.classList.remove('is-active');
                }
              });
            }
          });
        },
        { rootMargin: '-35% 0px -55% 0px' }
      );

      sections.forEach(function (sec) {
        sectionObserver.observe(sec);
      });
    } else {
      reveals.forEach(function (el) {
        el.classList.add('is-visible');
      });
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    initLanguageSwitcher();
    initMobileNav();
    initClipboard();
    initScrollSpyAndReveal();
  });
})();
