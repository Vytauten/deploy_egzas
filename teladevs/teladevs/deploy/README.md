# Deploying teladev.lt on the Hostinger VPS

The nginx configuration in `nginx/` is the real thing, kept in the repo
rather than only on the server, for the same reason `.env.example` is
committed: otherwise it exists in one person's memory and nowhere else.

Four files, copied to `/etc/nginx/conf.d/`:

| File | What it does |
|---|---|
| `ssl-common.conf` | TLS settings shared by every block, at http level. |
| `teladev.lt.conf` | The site. Port 80 → https, www → apex, and the proxy to Node. |
| `old-domains.conf` | `teladevs.lt` and `teladevs.com` → 301 → `teladev.lt`. |
| `catch-all.conf` | Drops requests with an unrecognised `Host`. |

## Check this before copying anything

```bash
nginx -v
```

The configs use `http2 on;`, which **only exists from nginx 1.25.1**. On
anything older — Ubuntu 22.04 ships 1.18, 24.04 ships 1.24 — nginx refuses to
start on an unknown directive. On an older build, delete the `http2 on;`
lines and append `http2` to the listen directives instead:

```nginx
listen 443 ssl http2;
```

Also remove Ubuntu's stock default site, or `catch-all.conf` collides with it
and nginx will not start:

```bash
rm /etc/nginx/sites-enabled/default
```

Use `certbot certonly`, never `certbot --nginx`. The nginx installer
rewrites the config files it finds, which would undo everything in
`nginx/` the first time a certificate renews.

## Order of operations

The old WordPress portfolio is live on `teladevs.lt` and `teladevs.com`
today. The moment their A records move to the VPS, that site is dark — so
the redirects cannot be switched on early, and the sequence below is not
interchangeable.

**1. Before anything else, save the old URLs.** They are unrecoverable once
WordPress is deleted:

```bash
curl -s https://teladevs.lt/sitemap.xml  > old-urls-lt.xml
curl -s https://teladevs.com/sitemap.xml > old-urls-com.xml
```

Also export Search Console → Pages for both properties. If any old path is
worth keeping alive, it becomes a `map` in `old-domains.conf`; if none is,
the plain domain-level 301 already in there is the whole job.

**2. Pre-issue the certificates for the old domains, by DNS.** This is the
step that makes the cutover instant instead of a visible outage. HTTP-01
cannot work for `teladevs.lt` while WordPress still answers there, but
DNS-01 does not care where the domain points:

```bash
certbot certonly --manual --preferred-challenges dns \
  -d teladevs.lt -d www.teladevs.lt
certbot certonly --manual --preferred-challenges dns \
  -d teladevs.com -d www.teladevs.com
```

Add the `_acme-challenge` TXT records it prints in Hostinger's DNS editor.
Manual DNS-01 does not auto-renew — after the cutover, when the domains
point here, reissue with `--webroot` so renewal becomes unattended:

```bash
certbot certonly --webroot -w /var/www/certbot \
  -d teladevs.lt -d www.teladevs.lt --force-renewal
```

**3. Deploy the site and point `teladev.lt` at it.**

```bash
mkdir -p /var/www/certbot
certbot certonly --webroot -w /var/www/certbot -d teladev.lt -d www.teladev.lt
cp nginx/ssl-common.conf nginx/teladev.lt.conf nginx/catch-all.conf /etc/nginx/conf.d/
nginx -t && systemctl reload nginx
```

Node is started with **`HOSTNAME=teladev.lt`** — see the trap in PRODUCT.md;
a mismatch with the `Host` nginx forwards loops every Lithuanian URL while
`/en` keeps working, which is what makes it hard to spot. `NEXT_PUBLIC_GA_ID`
must be set **before `npm run build`**, not before the restart: it is inlined
into the client bundle at build time.

Verify the new origin fully before touching the old domains.

**4. Cut the old domains over.** Change only the A and AAAA records for
`teladevs.lt` and `teladevs.com` to the VPS IP.

> **Leave the MX records alone.** `info@teladevs.com` has to keep receiving —
> it is printed on the old site and has been handed out. Changing an A record
> does not touch mail, but Hostinger's "point this domain" wizard rewrites
> the whole zone, so edit the records individually rather than using it.

Then:

```bash
cp nginx/old-domains.conf /etc/nginx/conf.d/
nginx -t && systemctl reload nginx
```

**While testing, make it a 302.** A 301 is cached hard and more or less
permanently by browsers; one served at a moment when the destination was
wrong is painful to undo. Change `return 301` to `return 302`, confirm the
hops, then change it back and reload.

## Verifying

```bash
# Each of these should be a single hop to https://teladev.lt/, status 301.
for u in http://teladevs.lt/ https://teladevs.lt/ https://www.teladevs.lt/ \
         http://teladevs.com/ https://teladevs.com/ https://www.teladevs.com/ \
         https://www.teladev.lt/; do
  echo "== $u"
  curl -sSI "$u" | grep -iE '^(HTTP/|location:)'
done

# Path and query survive the redirect.
curl -sSI "https://teladevs.lt/projects?x=1" | grep -i '^location:'
# expect: location: https://teladev.lt/projects?x=1

# The canonical origin answers Lithuanian without looping.
curl -sSI https://teladev.lt/contact | head -1   # expect 200, not 301

# Unknown Host gets nothing.
curl -sSI http://<VPS-IP>/ ; echo "exit $?"      # expect empty reply / 52
```

The loop check matters most: if `https://teladev.lt/contact` answers 301 to
itself, `HOSTNAME` does not match and nothing else is worth checking yet.

## After the cutover

- **Search Console** — add `teladev.lt`, submit `https://teladev.lt/sitemap.xml`,
  and run Change of Address from `teladevs.lt` if that property is verified.
- **Keep the redirects up for as long as the domains are held.** They are the
  only thing connecting anything that still links to the old names.
- **GA4 data retention → 14 months.** Both policies already state 14; the
  console defaults to 2.
- Only then cancel the old WordPress hosting.
