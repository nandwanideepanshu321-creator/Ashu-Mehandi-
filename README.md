# Ashu Mehandi Art

Code version of [ashumehandistudio.com](https://ashumehandistudio.com), rebuilt from the Hostinger Website Builder site. Plain HTML, CSS and JavaScript, with no build step.

| Page | File |
|---|---|
| Home | `index.html` |
| Gallery | `gallery/index.html` |
| Services | `services/index.html` |
| Contact | `contact/index.html` |

Styles are in `assets/css/style.css`. The menu and forms are in `assets/js/main.js`.

## Preview on your computer

    python3 -m http.server 8000

Then open http://localhost:8000. Opening the files directly won't load the styles.

## Good to know

- **Forms** open WhatsApp with the visitor's details filled in. The number is set at the top of `assets/js/main.js`.
- **Phone number**: it also appears in the booking, footer and call links of each HTML page, so change it everywhere.
- **Photos and the banner video are not stored here.** The studio's own photos load from the Website Builder's servers (`assets.zyrosite.com`), and the rest from Unsplash and Pexels. Copy the studio's photos into this repository before deleting the Builder site, or they may stop loading.
