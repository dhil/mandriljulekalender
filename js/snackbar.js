"use strict";

// Snackbar/notification logic
const Snackbar = (function () {
  let snackbarTimeout = null;
  let updateProgressTimeout = null;
  // Notifications waiting for the current one to disappear.
  const queue = [];
  let snackbar = document.getElementById("snackbar");
  let snackbarProgress = document.getElementById("snackbar-progress");
  const fadeIn = function (target) {
    target.style.opacity = 0.85;
    return;
  };
  const fadeOut = function (target) {
    target.style.opacity = 0;
    return;
  };
  const startProgress = function () {
    snackbarProgress.style.transition = "";
    snackbarProgress.style.width = "100%";
    snackbarProgress.style.opacity = 1;
    return setTimeout(function () {
      snackbarProgress.style.transition = "8s linear";
      snackbarProgress.style.width = "0%";
    }, 10);
  };
  const notify = function (title, text, origin, durationSeconds = 3) {
    if (snackbarTimeout !== null) {
      clearTimeout(snackbarTimeout);
    }
    if (updateProgressTimeout !== null) {
      clearTimeout(updateProgressTimeout);
    }
    fadeIn(snackbar);
    updateProgressTimeout = startProgress();
    let snackbarTitle = document.getElementById("snackbar-title");
    
    if (!title) title = "&nbsp;";
    snackbarTitle.innerHTML = title;

    let snackbarText = document.getElementById("snackbar-text");
    snackbarText.innerHTML = text;

    if (origin) {
      let snackbarOrigin = document.getElementById("snackbar-origin");
      snackbarOrigin.innerHTML = "- " + origin;
    }

    // After `durationSeconds` hide the snackbar
    // Store timeout to cancel it if user is a child and spams the button
    snackbarTimeout = setTimeout(function () {
      fadeOut(snackbar);
      // Show the next queued notification once this one has faded out
      snackbarTimeout = setTimeout(showNext, 500);
    }, durationSeconds * 1000);
    return;
  };
  const showNext = function () {
    snackbarTimeout = null;
    if (queue.length > 0) notify(...queue.shift());
  };
  // Like `notify`, but waits for the current notification (if any) to
  // finish instead of replacing it.
  const enqueue = function (title, text, origin, durationSeconds) {
    if (snackbarTimeout !== null) {
      queue.push([title, text, origin, durationSeconds]);
    } else {
      notify(title, text, origin, durationSeconds);
    }
    return;
  };
  return { notify: notify, enqueue: enqueue };
})();
window.Snackbar = Snackbar;
