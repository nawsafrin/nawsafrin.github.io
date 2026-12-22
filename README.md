# Naw Safrin Sattar — personal academic website

Open index.html directly in a browser. No server, build command or dependencies are required.

## Update content
- index.html: biography, affiliations, SCALE Lab research, funded projects, teaching, academic record and contact.
- content.js: add news and publications (newest first); year and research topic controls are automatic.
- styles.css: colors, typography, layouts and mobile styles.
- assets/: research illustration supplied in the lab description.

## Before publishing
Add an approved professional headshot to assets/photos/profile/naw-safrin-sattar.jpg (also supports .jpeg, .png and .webp).
Verify grant statuses, research announcements, paper metadata, and the student poster nomination details before adding further specifics. The VFP amount differs between the lab description and CV, so it is omitted. The original CV contains a residential address and personal telephone number, so it has not been included; prepare a public-safe CV PDF before linking one.

## Deploy to GitHub Pages
1. Create a repository (e.g., USERNAME.github.io for a personal site).
2. Copy all contents of this folder to the repository root.
3. Open Settings > Pages and choose Deploy from a branch, main, root.
4. Open the published URL displayed in the Pages settings.
The website currently remains local and is not published.

Source materials: LabPage.docx; Naw_CV_Aug2026.pdf; Berkeley Lab and Meharry institutional news links shown in the website. The three example faculty sites informed the site structure, not the visual design.

## People, collaborators and gallery
- people.html: current projects, documented student cohort, and former mentees. The student roster was updated from the provided names and grouping.
- collaborators.html: SACS faculty and DOE national lab collaborators. Confirm the named external researchers are still active collaborators.
- gallery.html: filterable event cards and photo enlargement. The three institutional feature photographs reference their original source URLs; these require internet access and source availability. Links to articles remain usable if images cannot load. Obtain permission as needed before reusing or downloading institutional photos for public deployment.
- To add a custom photo, copy an approved picture into assets/photos/profile, students, collaborators, or events. Each folder has a README.txt with the exact filenames. The website automatically displays photos in matching cards when the page is refreshed. Local gallery photos override institutional photos.
- pages.js: mobile navigation, event filtering, photo loading fallback and enlargement.


- External collaborators are listed by national laboratory rather than as individual researchers. Official logo source URLs are set, and approved local logos may be placed in assets/logos/ (see README.txt).
