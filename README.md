# eramritpoudel.com.np

Personal site of Amrit Poudel. Static HTML and CSS, one small script, served by GitHub Pages from `main` at `/`. DNS is on Cloudflare (DNS only, not proxied).

## Layout

| Path | What it is |
|---|---|
| `index.html` | The page. Laid out like a man page: NAME, SYNOPSIS, SERVICES, METHOD, HANDOVER, SUPPORT, SELECTED WORK, SECURITY, CREDENTIALS, CONTACT. |
| `css/site.css` | All styling. Dark by default, light via `prefers-color-scheme`, print styles. |
| `js/site.js` | Progressive enhancement only: local clock, section highlight, keyboard keys (`1`–`8`, `j`/`k`, `g`, `?`). The page works without it. |
| `fonts/` | Archivo and JetBrains Mono, self-hosted, SIL OFL 1.1 (licences included). |
| `.well-known/security.txt` | RFC 9116 security contact. |
| `404.html` | Served by GitHub Pages for missing paths. |
| `CNAME` | Custom domain for GitHub Pages. Do not delete. |
| `.nojekyll` | Stops Jekyll processing, so `.well-known/` is published. |

## Security model

- No third-party requests. Fonts, script and styles all come from this origin.
- No cookies, no storage, no analytics.
- Content-Security-Policy is set with a `<meta>` tag, because GitHub Pages does not allow custom response headers:
  `default-src 'none'; script-src 'self'; style-src 'self'; font-src 'self'; img-src 'self'; connect-src 'none'; manifest-src 'none'; base-uri 'none'; form-action 'none'; upgrade-insecure-requests`
- Known limits of a meta CSP: `frame-ancestors`, `report-uri` and `sandbox` are ignored in `<meta>`. Clickjacking protection and other headers would need a proxy in front (for example Cloudflare proxied mode with Transform Rules) and are not set today.
- No inline scripts or `style=` attributes, so the policy needs no `unsafe-inline`.
- `Referrer-Policy: no-referrer` via `<meta>`.

## Deploy

Any push to `main` publishes within a minute or two (Actions tab, workflow "pages build and deployment").

```bash
git add -A
git commit -m "Describe the change"
git push origin main
```

## Verify after a deploy

```bash
# Site answers over HTTPS and HTTP redirects to it
curl -sI https://eramritpoudel.com.np/ | head -n 5
curl -sI http://eramritpoudel.com.np/ | grep -i '^location'

# security.txt is published
curl -s https://eramritpoudel.com.np/.well-known/security.txt

# DNS still points at GitHub Pages
dig +short eramritpoudel.com.np A        # 185.199.108-111.153
dig +short www.eramritpoudel.com.np CNAME # amreetpoudel.github.io.
```

In a browser, open DevTools > Console on the home page: there should be no CSP violations. DevTools > Network should show only requests to `eramritpoudel.com.np`.

## Rollback

```bash
git log --oneline -5
git revert <bad-commit>   # creates an undo commit, keeps history
git push origin main
```

## Maintenance

- `security.txt` has an `Expires` date of 2027-12-14. Renew it before then.
- Facts on the page must stay true. Update HISTORY, certifications and case files when they change; add nothing that cannot be backed up.
- Fonts came from the Fontsource npm packages `@fontsource-variable/archivo` and `@fontsource-variable/jetbrains-mono` 5.3.1 (latin subset).
