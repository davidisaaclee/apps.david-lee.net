# apps.david-lee.net

Marketing pages and privacy policies for my iPhone apps. Plain HTML served by GitHub Pages from the root of `main`, with no build step.

| App | Page | Privacy policy |
|---|---|---|
| Gifts | `/gifts/` | `/gifts/privacy/` |
| Media Library | `/media-library/` | `/media-library/privacy/` |
| Archive Quest | `/archive-quest/` | `/archive-quest/privacy/` |

The privacy policy URLs are used in App Store Connect, so keep them stable. Update a policy, and its date, when an app starts storing or sending something new.

`/gifts/join` is where Gifts' invite links lead. With Gifts installed they open the app instead, through `.well-known/apple-app-site-association` (`?dev=1`: the development build). The invite itself follows the `#`, so it never reaches the server. Links already sent depend on both files: keep them.

To preview: `python3 -m http.server`, then open http://localhost:8000.
