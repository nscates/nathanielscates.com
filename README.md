# nathanielscates.com

Static artist site: plain HTML/CSS/JS, hosted free on GitHub Pages.

## What's here

| File | What it is |
|---|---|
| `index.html` | Home: hero, latest release, upcoming release, mailing list |
| `music.html` | All songs, plus the Spotify artist player |
| `songs/*.html` | One page per song with its story |
| `about.html` | Bio and portrait |
| `connect.html` | Mailing list, social links, email |
| `js/site.js` | **Settings block at the top:** social links and the mailing-list form address |
| `css/style.css` | All styling |
| `CNAME` | Tells GitHub Pages to answer for nathanielscates.com |

## Quick edits

- **Social links** (YouTube, Instagram, Facebook, Apple Music): fill them in at the top of `js/site.js`. Empty links stay hidden.
- **Song players:** on each song page, find `data-spotify=""` and paste the song's Spotify share link between the quotes (Spotify → song → Share → Copy Song Link). Empty shows the artist player. The home page's "Latest release" player works the same way.
- **Song stories:** the Away and Thunder and Light pages have a dashed placeholder box. Replace it with `<p>Your story...</p>`.
- **Mailing list:** once you pick a service, paste its form action URL into `signupAction` in `js/site.js`.

## Publishing

1. Create a new public repo on GitHub (e.g. `nathanielscates.com`) and upload everything in this folder, keeping the folder structure.
2. Repo **Settings → Pages**: Source = "Deploy from a branch", branch `main`, folder `/ (root)`. Save.
3. Same page, **Custom domain**: `nathanielscates.com`. Save.
4. In **GoDaddy → My Products → nathanielscates.com → DNS**:
   - Remove any existing `A` record for `@` (often a "Parked" record) and turn off any domain forwarding.
   - Add four `A` records, Name `@`, pointing to:
     `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - Set the `CNAME` record for `www` to `YOURGITHUBUSERNAME.github.io`
5. Wait for DNS to update (often under an hour, sometimes up to 24), then tick **Enforce HTTPS** on the Pages settings screen.
