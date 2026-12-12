// NAME: QuickLink
// AUTHOR: wasuwas
// DESCRIPTION: Copy the currently playing Spotify track or episode link in one click from the playback bar.
(async function quickLink() {
  while (!globalThis.Spicetify?.Player || !Spicetify.Platform || !document.body) {
    await new Promise((resolve) => setTimeout(resolve, 300));
  }

  const locale = (
    Spicetify.Locale?.getLocale?.() ||
    navigator.language ||
    "en"
  ).toLowerCase();
  const isJa = locale.startsWith("ja");

  const TEXT = isJa
    ? {
        label: "曲のリンクをコピー",
        noLink: "この曲には共有リンクがありません",
        copyError: "リンクをコピーできませんでした",
        copied: "リンクをコピーしました",
      }
    : {
        label: "Copy song link",
        noLink: "No shareable link for this item",
        copyError: "Failed to copy link",
        copied: "Link copied to clipboard",
      };

  const svg = (paths) =>
    `<svg height="16" width="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`;
  const LINK_ICON = svg(
    '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
  );
  const DONE_ICON = svg('<path d="M20 6 9 17l-5-5"/>');

  // Local files, ads, etc. do not have a shareable Spotify URL.
  function currentLink() {
    const match = /^spotify:(track|episode):([A-Za-z0-9]+)$/.exec(
      Spicetify.Player.data?.item?.uri ?? "",
    );
    return match ? `https://open.spotify.com/${match[1]}/${match[2]}` : null;
  }

  async function copy(text) {
    const clipboard = Spicetify.Platform.ClipboardAPI;
    if (clipboard?.copy) await clipboard.copy(text);
    else await navigator.clipboard.writeText(text);
  }

  const style = document.createElement("style");
  // order: -1 keeps the button on the left edge of the right-side controls regardless of extension load order.
  style.textContent = `
    #spicetify-quicklink {
      order: -1; flex: none; display: inline-flex; align-items: center; justify-content: center;
      width: 32px; height: 32px; padding: 0; border: 0; background: none;
      color: var(--spice-subtext, #b3b3b3); cursor: pointer;
    }
    #spicetify-quicklink:hover, #spicetify-quicklink:focus-visible { color: var(--spice-text, #fff); }
  `;
  document.head.append(style);

  const button = document.createElement("button");
  button.id = "spicetify-quicklink";
  button.type = "button";
  button.title = TEXT.label;
  button.setAttribute("aria-label", TEXT.label);
  button.innerHTML = LINK_ICON;

  let resetTimer;
  button.addEventListener("click", async () => {
    const link = currentLink();
    if (!link) {
      Spicetify.showNotification?.(TEXT.noLink, true);
      return;
    }
    try {
      await copy(link);
    } catch (error) {
      console.error("[QuickLink]", error);
      Spicetify.showNotification?.(TEXT.copyError, true);
      return;
    }
    Spicetify.showNotification?.(TEXT.copied);
    button.innerHTML = DONE_ICON;
    clearTimeout(resetTimer);
    resetTimer = setTimeout(() => {
      button.innerHTML = LINK_ICON;
    }, 1500);
  });

  // Anchor to Spotify's built-in playback bar buttons so mounting stays resilient across UI updates.
  const ANCHORS = [
    "lyrics-button",
    "pip-toggle-button",
    "fullscreen-mode-button",
  ]
    .map((id) => `button[data-testid="${id}"]`)
    .join(", ");

  function mount() {
    const bar = document.querySelector(
      '[data-testid="now-playing-bar"], .Root__now-playing-bar',
    );
    const container =
      bar?.querySelector(ANCHORS)?.parentElement ??
      document.querySelector(
        ".main-nowPlayingBar-right > div, .main-nowPlayingBar-extraControls",
      );
    if (container && button.parentElement !== container) {
      container.prepend(button);
    }
  }

  // Re-mount automatically if Spotify rebuilds the playback bar.
  let scheduled = false;
  new MutationObserver(() => {
    if (scheduled) return;
    scheduled = true;
    setTimeout(() => {
      scheduled = false;
      mount();
    }, 200);
  }).observe(document.body, { childList: true, subtree: true });

  mount();
})();
