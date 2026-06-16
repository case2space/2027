# CASE2Space 2027 workshop website

Static website for the **1st International Workshop on Software Engineering for Mission-Critical and Autonomous Systems: from Earth to Outer Space (CASE2Space 2027)**, co-located with ICSE 2027.

## Files

```text
.
├── index.html
├── assets/
│   ├── css/style.css
│   └── js/main.js
└── README.md
```

## GitHub Pages deployment

1. Create a GitHub repository, for example `case2space.github.io` or `2027` under an organization.
2. Commit these files to the default branch.
3. In GitHub, open **Settings → Pages**.
4. Select **Deploy from a branch** and choose the branch and root folder.
5. Update any TBD links in `index.html`, especially the submission system URL after ICSE/HotCRP/researchR infrastructure is confirmed.

## Local preview

Open `index.html` directly in a browser, or run:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Suggested updates before publication

- Replace the submission button/link when the HotCRP or researchR page is ready.
- Confirm the exact workshop date with ICSE 2027.
- Replace the tentative program committee with confirmed members and affiliations.
- Add accepted papers and final program once available.
