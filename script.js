(function () {
  'use strict';

  var root = document.documentElement;
  var body = document.body;
  var navToggle = document.querySelector('.nav-toggle');
  var navigation = document.getElementById('primary-navigation');
  var themeToggle = document.querySelector('.theme-toggle');
  var backToTop = document.querySelector('.back-to-top');

  function setTheme(theme) {
    root.dataset.theme = theme;
    try {
      localStorage.setItem('theme', theme);
    } catch (error) {
      // The page still works when browser storage is unavailable.
    }
    var metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'dark' ? '#0b1220' : '#f8fafc');
    }
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', function () {
      setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark');
    });
  }

  if (navToggle && navigation) {
    navToggle.addEventListener('click', function () {
      var expanded = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', String(!expanded));
      body.classList.toggle('nav-open', !expanded);
    });

    navigation.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        navToggle.setAttribute('aria-expanded', 'false');
        body.classList.remove('nav-open');
      });
    });
  }

  if (backToTop) {
    var updateBackToTop = function () {
      backToTop.classList.toggle('is-visible', window.scrollY > 520);
    };

    window.addEventListener('scroll', updateBackToTop, { passive: true });
    updateBackToTop();

    backToTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // Older notes used root-relative /assets paths. GitHub project pages need /cv/assets.
  var baseurl = body ? body.dataset.baseurl || '' : '';
  if (baseurl) {
    document.querySelectorAll('.post-content img[src^="/assets/"], .post-content iframe[src^="/assets/"], .post-content a[href^="/assets/"]').forEach(function (element) {
      var attribute = element.tagName === 'A' ? 'href' : 'src';
      var currentValue = element.getAttribute(attribute);
      if (currentValue && currentValue.indexOf(baseurl + '/assets/') !== 0) {
        element.setAttribute(attribute, baseurl + currentValue);
      }
    });
  }

  var searchInput = document.getElementById('post-search');
  var postCards = Array.prototype.slice.call(document.querySelectorAll('[data-post-card]'));
  var noResults = document.getElementById('no-results');
  var resultCount = document.getElementById('result-count');

  if (searchInput && postCards.length) {
    var filterPosts = function () {
      var query = searchInput.value.trim().toLocaleLowerCase('ko-KR');
      var visibleCount = 0;

      postCards.forEach(function (card) {
        var searchableText = (card.dataset.search || card.textContent || '').toLocaleLowerCase('ko-KR');
        var isVisible = !query || searchableText.indexOf(query) !== -1;
        card.hidden = !isVisible;
        if (isVisible) visibleCount += 1;
      });

      if (noResults) noResults.hidden = visibleCount !== 0;
      if (resultCount) resultCount.textContent = visibleCount + '개의 글';
    };

    searchInput.addEventListener('input', filterPosts);
    filterPosts();
  }

  // Ensure decorative transitions do not hide content when JavaScript is disabled or interrupted.
  if ('IntersectionObserver' in window) {
    var revealItems = document.querySelectorAll('[data-reveal]');
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });

    revealItems.forEach(function (item) {
      observer.observe(item);
    });
  } else {
    document.querySelectorAll('[data-reveal]').forEach(function (item) {
      item.classList.add('is-revealed');
    });
  }
}());
