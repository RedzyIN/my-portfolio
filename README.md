# yourname. | Personal Portfolio

A cyberpunk-inspired, terminal-themed portfolio built with plain HTML, CSS
(Bootstrap 5.3.8) and vanilla JavaScript. It keeps the original visual system:
dark background, neon green accents, glassmorphism, the boot sequence and the
terminal command interface.

## Pages

| Page | Purpose |
| --- | --- |
| `index.html` | Homepage: dictionary profile card + interactive terminal |
| `about.html` | Profile, education and technical skills (system specs style) |
| `projects.html` | Project Archive (`#projects`) + Achievement Archive (`#achievements`) |
| `interests.html` | Offline modules: software engineering, web development, database systems, cybersecurity |
| `contact.html` | Contact channels and the transmission console |

## Local preview

Any static server works, for example:

```bash
python -m http.server 8000
```

Then open <http://localhost:8000/index.html>.

The terminal is entirely client-side: it plays the boot sequence and answers
the local commands listed below. It does not call any AI service, so it behaves
the same on a static server and on Netlify.

## Placeholders to fill in

- `[YOUR FULL NAME HERE]` — hero card, about page, metadata, structured data
- `yourname` / `yourname.` — navbar brand, page titles, footer
- `[YOUR EMAIL HERE]` and `mailto:your.email@example.com`
- `[YOUR GITHUB PROFILE HERE]` / `https://github.com/your-username`
- `[YOUR LINKEDIN PROFILE HERE]` / `https://www.linkedin.com/in/your-username`
- `[YOUR LOCATION HERE]`
- `https://your-domain.example` — canonical, Open Graph, sitemap, robots
- Project and achievement cards in `projects.html` (text, links, images)
- `images/placeholder-project.svg` and `images/placeholder-achievement.svg`
  can be replaced by your own images (keep roughly 16:9)

The contact form posts to Netlify Forms (`name="contact"`). It only delivers
messages when the site is deployed on Netlify; see "Contact form" below.

## Structure

```text
├── index.html
├── about.html
├── projects.html
├── interests.html
├── contact.html
├── offline.html
├── thank-you.html
├── css/
│   ├── style.css          # theme tokens, navbar, terminal
│   ├── proj-style.css     # cards, about, interests, contact
│   └── archive.css        # new archive sections and spec lists
├── js/
│   ├── scripts.js         # boot sequence + terminal commands
│   ├── contact-form.js    # Netlify Forms validation and submission
│   └── fab-menu.js        # floating action menu
├── images/
├── _redirects
├── service-worker.js
├── manifest.json
├── sitemap.xml
└── robots.txt
```

## Terminal commands

`/help`, `/about`, `/projects`, `/interests`, `/contact`, `/clear`.

## Contact form (Netlify Forms)

`contact.html` contains a native Netlify Form:

| Field | Field name | Validation |
| --- | --- | --- |
| Full Name | `name` | required, 2-80 characters |
| Email Address | `email` | required, `type="email"`, format checked |
| Subject | `subject` | required, 2-120 characters |
| Message | `message` | required, 10-4000 characters |

- `name="contact"`, `method="POST"`, `data-netlify="true"`
- hidden `form-name` input with value `contact` (needed for JS submissions)
- honeypot input `bot-field` declared with `netlify-honeypot="bot-field"`
- `action="/thank-you.html"` is root-relative, as Netlify requires for a custom
  success page.
- `novalidate` is applied by `js/contact-form.js`, not in the HTML, so the
  `required`/`type`/`minlength` rules still validate when JavaScript is off.
- `js/contact-form.js` validates every field, disables the button while sending,
  posts URL-encoded data to `/` and redirects to `thank-you.html` only after
  Netlify answers with a success status. Without JavaScript the native POST
  still works.

Netlify detects the form during deployment (Forms -> `contact`). A plain static
server cannot accept the POST, so the form shows its error state locally.

### Email notifications

No email address, password or API key is stored in this repository. The
recipient is configured in the Netlify UI:

1. Deploy the site, then open **Forms** in the Netlify dashboard.
2. Confirm the `contact` form is listed (if it is missing, trigger a new deploy
   so Netlify re-runs form detection).
3. Open the form -> **Form notifications** -> **Add notification** ->
   **Email notification**.
4. Enter the recipient address that should receive messages, then save.
5. Submit the form from the live site and check both the Forms inbox and the
   notification email.

## Deploy (Netlify)

1. Connect the repository to Netlify (no build command, publish directory `.`).
2. No environment variables are required; the AI chat function and its API key
   were removed.
3. `_redirects` maps `/about`, `/projects`, `/interests`, `/contact` to the
   matching `.html` files; direct `.html` URLs keep working too.
4. After the first deploy, configure the email notification described above.
