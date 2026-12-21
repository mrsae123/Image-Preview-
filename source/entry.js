/* Image Preview — Copyright (c) 2026 silent000 (Emon) — MIT License (the LICENSE file in this package). Official releases come from Emon's own GitHub (mrsae123) and Tavo Hub account. */
// Image Preview — plugin entry script.

// Pulls image/GIF links out of an arbitrary blob of text or HTML, ignoring everything else:
// <img src="...">, Markdown ![alt](url), and bare links ending in a common image extension
// (with an optional ?query string, e.g. Janitor-style "...?width=600"). Order-preserving, deduped.
// Safety: the pasted text is untrusted (it may come straight from a chat message), so scanning is bounded.
// Every pattern has a length limit, so a crafted wall of text cannot make it run for minutes (a "regex
// bomb"), only the first MAX_TEXT characters are read, and at most MAX_URLS links are returned.
// Reads the src="..." / src='...' value from the inside of one <img ...> tag, scanning it once.
function imgSrcFromTag(tag) {
  const n = tag.length;
  const isWs = (c) => c === 32 || c === 9 || c === 10 || c === 13 || c === 12;
  let i = 0;
  while (i < n) {
    while (i < n && (isWs(tag.charCodeAt(i)) || tag[i] === '/')) i++;
    let j = i;
    while (j < n && !isWs(tag.charCodeAt(j)) && tag[j] !== '=' && tag[j] !== '/') j++;
    const name = tag.slice(i, j).toLowerCase();
    i = j;
    while (i < n && isWs(tag.charCodeAt(i))) i++;
    let val = null;
    if (tag[i] === '=') {
      i++;
      while (i < n && isWs(tag.charCodeAt(i))) i++;
      const q = tag[i];
      if (q === '"' || q === "'") {
        const end = tag.indexOf(q, i + 1);
        if (end === -1) { val = tag.slice(i + 1); i = n; } else { val = tag.slice(i + 1, end); i = end + 1; }
      } else {
        let k = i;
        while (k < n && !isWs(tag.charCodeAt(k))) k++;
        val = tag.slice(i, k); i = k;
      }
    }
    if (name === 'src' && val !== null) return val;
    if (i === j && j < n && name === '') i++;                          // safety: always make progress
  }
  return null;
}

const MAX_TEXT = 300000;
const MAX_URLS = 1000;
// A bare link can swallow the bracket or punctuation right after it (e.g. the ")" closing a Markdown image
// "![x](https://…/a.jpg?w=1)"), which listed the same picture twice. Trim those; one linear pass, no regex.
function trimLinkEnd(u) {
  let end = u.length, open = 0, close = 0;
  for (let i = 0; i < end; i++) { const c = u.charCodeAt(i); if (c === 40) open++; else if (c === 41) close++; }
  while (end > 0) {
    const c = u.charCodeAt(end - 1);
    if (c === 41) { if (open >= close) break; close--; }                                         // ")" with no "(" before it
    else if (c !== 93 && c !== 125 && c !== 44 && c !== 46 && c !== 59 && c !== 33) break;      // ] } , . ; !
    end--;
  }
  return end === u.length ? u : u.slice(0, end);
}
function extractImageUrls(text) {
  const src = String(text || '').slice(0, MAX_TEXT);
  const urls = [];
  const seen = new Set();
  const add = (raw) => {
    if (!raw || urls.length >= MAX_URLS) return;
    let u = raw.trim().replace(/&amp;/g, '&');
    if (u.startsWith('//')) u = 'https:' + u;                        // protocol-relative link, common in copied page source
    if (!u || u.length > 2048 || seen.has(u)) return;
    seen.add(u);
    urls.push(u);
  };

  // <img ...> tags: one linear pass (no regex backtracking), each character is looked at once.
  const lower = src.toLowerCase();
  let pos = 0, nextGt = -2;
  while (urls.length < MAX_URLS) {
    const i = lower.indexOf('<img', pos);
    if (i === -1) break;
    const c = src.charCodeAt(i + 4);                                  // must be a real "<img" tag, not "<imgx"
    if (!(c === 32 || c === 9 || c === 10 || c === 13 || c === 12 || c === 47 || c === 62)) { pos = i + 4; continue; }
    if (nextGt < i + 4) nextGt = src.indexOf('>', i + 4);             // reused until passed, so total work stays linear
    if (nextGt === -1) break;                                         // nothing after this point can close a tag
    if (nextGt - i > 4000) { pos = i + 4; continue; }                 // absurdly long "tag": ignore just this marker
    add(imgSrcFromTag(src.slice(i + 4, nextGt)));
    pos = nextGt + 1;
  }

  let m;
  const mdRe = /!\[[^\]]{0,300}\]\(([^)\s]{1,2048})\)/g;
  while ((m = mdRe.exec(src))) add(m[1]);

  // Some hosts keep the file type in the middle of the address (DataCat: ".../ID.webp/<long id>"): that last part belongs to it too,
  // and a shortened copy of an address that is already in the list is never added as a picture of its own.
  const bareRe = /https?:\/\/[^\s"'<>]{1,1500}?\.(?:png|jpe?g|gif|webp|avif|bmp)(?:\/[A-Za-z0-9_-]{16,128})?(?:\?[^\s"'<>]{0,1500})?/gi;
  while ((m = bareRe.exec(src))) {
    const b = trimLinkEnd(m[0]);
    if (urls.some(u => u.length > b.length && u.startsWith(b))) continue;
    add(b);
  }

  return urls;
}

