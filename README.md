# eramritpoudel.com.np

Static personal site: plain HTML and CSS, no build step.

## Recommended setup

| Layer | Choice | Why |
|---|---|---|
| Registry | register.com.np (Mercantile) | Only takes nameservers (FQDN). It does not host A/CNAME records. |
| DNS | Cloudflare, free plan | Gives you a real zone to manage A/AAAA/CNAME/TXT records. |
| Hosting | GitHub Pages, repo `AmreetPoudel.github.io` | Free, HTTPS via Let's Encrypt, deploys on `git push`, and the repo itself is public proof of work. |

Alternative: Cloudflare Pages for hosting too (DNS and hosting in one place, preview deploys per branch, apex works with CNAME flattening). Downside: one more account and deploy pipeline to own, and less visible on your GitHub profile. Either is fine for a static site.

## Steps (in this order)

1. Create a public repo named `AmreetPoudel.github.io` and push this folder to `main`.
2. GitHub: profile Settings > Pages > Add a verified domain > `eramritpoudel.com.np`. GitHub shows a TXT record to add (name `_github-pages-challenge-AmreetPoudel`). Keep the page open.
3. Cloudflare: add site `eramritpoudel.com.np` on the Free plan. Note the two nameservers it assigns.
4. register.com.np: log in > ACTIVE DOMAIN > EDIT DNS. Replace the nameservers with the two Cloudflare ones (FQDN only, no IPs). Hostmaster approves it manually, first come first served.
5. Cloudflare DNS: add the records below, all set to **DNS only** (grey cloud) so GitHub can issue the certificate.
6. GitHub: back on the verify page, click Verify. Then repo Settings > Pages: source `main` / root, custom domain `eramritpoudel.com.np` (this repo already has the `CNAME` file).
7. Once the DNS check passes, tick **Enforce HTTPS** (can take up to 24 hours to become available).

## DNS records (Cloudflare)

| Type | Name | Value | Proxy |
|---|---|---|---|
| A | @ | 185.199.108.153 | DNS only |
| A | @ | 185.199.109.153 | DNS only |
| A | @ | 185.199.110.153 | DNS only |
| A | @ | 185.199.111.153 | DNS only |
| AAAA | @ | 2606:50c0:8000::153 | DNS only |
| AAAA | @ | 2606:50c0:8001::153 | DNS only |
| AAAA | @ | 2606:50c0:8002::153 | DNS only |
| AAAA | @ | 2606:50c0:8003::153 | DNS only |
| CNAME | www | amreetpoudel.github.io | DNS only |
| TXT | _github-pages-challenge-AmreetPoudel | value GitHub shows you in step 2 | n/a |

Do not add a wildcard (`*`) record; GitHub warns it enables subdomain takeover.

## Check

```bash
dig +short NS eramritpoudel.com.np        # should show the two Cloudflare nameservers
dig +short A eramritpoudel.com.np         # the four 185.199.x.153 addresses
dig +short CNAME www.eramritpoudel.com.np # amreetpoudel.github.io.
curl -sI https://eramritpoudel.com.np | head -5
```

## Rollback

Unpublish in repo Settings > Pages, or delete the records in Cloudflare. Nameserver changes at the registry need Hostmaster approval again, so leave them on Cloudflare once set.

## Files

- `index.html`: one page with hero, services, production results, projects, how I work, about and contact.
- `style.css`: dark theme by default, light theme if the visitor's system prefers it; responsive down to phones. No external fonts or scripts.
- `favicon.svg`, `CNAME`, `.nojekyll`.

Edit text directly in `index.html`; there is no build step.
