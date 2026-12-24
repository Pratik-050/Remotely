# Pratik Chandra Pal — Science, Made Clear

A responsive single-page portfolio and coaching enquiry site for an online Physics and Chemistry teacher. Built with React, TypeScript, and Vite.

## Features

- Responsive mobile navigation and accessible page sections
- Course overview for Classes 11–12 Physics and Classes 9–10 Physics + Chemistry
- Teaching approach and editable qualification/experience details
- Education and professional experience summarized from the provided resume
- Persistent light/dark theme toggle that follows the device preference initially
- Contact enquiry form that opens an email draft (no server-side storage)
- Reduced-motion support and keyboard focus styles

## Personalize before publishing

Education and professional details are summarized from the supplied resume. The site intentionally omits the resume’s personal phone number and personal email address. Enquiry drafts are addressed to the separate coaching inbox provided for this site and require the visitor to have an email application configured. Review all resume details for accuracy before publishing; add social links only if you want to publish them.

## Run locally

Use Node.js 20 LTS or 22 LTS. Node.js 21 is not supported by the installed toolchain. The production build has been verified with `npm run build`.

1. Install dependencies with `npm install`.
2. Start the development server with `npm run dev`.
3. Create and type-check a production build with `npm run build`.
4. Preview the production build with `npm run preview`.

If npm reports a missing native optional binding during install, use a supported Node.js version, remove `node_modules` and `package-lock.json`, then run `npm install` again. The current environment's Oxlint native optional binding is missing, so `npm run lint` may require reinstalling dependencies on a supported Node.js version.
