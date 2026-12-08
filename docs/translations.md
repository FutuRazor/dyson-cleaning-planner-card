# Translations

The card and editor support `language: auto`, `en`, `de`, `nl`, `fr`, and `cs`. Automatic uses the current Home Assistant user's locale, with English as the fallback. Languages are resolved per card, so different cards can use different languages.

## Adding a language

1. Copy `src/translations/en.js` to a new language file. Keep every message key and translate only its value. Preserve placeholders such as `{name}`, `{selected}`, and `{total}`.
2. Import the dictionary and register its language code in `src/localize.js`.
3. Add the code to configuration validation in `src/shared.js` and its native language name and code (for example `Nederlands [nl]`) to the selector in `src/editor.js`. Update the language-validation message in every dictionary.
4. Add the translation module before `localize` in `scripts/build.mjs` and document the new configuration value. Add the language to the Card language selector in `preview/index.html` so the interactive preview offers it too.
5. Run `npm run check`, then verify the editor, planner, session and Info overlay in both narrow and wide layouts. `tests/languages-browser.mjs` exercises language switching and checks that service payloads remain unchanged (requires Playwright and its Chromium browser; optionally set `BROWSER_CHANNEL=msedge` or `BROWSER_CHANNEL=chrome` to use an installed browser).

English phrases are stable message keys. When adding a UI message, add it to every dictionary and use `t()` for text or `ht()` for HTML. Use placeholders for dynamic values rather than concatenating translated sentences. The unit tests check matching keys and placeholders.

## Keep display text separate from data

- Translate option labels only; keep each option's original `value` and action payload unchanged.
- Do not translate room names, device names, entity IDs or custom titles.
- Card-owned errors use `UiError`; delayed messages can use `uiMessage`. Both retain their key and parameters so a later language change can translate them.
- External integration errors and unknown options remain readable in their original language.
- Never use a translated string to decide robot state, availability or which action to send.
- A language-only change preserves local room drafts and pending requests.

Translations are bundled into the single distribution file. They require no network requests or additional installation files.

## French terminology

French uses Dyson France terminology for cleaning modes (Aspiration et lavage, Aspiration puis lavage), power modes (Auto, Rapide, Silencieux, Boost), and Ne pas déranger. References: [Spot+Scrub AI product information](https://www.dyson.fr/aspirateurs/robots/spot-scrub-ai/noir) and [Dyson troubleshooting](https://www.dyson.fr/support/journey/troubleshooting/586183-01).

These are terminology references, not a complete export of the MyDyson app's translations. Card-specific text is translated for its UI context, with compact action labels where space is limited. Native-speaker feedback is welcome.

## Czech

Choose **Čeština [cs]** in the card editor or **Čeština** under **Appearance & layout → Card language** in the interactive preview. Automatic selection recognizes Czech Home Assistant locales such as `cs-CZ`; `language: cs` overrides the user locale for one card. The bundled dictionary covers all card and editor messages, with matching keys and interpolation placeholders. Room/device names, custom titles and service values keep their original content.
