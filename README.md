# DiScience website

A static website: plain HTML, CSS and JavaScript, with nothing to install or build.

## Turn on the contact form (once)

The form emails every message to `hussam.zeeshan@discienceinc.com` through [FormSubmit](https://formsubmit.co).

1. Publish the site.
2. Open the live Contact page and send a test message. It will say the message was not sent. That is expected the first time.
3. Open the activation email from FormSubmit in that inbox (check spam) and click the link.
4. Send a second test and check that it arrives.

If the site moves to another domain, repeat these steps. The form cannot send when `contact.html` is opened by double-clicking; it offers the visitor's own email app instead.

To change the address, replace it in `js/contact.js` and in all the `.html` files.

## Files

| Path | What it is |
|---|---|
| `index.html`, `services.html`, `portfolio.html`, `expertise.html`, `about.html`, `user-guide.html`, `contact.html`, `privacy.html` | Pages |
| `css/style.css` | All styles; brand colours are at the top |
| `js/main.js`, `js/contact.js` | Menu, service picker and cookie choice; contact form |
| `assets/img/` | Images cropped from `discience_images/` |
| `assets/fonts/*.woff` | Plus Jakarta Sans, Source Sans 3 |

No longer used by the pages: `assets/images/`, `assets/fonts/*.woff2`, `css/fonts.css`, `css/pages.css`, `css/animations.css`, `css/responsive.css`, `js/animations.js`, `js/navigation.js`, `js/portfolio.js`, `js/storage.js`, `js/lucide.min.js`.
