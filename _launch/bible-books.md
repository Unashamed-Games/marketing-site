---
layout: default
title: Bible Books, a Free App to Learn All 66 Books
permalink: /bible-books/
section: bible_books
description: >-
  Learn the 66 books of the Bible in short, simple games on iPhone, iPad and
  Android. Free and offline, with no ads, accounts, or purchases.
app: bible_books
landing: true
image:
  path: /assets/bible-books/social-card.png
  width: 1200
  height: 630
  alt: Bible Books. Learn all 66, game by game.
seo:
  type: WebPage
---
{% assign app = site.data.apps.bible_books %}
<div class="landing">
  <section class="hero" aria-labelledby="app-heading">
    <img class="app-icon" src="{{ app.icon_small }}" alt="" width="224" height="224" decoding="async">
    <p class="hero-kicker">Free on iPhone, iPad and Android</p>
    <h1 id="app-heading" class="hero-title-long">Learn all 66 books of the Bible, game by game</h1>
    <p class="hero-lede hero-lede-wide">Learn their order, where each one belongs, and what each is about. A few books at a time, in short games for all ages.</p>
    <div class="hero-actions">
      {% include store-badges.html app=app %}
    </div>
  </section>

  <section aria-labelledby="games-heading">
    <h2 id="games-heading">Three games to start with</h2>
    <ul>
      <li><strong>Ordering:</strong> put books in Bible order.</li>
      <li><strong>Categories:</strong> sort books into groups such as Law, Gospels, and Paul's Letters.</li>
      <li><strong>Matching:</strong> match each book to its description.</li>
    </ul>
    <div class="shot-row">
      <figure class="game-shot">
        <img src="/assets/bible-books/home.webp" alt="Bible Books home screen, with buttons to play Ordering, Categories and Matching and a count of books learned" width="840" height="1493" decoding="async">
        <figcaption>The app suggests what to play next.</figcaption>
      </figure>
      <figure class="game-shot">
        <img src="/assets/bible-books/ordering.webp" alt="Ordering game asking where 2 Corinthians goes, with four open places" width="840" height="1493" loading="lazy" decoding="async">
        <figcaption>Ordering: find the right place for each book.</figcaption>
      </figure>
      <figure class="game-shot">
        <img src="/assets/bible-books/categories.webp" alt="Categories game asking where Galatians belongs, with four New Testament groups to choose from" width="840" height="1493" loading="lazy" decoding="async">
        <figcaption>Categories: learn which books belong together.</figcaption>
      </figure>
    </div>
  </section>

  <section aria-labelledby="memory-heading">
    <h2 id="memory-heading">Then name them from memory</h2>
    <p>Once you know a book in all three games, try typing its name without any choices on screen. When you have learned a whole group, such as the Gospels, name its books in <strong>Beat the clock</strong>.</p>
    <p>After each question in the learning games, a short card shows what the book is about, its themes, who traditionally wrote it, and a key verse to look up. Books you miss come back later for review.</p>
  </section>

  <section aria-labelledby="why-heading">
    <h2 id="why-heading">Made for home, youth groups, and Sunday school</h2>
    <ul>
      <li><strong>Completely free.</strong> No ads, accounts, or purchases.</li>
      <li><strong>Private.</strong> The app collects no data. Your progress stays on your device, and in your phone's own backup if you use one.</li>
      <li><strong>Works offline.</strong> No internet connection is needed to play.</li>
      <li><strong>Easy to use.</strong> Everything works by tapping and typing, with no dragging.</li>
    </ul>
  </section>

  <section class="faq" aria-labelledby="faq-heading">
    <h2 id="faq-heading">Common questions</h2>
    <h3>Which books are included?</h3>
    <p>The 66 books of the Protestant Bible. The app is in English and does not include the Bible text.</p>
    <h3>Which devices does it work on?</h3>
    <p>iPhone and iPad with iOS or iPadOS 17 or later, and Android phones and tablets with Android 8.0 or later.</p>
    <h3>Where can I get help?</h3>
    <p>Visit <a href="/bible-books/support">Bible Books support</a> or read the <a href="/bible-books/privacy">Bible Books privacy policy</a>.</p>
  </section>
</div>
