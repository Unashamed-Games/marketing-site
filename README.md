# Unashamed Games Marketing Site

Public marketing and policy site for Unashamed Games.

## Purpose

This site supports:
- App Store privacy and support requirements
- Public brand presence
- App download conversion
- User support and contact routing
- Search discoverability

## Brand Position

Unashamed Games creates wholesome, polished iOS games that are free to play, supported by limited respectful ads, and built with conviction.

## Key Pages

- `/` - Home / app landing page
- `/classic-games/solitaire` and the other games in `classic-games/` - One page per game (`_layouts/game.html`). `redirects/` sends their old addresses here
- `/privacy` - Privacy policy
- `/support` - Support page
- `/terms` - Terms of use, if needed
- `/bible-books/privacy`, `/bible-books/support` - Bible Books policy and support, needed for its store listings
- `/classic-games/`, `/bible-books/`, and the Chess and Mahjong Solitaire pages - Published at launch (`_launch/`)

The site is Home, then a page for each app, then that app's own pages. Before launch, the home page shows `_includes/classic-games.html`. After launch it shows `_includes/home.html`, and the classic games move to `/classic-games/`.

Store IDs for each app live in `_data/apps.yml`.

## Launching

`collections.launch.output` in `_config.yml` is the launch switch. While it is `false`, the pages in `_launch/` are not published and the other pages keep their earlier wording. Text that depends on it uses `{% include launched.html %}` and then `{% if launched %}`, or `launch_title` and `launch_description` in the front matter.

Before merging, so that the stores can review the policies:

- [ ] Set the dates in `privacy.md`, `terms.md` and `bible-books/privacy.md`

Before turning the switch on:

- [ ] Every store listing is live
- [ ] Biblica has confirmed that the home page may quote the NIV, and that the credit line is right (biblica.com/permissions)
- [ ] `app_store_id` for Bible Books is filled in, and its `google_play_id` is final. Until then, its App Store button opens the developer page
- [ ] The pictures in `assets/games/` show the new app, Chess and Mahjong Solitaire have a `shot`, and the welcome picture is back on the classic games page
- [ ] The text about pictures on the Sudoku, Word Search, Checkers, Solitaire and Tic-Tac-Toe pages still matches them
- [ ] Google Play Games is mentioned on the classic games page, if it is set up

Then set `output: true` and check every download link on the live site.

## Brand Implementation Notes

- This site uses the family colors, set at the top of `assets/styles.css`:
  - `ink` `#111111`
  - `flame` `#D7262C`
  - `bone` `#F5F2EC`
  - `stone` `#2A2A2A`
- Typography intent is implemented with an Inter-first local stack for body/UI and a condensed sans fallback stack for headings.
- `wordmark.webp` and `wordmark-black.png` in `assets/brand/` are copies. The originals and the brand guide are kept in a separate private repository, so change them there first. The other files in that folder are made for this site.
- There are no SVG masters yet. When they exist, replace the PNG and WebP references and keep the same class hooks.

## Local Development

Requires Ruby and Bundler.

```sh
bundle install
bundle exec jekyll serve
```

The consent banner and analytics only appear when `JEKYLL_ENV=production` is set.

## Images

- Home page and game page images live in `assets/games/` as 840px-wide WebP files.
- The original captures are kept in the private brand repository, in `source/screenshots/`. Add only the resized copies here.
