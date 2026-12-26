# CVForge

**Developed by Naimul Islam** (approved preview, version 2.3)

Open index.html in a modern browser. No server, install or internet connection is needed.

Included: ready-made summaries and tech stacks by job, readable one-page fit, Bengali LaTeX (XeLaTeX), Bengali text in PDF (HarfBuzz shaping, Noto Sans Bengali), job-based suggestions for software and other professions, Bangladesh CV sections, fit to one page, exact view, exact-layout and editable LaTeX, skill category editor, input warnings, open PDF to print, preview zoom and fullscreen, saved theme, clear-data option, writing help, role skill suggestions, design controls, drag-and-drop section order, profile photo (visual template), template gallery, landing page and resume dashboard, profile links as addresses or clickable icons (LaTeX shows names; TXT shows addresses), custom sections, A4 page view, HTML and TXT export, local job description keyword matching with tailored copies, LaTeX (.tex) source export (compile with pdfLaTeX or Overleaf), rule-based ATS health check, multiple resume profiles, separate fields per job, project and degree, editor with live preview, 24 templates, section reorder and hide, light and dark theme,
auto-save in this browser, PDF and DOCX export (separate engines, single-column ATS layout), JSON backup and restore.

Not yet included: AI assistant, remaining templates, .

The PDF export uses a standard font that cannot write Bangla; use DOCX for that.
Libraries (in vendor/): jsPDF 2.5.1 for PDF, docx 8.5.0 for DOCX.

## Publish with GitHub Pages
1. Create a public repository and upload everything inside this folder, so index.html is at the top level.
2. Settings > Pages > Deploy from a branch > main, / (root) > Save.
Do not upload your JSON backup: it holds your personal data.

## LaTeX
- English: compile either .tex file with pdfLaTeX.
- Bengali: the download is a ZIP with the .tex file and fonts; compile with XeLaTeX.

## Data and privacy
- Resumes are stored unencrypted in this browser's localStorage. Anyone using the same browser profile can read them.
- The app sends no resume data to a server. Links you click open external sites.
- Exported files and JSON backups contain your personal details. "Clear all data" does not delete downloaded files.
