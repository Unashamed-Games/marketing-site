Claude wrote or updated this file from the sources that it names. Where it says that a thing is absent, closed or not set, it speaks of those sources alone.

## system

- Purpose: README.md:3 calls it a "Public marketing and policy site for Unashamed Games". README.md:7-12 lists App Store privacy and support requirements, brand presence, app downloads, support contact and search discoverability.
- Address: unashamedgames.com (CNAME:1, _config.yml:7).
- Parts:
  - Markdown pages: index.md, privacy.md, support.md, terms.md.
  - One layout: _layouts/default.html.
  - A stylesheet, assets/styles.css, and a browser script for analytics consent, assets/consent-analytics.js.
  - Images under assets/, and the root files CNAME, app-ads.txt, robots.txt, favicon.ico and logo.png.
- How it is built: Jekyll. Gemfile:3-5 takes the `github-pages` and `webrick` gems from rubygems.org, to match "the versions GitHub Pages builds with". _config.yml:14-16 turns on `jekyll-seo-tag` and `jekyll-sitemap`.
- Whom it trusts:
  - The owner says that it trusts Google Analytics, Cloudflare, and GitHub Pages and RubyGems.
  - Google Analytics: assets/consent-analytics.js:50-53 adds a script from www.googletagmanager.com to the page, so that script runs in the site's pages.
  - Cloudflare: privacy.md:103 says that the website is delivered through Cloudflare, which processes technical data such as IP addresses, and that Cloudflare's web analytics runs regardless of the Google Analytics choice.
  - GitHub Pages and RubyGems: Gemfile:1-5, as above.
- Who may push to the repository, or change the GitHub Pages, DNS or Cloudflare settings: not found in README.md, _config.yml, CNAME, Gemfile.

## adversaries

- The owner says that anyone on the internet, search engine crawlers, and visitors through Cloudflare can reach the deployed system.
- Anyone on the internet, with no account. Entry points:
  - `/` (index.md), `/privacy` (privacy.md:4), `/support` (support.md:4), `/terms` (terms.md:4).
  - `/sitemap.xml` (named in robots.txt:3), robots.txt, app-ads.txt, and files under assets/ other than assets/screenshots/, which _config.yml:37 excludes.
- Someone who controls what the consent script reads in a visitor's browser: the localStorage value `analytics_consent` (assets/consent-analytics.js:3, 12-18), cookie names (58-60), the host name (57), and the page global `GA_MEASUREMENT_ID` (2).
- Someone who controls a party that the site trusts: the Google tag script (assets/consent-analytics.js:52), Cloudflare (privacy.md:103), or a gem used in the build (Gemfile:1-5).
- Someone who can change this repository: the pages, layout, script, CNAME and app-ads.txt come from it.

## assets

Where code enforces each trust boundary:

- Visitor's consent before Google Analytics: assets/consent-analytics.js:80-86 loads analytics at page load if the stored value is `granted`, and otherwise stops it; 123-127 loads it on "Accept analytics"; 129-133 stops it on "Decline"; 90-107 stops it when consent is withdrawn in another tab or before a page is restored.
- Consent settings sent to Google: assets/consent-analytics.js:37-48 denies ad storage, ad user data and ad personalization, and turns off Google signals.
- Production build against local build: _layouts/default.html:10, 39 and 43 include the analytics script, the settings link and the banner if `jekyll.environment` is "production" and an analytics ID is set.
- Published against repository-only files: _config.yml:31-37 excludes README.md, Gemfile, Gemfile.lock, vendor/, node_modules/ and assets/screenshots/.
- Link to the App Store: index.md:18-19 opens a new tab with `noopener noreferrer`.

This system's own data, credentials and duties:

- Integrity of the pages and of the App Store link [index.md:17]
- Integrity of the privacy policy and terms [privacy.md:9, terms.md:9]
- Control of the site's domain name [CNAME:1]
- Visitors' analytics choice [assets/consent-analytics.js:3]
- Duty not to load Google Analytics unless the visitor accepts [privacy.md:99]
- Duty to stop Google Analytics and delete its cookies on a later decline [privacy.md:101]
- Duty not to enable advertising features or ad personalization on the website [privacy.md:99]
- Integrity of the ad seller declaration [app-ads.txt:1]
- Published contact addresses for support, privacy and terms [support.md:12, privacy.md:157, terms.md:64]

## out-of-scope

What follows reports the repository's own statements and exempts nothing from the audit.

- README.md:50 and assets/screenshots/README.md:52 say that assets/screenshots/ is not published.
- README.md:45 says that the consent banner and analytics appear only when `JEKYLL_ENV=production` is set.
- privacy.md:103 concedes that Cloudflare's web analytics runs regardless of the Google Analytics choice.
- privacy.md:133 concedes that "no method of transmission or storage is completely secure".
- terms.md:35 does not guarantee uninterrupted or error-free service.
- terms.md:21-25 asks users not to disrupt the services, attempt unauthorized access, or use them for harmful activity.

## production

README.md:3 calls the site "Public", and privacy.md:103 says "Our website is delivered through Cloudflare".

- `_layouts/`: default.html, the layout that index.md, privacy.md, support.md and terms.md name.
- `assets/`: styles.css, consent-analytics.js, the App Store badge, brand images (brand/), home page images (games/), and original captures (screenshots/), which README.md:50 says are not published.
- Root files: the four pages, the Jekyll configuration, Gemfile, CNAME, robots.txt, app-ads.txt, icons and README.md.

## facts

- Languages: Markdown, HTML with Liquid templates, CSS, JavaScript, YAML and a Ruby Gemfile.
- Escaping:
  - _layouts/default.html:12 writes `site.google_analytics_id` into an inline script string with no escaping filter. The value comes from _config.yml:18.
  - _layouts/default.html:24 writes the page content with no escaping filter. The content comes from the repository's pages.
  - assets/consent-analytics.js:52 passes the measurement ID through `encodeURIComponent` before it goes into the script address.
- Serialization: the consent choice is stored as the plain string `granted` or `denied` (assets/consent-analytics.js:124, 130).
- Sessions: login or session handling: not found in _layouts/default.html, assets/consent-analytics.js, index.md, privacy.md, support.md, terms.md.
- Cookies: assets/consent-analytics.js:56-70 expires cookies named `_ga` or starting with `_ga_`, on the host and its parent domains.
- Defaults that change exposure:
  - _config.yml:18 sets an analytics ID, so a production build includes the analytics code.
  - With no stored choice, assets/consent-analytics.js:83-86 stops analytics and 119-121 shows the banner.
  - If storage cannot be written, assets/consent-analytics.js:20-24 ignores the error, so the choice is not kept.
  - Gem version constraints: not found in Gemfile.
  - Integrity hash for the Google tag script: not found in assets/consent-analytics.js.
  - Removal of the Google tag script element after consent is withdrawn: not found in assets/consent-analytics.js.
  - Content-Security-Policy or anti-framing setting: not found in _layouts/default.html, _config.yml.
- Routes: permalinks in privacy.md:4, support.md:4 and terms.md:4; index.md; the sitemap plugin in _config.yml:16.
- Permission checks: a server-side permission check: not found in _layouts/default.html, _config.yml, assets/consent-analytics.js. The consent checks at assets/consent-analytics.js:81, 91 and 119 run in the visitor's browser.
- Not read: some files whose names mark secrets; assets/styles.css was searched for outside addresses and not read in full; the images and the two .rtf files under assets/screenshots/iPhone/; the GitHub Pages, DNS and Cloudflare settings, which are outside this repository.
