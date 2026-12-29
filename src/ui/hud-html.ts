import { enforce } from '#src/core/enforce';
import { text, variants } from '#src/text';
import { END_CARD_HTML } from '#src/ui/end-card/end-card';
import { REVEAL_HTML } from '#src/ui/reveal/reveal';
import { VERSION_LABEL } from '#src/version';

const SQ_SEP_HTML = '<span class="sq-sep" aria-hidden="true"></span>';

function escapeHtml(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

/** The console's BIOS footer: each line of `console.bios-footer` is a key, a space, then what it does. */
function biosFooterHtml(): string {
  return variants('console.bios-footer')
    .map((line) => {
      const sp = line.indexOf(' ');
      enforce(sp > 0, `console.bios-footer: "${line}" is not "<key> <action>"`);
      return `<b>${escapeHtml(line.slice(0, sp))}</b> ${escapeHtml(line.slice(sp + 1))}`;
    })
    .join(SQ_SEP_HTML);
}

/** Everything the HUD lays over the world. */
export const HUD_HTML = `
      <canvas class="scene" aria-label="Your cursor descending through the software stack"></canvas>
      <header class="bar" data-el="bar">
        <span class="bar-left float" data-el="barLeft"><button type="button" class="hud-catalog" data-el="hudCatalog" aria-label="Card Catalog"><span class="hud-catalog-badge" data-el="hudCatalogBadge" hidden></span></button><button type="button" class="ui-key ui-key--icon help-btn" data-el="helpBtn" aria-label="How to play" aria-haspopup="dialog" aria-expanded="false" aria-controls="title-how">?</button></span>
        <span class="bar-mid"><span class="chip slots float" data-el="slots" aria-label="Round scores"></span><span class="chip hearts float" data-el="hearts" hidden></span></span>
      </header>
      <div class="notice" data-el="notice" role="alert" hidden><span data-el="noticeText"></span><button type="button" class="ui-key ui-key--icon notice-close" data-el="noticeClose" aria-label="Dismiss">×</button></div>
      <section class="title-screen" data-el="titleScreen" aria-label="Nullion" hidden>
        <div class="title-head" data-el="titleHead"></div>
        <div class="title-foot">
          <p class="title-tag" data-el="titleTag"></p>
          <button type="button" class="ui-key ui-key--primary title-start" data-el="titleStart"><span data-el="titleStartText"></span><span class="title-arrow" aria-hidden="true">▾</span></button>
          <button type="button" class="ui-key ui-key--secondary title-how-btn" data-el="titleHowBtn" aria-haspopup="dialog" aria-expanded="false" aria-controls="title-how">${escapeHtml(text('title.how.button'))}</button>
          <div class="build-tag title-build" aria-label="Version">${VERSION_LABEL}</div>
        </div>
      </section>
      <section class="console panel float" data-el="console" aria-label="Prompt">
        <div class="titlebar" data-el="titlebar" aria-hidden="true"><span class="close">x</span></div>
        <div class="watchdog" data-el="watchdogWrap"><div class="watchdog-fill" data-el="watchdog"></div></div>
        <div class="prompt-head"><button type="button" class="src-book" data-el="srcBook" aria-expanded="false" aria-controls="prompt-info" hidden></button><div class="prompt-text"><div class="plain" data-el="plain"></div><div class="prompt-scope" data-el="promptScope" hidden><span class="prompt-chips" data-el="promptChips" hidden></span><p class="prompt-sub" data-el="promptSub" hidden></p><span class="src-badge" data-el="srcBadge" role="group" aria-label="${escapeHtml(text('console.sources.label'))}" hidden></span></div></div></div>
        <div class="prompt-info" id="prompt-info" data-el="promptInfo" data-open="false"><div class="pi-inner"><p class="pi-scope" data-el="piScope"></p></div></div>
        <form class="prompt-line" data-el="form" autocomplete="off">
          <label for="guess" class="caret" data-el="caret">&gt;</label>
          <input id="guess" name="guess" aria-label="Your answer" spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" enterkeyhint="send" placeholder="${escapeHtml(text('console.placeholder'))}" /><kbd class="enter-key" aria-hidden="true">⏎</kbd>
          <span class="wd-secs" data-el="secs" aria-hidden="true"></span>
          <span class="bracket" aria-hidden="true">]</span>
          <button type="submit" class="ok-btn">${escapeHtml(text('console.ok'))}</button>
          <button type="button" class="ui-key ui-key--primary rv-show" data-el="rvShow" hidden aria-label="Show the reveal again">show ▴</button>
          <button type="button" class="ui-key ui-key--primary rv-next" data-el="rvNext">${escapeHtml(text('console.next'))} ▾</button>
        </form>
        <div class="bios-footer" aria-hidden="true">${biosFooterHtml()}</div>
        <output class="feedback" data-el="feedback" aria-live="polite"></output>
${END_CARD_HTML}
        <div class="scroll-hint" data-el="scrollHint" hidden>${variants('console.scroll-hint').map(escapeHtml).join(SQ_SEP_HTML)}</div>
      </section>
${REVEAL_HTML}`;

/** The HUD's `[data-el]` elements, checked when it mounts (src/ui/dom.ts elementsOf). */
export const HUD_ELS = [
  'bar',
  'barLeft',
  'caret',
  'console',
  'feedback',
  'form',
  'hearts',
  'helpBtn',
  'hudCatalog',
  'hudCatalogBadge',
  'notice',
  'noticeClose',
  'noticeText',
  'piScope',
  'plain',
  'promptChips',
  'promptInfo',
  'promptScope',
  'promptSub',
  'scrollHint',
  'secs',
  'slots',
  'srcBadge',
  'srcBook',
  'titleHead',
  'titleHowBtn',
  'titleHowNote',
  'titleRules',
  'titleScreen',
  'titleStart',
  'titleStartText',
  'titleTag',
  'titleTiers',
  'titleTiersHeading',
  'watchdog',
] as const;

export type HudEls = Readonly<Record<(typeof HUD_ELS)[number], HTMLElement>>;
