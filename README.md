# Tzen UI

**Learn why. Build better.**

Tzen UI helps people and AI agents make better design decisions. Its React components come with working examples and guidance on when to adapt a default.

## Explore the docs

Run `npm ci`, then `npm run dev`. Open [Introduction](http://127.0.0.1:5196/design) and try correcting an incomplete email address. The focus border shows where you are typing while the message explains what to fix.

## Build and verify

- `npm test` builds the package and documentation and checks the component guides.
- `npm run build` outputs the React package in `dist/` and the documentation site in `preview/`.
- `node recommend.mjs input primary-task narrow email` shows the reasoning behind the input recommendations after a build.

The site provides component guidance in `/components.json`, token definitions in `/tokens.json` and motion guidance in `/motion.json`.

## License

Tzen UI code, tokens, documentation and Design Insights are available under the [MIT License](LICENSE). Third-party materials retain their [original licenses and notices](THIRD_PARTY_NOTICES.txt).