// Words for the two toasts in this file. Tavo's own `tavo.plugin.i18n.t` follows Tavo's language; when the plugin's Language
// setting forces English or Bangla these copies (made from locales/*.json at build time) are used instead.
// If either of these two texts changes in locales/*.json, regenerate this block too.
/*ENTRY_TEXT_BEGIN*/
const ENTRY_TEXT = {"en":{"runtime.panelNotReady":"Image Preview isn't ready yet. Open a chat (with the Standard Renderer on, Legacy Renderer off) and try again.","runtime.extractNone":"No image or GIF links found in that text."},"bn":{"runtime.panelNotReady":"Image Preview এখনও প্রস্তুত নয়। Standard Renderer চালু (Legacy Renderer বন্ধ) রেখে একটি chat খুলে আবার চেষ্টা করুন।","runtime.extractNone":"ওই text-এ কোনো image বা GIF link পাওয়া যায়নি।"}};
/*ENTRY_TEXT_END*/
function entryText(key) {
  try {
    const v = String(tavo.plugin.config.get('uiLanguage') || 'auto');
    if ((v === 'en' || v === 'bn') && ENTRY_TEXT[v] && ENTRY_TEXT[v][key]) return ENTRY_TEXT[v][key];
  } catch {}
  return tavo.plugin.i18n.t(key);
}

// Sends one message to the panel (panel.html's script). The panel marks it as handled; when nobody does (the page is still loading, or
// the panel's page is gone) the person is told, instead of a tap that silently does nothing.
function sendToPanel(name, detail) {
  try {
    const handled = !window.dispatchEvent(new CustomEvent(name, { detail, cancelable: true }));   // false from dispatchEvent = a listener called preventDefault()
    if (!handled) { try { tavo.utils.toast(entryText('runtime.panelNotReady')); } catch {} }
    return handled;
  } catch { return false; }
}

tavo.plugin.onInputAction('extract-images', async () => {
  const text = await tavo.input.get();
  const urls = extractImageUrls(text || '');

  if (!urls.length) {
    try { tavo.utils.toast(entryText('runtime.extractNone')); } catch {}
    return;
  }

  // Hand the found links to the mounted /chat/body/end fragment (panel.html), which shows them
  // as a results gallery and handles pinning — entry.js only finds the links.
  // clearInput: the panel empties the input box itself, but only once the picker has really opened. Clearing it here
  // used to wipe a typed message even when every link turned out unusable, or when the Terms were not agreed to yet.
  sendToPanel('emon-iv-extract-results-v2', { urls, clearInput: true });
});

// The chat's right sidebar can only list buttons, it cannot fold them, so Image Preview keeps ONE row there. It opens the Image Preview
// menu (drawn by panel.html), where every tool lives in groups that open and close and remember how they were left.
tavo.plugin.onSidebarAction('open-menu', async () => {
  sendToPanel('emon-iv-open-menu-v2');
});

// Page view: reads a web page's pictures and words inside Tavo (drawn by panel.html). From the + menu it takes the first link in the
// input box; from the Image Preview menu it opens the recent-pages screen.
tavo.plugin.onInputAction('preview-link', async () => {
  let url = '';
  try {
    const text = String((await tavo.input.get()) || '');
    const m = /https?:\/\/[^\s<>"')\]]{4,2000}/i.exec(text);
    if (m) url = m[0].replace(/[.,;:!?]+$/, '');
  } catch {}
  sendToPanel('emon-iv-web-open-v2', { url });
});
