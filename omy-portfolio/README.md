# OMY Portfolio (Next.js)

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

Edit your content in `data/site.js` (links, email, journey) and `data/portfolio.js` (tech stack, projects).
Page sections are in `app/page.jsx`; styles in `app/globals.css`. Put images in `public/`.
Placeholders in violet dashed text are marked `[like this]` and are editable in the browser while previewing.

## Contact form email

The contact form sends messages to the address in `data/site.js` through Gmail SMTP.
Create a Google App Password for the sending Gmail account, then set these environment
variables in Vercel (**Settings → Environment Variables**) and redeploy:

- `GMAIL_USER`: the Gmail account used to send messages (for this portfolio, `Ryque900@gmail.com`)
- `GMAIL_APP_PASSWORD`: that account's Google App Password (not its regular password)

For local development, put these variables in `.env.local`. Never commit the App Password.
