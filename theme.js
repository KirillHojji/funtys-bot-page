(function() {
    var THEME_KEY = 'theme';

    function getCookie() {
        try {
            var m = document.cookie.match(/(?:^|;\s*)theme=([^;]*)/);
            if (m && m[1]) return m[1];
        } catch (e) {}
        return null;
    }

    function getSystemTheme() {
        try {
            return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
        } catch (e) {}
        return 'light';
    }

    function getInitialTheme() {
        return getCookie() || getSystemTheme();
    }

    function applyTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);
        var btn = document.getElementById('themeToggle');
        if (!btn) return;
        var dark = theme === 'dark';
        btn.setAttribute('aria-label', dark ? 'Включить светлую тему' : 'Включить тёмную тему');
        var sun = btn.querySelector('.theme-icon-sun');
        var moon = btn.querySelector('.theme-icon-moon');
        if (sun) sun.style.display = dark ? 'none' : '';
        if (moon) moon.style.display = dark ? '' : 'none';
    }

    function saveTheme(theme) {
        try {
            document.cookie = THEME_KEY + '=' + theme + '; path=/; max-age=' + (60 * 60 * 24 * 365) + '; SameSite=Lax';
        } catch (e) {}
    }

    applyTheme(getInitialTheme());

    document.addEventListener('DOMContentLoaded', function() {
        var btn = document.getElementById('themeToggle');
        if (!btn) return;
        btn.addEventListener('click', function() {
            var current = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
            var next = current === 'dark' ? 'light' : 'dark';
            applyTheme(next);
            saveTheme(next);
        });
    });
})();
