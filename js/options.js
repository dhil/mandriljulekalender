"use strict";
/* global Achievements, Snackbar, Snow */

// Menu and options logic
const Options = (function () {
  const menu = document.getElementById("menu");
  const menuButton = document.getElementById("menuButton");
  let menuOpen = false;
  let showMenu = function () {
    menu.style.width = "auto";
    menuOpen = true;
  };
  let hideMenu = function (event) {
    if (event && event.target === menuButton) return;
    menu.style.width = "0";
    menuOpen = false;
  };
  const toggleMenu = function () {
    if (menuOpen) {
      hideMenu();
    } else {
      showMenu();
    }
  };
  const toggleSnow = function () {
    let toggleSnowOption = document.getElementById("toggleSnowOption");
    if (Snow.isActive()) {
      Snow.stop();
      toggleSnowOption.innerHTML = "Vis Sne";
    } else {
      Snow.start();
      toggleSnowOption.innerHTML = "Skjul Sne";
    }

    Achievements.trackSnowToggle();

    hideMenu();
  };
  const share = function () {
    hideMenu();
    const url = location.origin + location.pathname;
    const shared = Promise.resolve().then(function () {
      if (navigator.share) {
        return navigator.share({ title: document.title, url: url });
      }
      return navigator.clipboard.writeText(url).then(function () {
        Snackbar.notify("Link kopieret!", url, "Mandrillen", 8);
      });
    });
    shared.then(Achievements.trackShareInvoked).catch(function () {
      /* Deling blev annulleret eller er ikke understøttet */
    });
  };
  const showAchievements = function () {
    Achievements.showAchievementsModal();
  };
  return {
    toggleMenu: toggleMenu,
    toggleSnow: toggleSnow,
    hideMenu: hideMenu,
    showMenu: showMenu,
    showAchievements: showAchievements,
    share: share,
  };
})();
window.Options = Options;
