# Hemalatha — AI-Powered Software Developer Portfolio

A responsive static portfolio built with semantic HTML5, CSS3 and Vanilla JavaScript.

## Project files

- `index.html` — page structure and portfolio content
- `style.css` — Figma-inspired colors, typography, grid layouts and responsive styles
- `script.js` — project-to-contact prefill and email-based contact form
- `assets/` — image assets exported from the supplied Figma frame

## Important: add the original Figma images

The Figma MCP returned temporary asset URLs, but this runtime could not resolve `www.figma.com` to download the binary files. No temporary URLs are embedded in the website. To preserve the original visuals, export the four image layers from Figma and save them with these exact names:

1. `assets/portrait.png` — Portrait of Hemalatha, AI-Powered Software Developer
2. `assets/codepilot.png` — CodePilot Review dashboard image
3. `assets/vanguard.png` — Vanguard Angular Studio visual
4. `assets/synthetix.png` — Synthetix RAG Engine visual

Use PNG or JPG; if you export JPG, either convert to PNG or update the corresponding `src` in `index.html`. Until added, gradient image placeholders remain visible with a reminder.

## Run locally

1. Open this folder in Visual Studio Code.
2. Open `index.html` in a browser, or install the Live Server extension and choose **Open with Live Server**.
3. Test the page at desktop, tablet and mobile widths.

No npm install or build step is required.

## Contact form behavior

This is a static website. The contact form validates the fields and opens the visitor's default email application with a prefilled email to `hemalathad126@gmail.com`. It does not store submissions on a server. To receive submissions without the visitor's email application, connect a form service or backend before publishing.

## Publish with GitHub and Netlify

1. Create a new GitHub repository.
2. In this folder, run:

   ```bash
   git init
   git add .
   git commit -m "Add responsive Hemalatha portfolio"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
   git push -u origin main
   ```

3. In Netlify, choose **Add new site → Import an existing project**.
4. Connect GitHub and select the repository.
5. For a plain HTML site, leave the build command empty and set the publish directory to `.` (repository root).
6. Deploy. Add a custom domain in Netlify later if needed.
