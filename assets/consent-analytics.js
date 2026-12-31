(function () {
  var measurementId = window.GA_MEASUREMENT_ID;
  var storageKey = "analytics_consent";
  var loaded = false;

  window.dataLayer = window.dataLayer || [];
  function gtag() {
    window.dataLayer.push(arguments);
  }
  window.gtag = gtag;

  function readConsent() {
    try {
      return localStorage.getItem(storageKey);
    } catch (e) {
      return null;
    }
  }

  function saveConsent(value) {
    try {
      localStorage.setItem(storageKey, value);
    } catch (e) {}
  }

  // Google Analytics is only requested after the visitor opts in, so nothing
  // is sent to Google before that.
  function loadAnalytics() {
    window["ga-disable-" + measurementId] = false;

    if (loaded) {
      gtag("consent", "update", { analytics_storage: "granted" });
      return;
    }
    loaded = true;

    gtag("consent", "default", {
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
      analytics_storage: "granted"
    });
    gtag("js", new Date());
    // The privacy policy promises no advertising features on the website.
    gtag("config", measurementId, {
      allow_google_signals: false,
      allow_ad_personalization_signals: false
    });

    var script = document.createElement("script");
    script.async = true;
    script.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(measurementId);
    document.head.appendChild(script);
  }

  function deleteAnalyticsCookies() {
    var labels = location.hostname.split(".");
    document.cookie.split(";").forEach(function (cookie) {
      var name = cookie.split("=")[0].trim();
      if (name !== "_ga" && name.indexOf("_ga_") !== 0) {
        return;
      }
      var expired = name + "=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/";
      document.cookie = expired;
      // The cookie may be set on this host or any parent domain.
      for (var i = 0; i < labels.length; i++) {
        document.cookie = expired + "; domain=" + labels.slice(i).join(".");
      }
    });
  }

  function stopAnalytics() {
    window["ga-disable-" + measurementId] = true;
    if (loaded) {
      gtag("consent", "update", { analytics_storage: "denied" });
    }
    deleteAnalyticsCookies();
  }

  var savedConsent = readConsent();
  if (savedConsent === "granted") {
    loadAnalytics();
  } else {
    // Also clears cookies left by an earlier visit.
    stopAnalytics();
  }

  // A visitor can withdraw consent in another tab, or on a later page before
  // the Back button restores this one. Analytics has to stop here too.
  function stopIfWithdrawn() {
    if (loaded && readConsent() !== "granted") {
      stopAnalytics();
    }
  }

  window.addEventListener("storage", function (event) {
    // The key is null when all site data is cleared.
    if (event.key === storageKey || event.key === null) {
      stopIfWithdrawn();
    }
  });

  window.addEventListener("pageshow", function (event) {
    if (event.persisted) {
      stopIfWithdrawn();
    }
  });

  function setupConsentBanner() {
    var banner = document.getElementById("consent-banner");
    var accept = document.getElementById("consent-accept");
    var decline = document.getElementById("consent-decline");
    var settingsLink = document.getElementById("cookie-settings-link");

    if (!banner || !accept || !decline) {
      return;
    }

    if (savedConsent !== "granted" && savedConsent !== "denied") {
      banner.hidden = false;
    }

    var openedFromSettings = false;

    // Hiding the banner would drop keyboard focus, so move it somewhere useful.
    function closeBanner() {
      var target = openedFromSettings ? settingsLink : document.getElementById("main");
      var hadFocus = banner.contains(document.activeElement);
      banner.hidden = true;
      if (hadFocus && target) {
        target.focus({ preventScroll: !openedFromSettings });
      }
      openedFromSettings = false;
    }

    accept.addEventListener("click", function () {
      saveConsent("granted");
      loadAnalytics();
      closeBanner();
    });

    decline.addEventListener("click", function () {
      saveConsent("denied");
      stopAnalytics();
      closeBanner();
    });

    if (settingsLink) {
      settingsLink.addEventListener("click", function (event) {
        event.preventDefault();
        banner.hidden = false;
        openedFromSettings = true;
        accept.focus();
      });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", setupConsentBanner);
  } else {
    setupConsentBanner();
  }
})();
