# Dr. Peter Albair Clinic — website

Static website for **Dr. Peter Albair William**, dental clinic, Sour Dar Al Defaa Al Gawy,
Al Golf, Nasr City, Cairo. Arabic first, English one tap away.

- `index.html` — Arabic (default), `dir="rtl"`
- `en.html` — English, `dir="ltr"`
- `assets/` — styles, scripts, fonts, photographs, clinic promo video

No build step and no external services: open `index.html` from any host, or from disk.
Every path inside the folder is relative, so the whole folder can be moved to another
account, another repository or a domain of its own without editing anything.

## Where the content comes from

- **Service titles and descriptions** — the clinic's printed catalogue, word for word
  (ten services, services 01–08 on pages 1–3, 09–10 on page 4).
- **Credentials, opening hours, address, phone numbers** — catalogue page 1.
- **Welcome line** — the clinic promo video's welcome card.
- **Email address** — given by the clinic's contact (Drpeteralbair@gmail.com).
- **Photographs** — the ten service photographs embedded in the catalogue PDF.
- **Logo** — the clinic's own monogram, from the catalogue.
- **Typefaces** — Lato (Latin) and Cairo (Arabic), the two used in the catalogue,
  served locally from `assets/fonts/` under the SIL Open Font License.
- **Video** — the 52-second clinic promo.

Nothing on the site is invented: no prices, no opening days beyond the catalogue's,
no claims about the two visiting doctors beyond the service category and their names,
which is exactly what the catalogue prints.

## Editing

`src/build.py` regenerates both pages from one content table (`python3 src/build.py`).
It is kept in the project, not in this repository, so the published folder stays a
plain static site.
