// Funtys bot.funtys.ru router
// API-пути -> Flask на сервере; всё остальное -> GitHub Pages.
const ORIGIN_IP = '213.21.250.110';
const ORIGIN_SECRET = '8d9d98007c176a3d438165a45eeb039b';
const GH_PAGES = 'https://kirillhojji.github.io/funtys-bot-page';

const API_PATHS = [
    '/login', '/auth/callback', '/logout', '/account',
    '/dashboard', '/console', '/users', '/groups',
    '/static/',
];

export default {
    async fetch(request) {
        const url = new URL(request.url);
        const path = url.pathname;

        const isApi = API_PATHS.some((p) => path === p || path.startsWith(p));
        if (isApi) {
            const upstream = new URL(path + url.search, `http://${ORIGIN_IP}`);
            const req = new Request(upstream, request);
            req.headers.set('Host', 'bot.funtys.ru');
            req.headers.set('X-Funtys-Origin', ORIGIN_SECRET);
            req.headers.set('X-Forwarded-Proto', 'https');
            const resp = await fetch(req);
            const headers = new Headers(resp.headers);
            headers.set('Access-Control-Allow-Origin', '*');
            return new Response(resp.body, {
                status: resp.status,
                statusText: resp.statusText,
                headers,
            });
        }

        // GitHub Pages: /commands[/] -> /commands/, всё остальное -> /
        let target = '/';
        if (path === '/commands' || path.startsWith('/commands/')) {
            target = '/commands/';
        }
        const pagesUrl = GH_PAGES + target;
        return fetch(pagesUrl + (target.endsWith('/') ? path.slice('/commands'.length).replace(/^\//, '') : ''));
    },
};
