# Pratik Chandra Pal — Science, Made Clear

A responsive single-page portfolio and coaching enquiry site for an online Physics and Chemistry teacher. Built with React, TypeScript, and Vite.

## Features

- Responsive mobile navigation and accessible page sections
- Course overview for Classes 11–12 Physics and Classes 9–10 Physics + Chemistry
- Teaching approach and editable qualification/experience details
- Education and professional experience summarized from the provided resume
- Persistent light/dark theme toggle that follows the device preference initially
- Contact enquiry call to action linked to a hosted Google Form
- Reduced-motion support and keyboard focus styles

## Deploy to GitHub Pages

This repository is `Pratik-050/Remotely`. The GitHub Actions workflow builds the static site at the correct `/Remotely/` path and deploys automatically when changes are pushed to `main` (or when manually run from Actions).

One-time setup in GitHub: open **Settings → Pages**, choose **GitHub Actions** as the build and deployment source, then push to `main`. Follow the **Deploy portfolio to GitHub Pages** workflow in the **Actions** tab. The published address will be `https://pratik-050.github.io/Remotely/`.

## Personalize before publishing

Education and professional details are summarized from the supplied resume. The site intentionally omits the resume’s personal phone number and personal email address. The contact call to action uses the configured hosted Google Form. GitHub Pages only hosts static files; it cannot run a private SMTP server or safely store SMTP credentials in client-side code. For direct SMTP delivery, deploy a separate backend or serverless function and point the form to that API. Review all resume details for accuracy before publishing.

## Run locally

Use Node.js 20 LTS or 22 LTS. Node.js 21 is not supported by the installed toolchain. The production build has been verified with `npm run build`.

1. Install dependencies with `npm install`.
2. Start the development server with `npm run dev`.
3. Create and type-check a production build with `npm run build`.
4. Preview the production build with `npm run preview`.

If npm reports a missing native optional binding during install, use a supported Node.js version, remove `node_modules` and `package-lock.json`, then run `npm install` again. The current environment's Oxlint native optional binding is missing, so `npm run lint` may require reinstalling dependencies on a supported Node.js version.
