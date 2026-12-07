# Redzy. | Personal Portfolio

A cyberpunk-inspired, terminal-themed personal portfolio built with HTML, CSS, Bootstrap 5.3.8, and vanilla JavaScript.

This portfolio showcases my profile, technical skills, projects, achievements, interests, and contact information through an interactive terminal-inspired interface. It features a dark visual theme, neon green accents, glassmorphism elements, and a simulated boot sequence.

## Live Demo

**Portfolio Website:** [https://myportfolioste.netlify.app/]

## Features

- **Interactive Homepage:** A profile card and terminal-style command interface.
- **About Me:** Personal profile, education, and technical skills.
- **Project Archive:** A collection of selected projects and their descriptions.
- **Achievement Archive:** Academic and other achievements.
- **Interests:** Learning interests covering software engineering, web development, database systems, and cybersecurity.
- **Contact Page:** Contact information and a message form powered by Netlify Forms.
- **Terminal Interface:** A client-side terminal that responds to predefined commands.
- **Responsive Design:** Layout designed to work across desktop and mobile devices.

## Pages

| Page | Description |
| --- | --- |
| `index.html` | Homepage featuring a profile card and interactive terminal |
| `about.html` | Personal profile, education, and technical skills |
| `projects.html` | Project Archive and Achievement Archive |
| `interests.html` | Learning interests and technical topics |
| `contact.html` | Contact information and message form |
| `offline.html` | Fallback page for offline access |
| `thank-you.html` | Confirmation page after successful form submission |

## Tech Stack

| Technology | Purpose |
| --- | --- |
| HTML5 | Website structure |
| CSS3 | Custom styling and visual design |
| Bootstrap 5.3.8 | Responsive layout and UI components |
| JavaScript | Interactive features and client-side functionality |
| Netlify | Website hosting and deployment |
| Netlify Forms | Contact form submission and message handling |

## Project Structure

```text
my-portfolio/
├── index.html
├── about.html
├── projects.html
├── interests.html
├── contact.html
├── offline.html
├── thank-you.html
├── css/
│   ├── style.css
│   ├── proj-style.css
│   └── archive.css
├── js/
│   ├── scripts.js
│   ├── contact-form.js
│   └── fab-menu.js
├── images/
├── _redirects
├── service-worker.js
├── manifest.json
├── sitemap.xml
└── robots.txt
```

## Terminal Commands

The interactive terminal supports the following predefined commands:

| Command | Function |
| --- | --- |
| `/help` | Displays available commands |
| `/about` | Opens the About page |
| `/projects` | Opens the Projects page |
| `/interests` | Opens the Interests page |
| `/contact` | Opens the Contact page |
| `/clear` | Clears the terminal output |

The terminal operates entirely on the client side. It does not connect to an external AI service or require an API key.

## Contact Form

The contact form is implemented using Netlify Forms and is available on `contact.html`.

It supports the following fields:

- Full Name
- Email Address
- Subject
- Message

The form includes client-side validation, a honeypot field for spam prevention, and a custom success page.

**Deployment requirement:** Contact form submissions are processed by Netlify Forms. The form will not send messages when the website runs through a local static server or a hosting provider that does not support Netlify Forms.

Email notifications can be configured through the Netlify dashboard under:

`Forms → Contact → Form notifications`

## Deployment

This project is deployed using **Netlify**.

To deploy the website:

1. Connect the GitHub repository to Netlify.
2. Set the build command to empty because the project does not require a build process.
3. Set the publish directory to `.`.
4. Deploy the website.
5. Verify that Netlify detects the `contact` form.
6. Configure email notifications through the Netlify dashboard if required.

No environment variables or API keys are required.

## Local Development

You can run the project locally using Python's built-in HTTP server.

```bash
python -m http.server 8000
```

Then open:

```text
http://localhost:8000/index.html
```

Note that the Netlify contact form will not process submissions in a local development environment.

## License

This project is a personal portfolio developed to showcase my learning journey, projects, and technical skills.