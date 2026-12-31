---
layout: default
title: Free Solitaire, Sudoku and Checkers App
description: >-
  Play Solitaire, Sudoku, Checkers, Tic-Tac-Toe, and Word Search in one free,
  family-friendly app for iPhone and iPad. Works offline, with limited ads.
launch_title: Free Classic Games and Bible Books Apps
launch_description: >-
  Play Solitaire, Sudoku, Chess, Checkers, Mahjong Solitaire and more in one
  free app, and learn the books of the Bible, on iPhone, iPad and Android.
---
{% include launched.html %}
{% if launched %}{% assign count = "seven" %}{% else %}{% assign count = "five" %}{% endif %}

<div class="landing" aria-label="Unashamed Games app landing page">
  <section class="hero" aria-label="Hero section">
    <p class="hero-kicker">{% if launched %}Free on iPhone, iPad and Android{% else %}Coming soon to Android!{% endif %}</p>
    <h1>Classic, family-friendly games in one free app</h1>
    <p class="hero-lede">{% if launched %}Play Solitaire, Sudoku, Chess, Checkers, Mahjong Solitaire, Tic-Tac-Toe, and Word Search on your phone or tablet, even offline.{% else %}Play Solitaire, Sudoku, Checkers, Tic-Tac-Toe, and Word Search on your iPhone or iPad, even offline.{% endif %}</p>
    <div class="hero-actions" aria-label="Download links">
      {% include store-badges.html app=site.data.apps.classic %}
    </div>
  </section>

  {% if launched %}
  <section class="app-feature" aria-labelledby="bible-books-heading">
    <img class="app-icon" src="{{ site.data.apps.bible_books.icon }}" alt="" width="512" height="512" loading="lazy" decoding="async">
    <div>
      <h2 id="bible-books-heading">New: Bible Books</h2>
      <p>Learn all 66 books of the Bible in short, simple games. It is free and works offline, with no ads, accounts, or purchases.</p>
      {% include store-badges.html app=site.data.apps.bible_books %}
      <p><a href="/bible-books">See how Bible Books works</a></p>
    </div>
  </section>
  {% endif %}

  <section aria-labelledby="games-heading">
    <h2 id="games-heading">{{ count | capitalize }} classic games in one app</h2>
    <div class="game-grid" role="list">
      {% comment %} The welcome picture shows five games, so it is left out after launch until there is a new one. {% endcomment %}
      {% unless launched %}
      <article class="game-card" role="listitem">
        <h3>Welcome Screen</h3>
        <p>Jump into any game from a single, clean home screen.</p>
        <img src="/assets/games/welcome.webp" alt="Unashamed Games home screen with a list of five games to choose from" width="840" height="1826" decoding="async">
      </article>
      {% endunless %}
      <article class="game-card" role="listitem">
        <h3><a href="/tic-tac-toe">Tic-Tac-Toe</a></h3>
        <p>Fast rounds and clean visuals that are easy to pick up anytime.</p>
        <img src="/assets/games/tic-tac-toe.webp" alt="Tic-Tac-Toe game in progress against a medium-difficulty AI" width="840" height="1826" loading="lazy" decoding="async">
      </article>
      <article class="game-card" role="listitem">
        <h3><a href="/checkers">Checkers</a></h3>
        <p>Familiar board strategy with captures, kings, and polished controls.</p>
        <img src="/assets/games/checkers.webp" alt="Checkers board mid-game with red and black pieces" width="840" height="1826" loading="lazy" decoding="async">
      </article>
      {% if launched %}
      <article class="game-card" role="listitem">
        <h3><a href="/chess">Chess</a></h3>
        <p>The full rules, against the computer or a friend beside you.</p>
      </article>
      <article class="game-card" role="listitem">
        <h3><a href="/mahjong-solitaire">Mahjong Solitaire</a></h3>
        <p>Match free tiles and clear a pyramid four layers high.</p>
      </article>
      {% endif %}
      <article class="game-card" role="listitem">
        <h3><a href="/solitaire">Solitaire</a></h3>
        <p>Classic Klondike solitaire, built for focus and quick restarts.</p>
        <img src="/assets/games/solitaire.webp" alt="Klondike Solitaire game in progress with a score of 50" width="840" height="1826" loading="lazy" decoding="async">
      </article>
      <article class="game-card" role="listitem">
        <h3><a href="/sudoku">Sudoku</a></h3>
        <p>Fill every row, column, and box without duplicates, at your own pace.</p>
        <img src="/assets/games/sudoku.webp" alt="Medium-difficulty Sudoku puzzle with a number pad below the grid" width="840" height="1826" loading="lazy" decoding="async">
      </article>
      <article class="game-card" role="listitem">
        <h3><a href="/word-search">Word Search</a></h3>
        <p>Find all the hidden words in a relaxing puzzle grid.</p>
        <img src="/assets/games/word-search.webp" alt="Word Search puzzle with four of ten words found and highlighted" width="840" height="1826" loading="lazy" decoding="async">
      </article>
    </div>
  </section>

  <section aria-labelledby="why-heading">
    <h2 id="why-heading">Why play {% if launched %}the Unashamed Games app{% else %}Unashamed Games{% endif %}?</h2>
    <ul>
      <li><strong>Free to play.</strong> All {{ count }} games come in one free download.</li>
      <li><strong>Limited, respectful ads.</strong> Ads are non-personalized, and an optional purchase removes them.</li>
      <li><strong>Offline play.</strong> Keep playing without an internet connection.</li>
      <li><strong>Game Center support.</strong> {% if launched %}On iPhone and iPad, earn achievements and climb the leaderboards.{% else %}Earn achievements and climb the leaderboards.{% endif %}</li>
      <li><strong>Wholesome and family-friendly.</strong> Clean, simple games that families and friends can enjoy together.</li>
    </ul>
  </section>

  <section class="faq" aria-labelledby="faq-heading">
    <h2 id="faq-heading">Common questions</h2>
    <h3>Is Unashamed Games free?</h3>
    <p>Yes. The app is free to download and play. It is supported by limited ads, which you can remove with an optional in-app purchase.</p>
    <h3>Can I play offline?</h3>
    <p>Yes. You can play the games without an internet connection.</p>
    <h3>Which devices does it work on?</h3>
    <p>Unashamed Games works on iPhone and iPad with iOS or iPadOS 17 or later{% if launched %}, and on Android phones and tablets with Android 8.0 or later{% endif %}.{% unless launched %} An Android version is coming soon.{% endunless %}</p>
    <h3>Where can I get help?</h3>
    <p>Visit our <a href="/support">support page</a> or read our <a href="/privacy">privacy policy</a>.</p>
  </section>
</div>
