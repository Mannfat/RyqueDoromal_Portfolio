# OMY Portfolio (Next.js)

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

Edit your content in `data/site.js` (links, email, journey) and `data/portfolio.js` (tech stack, projects).
Page sections are in `app/page.jsx`; styles in `app/globals.css`. Put images in `public/`.
Placeholders in violet dashed text are marked `[like this]` and are editable in the browser while previewing.

## Contact form

The contact form delivers messages to the address in `data/site.js` using FormSubmit.
The first submission requires confirming the address from FormSubmit's verification email.
