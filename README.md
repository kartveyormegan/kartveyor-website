# KartVeyor website

Static website for KartVeyor: the patented multi-crop conveyor cart.

## Pages
- `index.html`: Home (YouTube video, how it runs, sugar beets, crops, recognition)
- `product.html`: KartVeyor advantages, one belt or both, specs
- `story.html`: Founder story and timeline
- `demo.html`: Request a demo / contact form

## Settings
Edit the top of `js/main.js`:
- `YOUTUBE_ID`: the home page video
- `FORM_ENDPOINT`: optional form service URL (e.g. Formspree). If empty, the form opens the visitor's email app.
- `CONTACT_EMAIL`: where demo requests go

## Preview locally
```
python -m http.server 8080
```
Then open http://localhost:8080
