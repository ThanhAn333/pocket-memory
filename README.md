# The Next Chapter

The Next Chapter is a mobile-first graduation invitation told in five chapters. The React and TypeScript site builds to static files with Vite.

## Run locally

Use Node.js 24.

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. Each guest types their name on the first screen; the field starts empty, the name is not saved, and the open button stays disabled until a name is entered. Use `npm run build` and `npm run preview` to check the production output.

## Configure the invitation

Edit [src/config/invitation.ts](src/config/invitation.ts).

- Fill in the graduate name, university, degree, year, venue, and full address.
- Set `dateTimeISO` and `endDateTimeISO` to ISO 8601 datetimes with explicit offsets, such as `2030-06-21T09:00:00+07:00`. Set `timeZone` to the IANA time zone for display. Use an end time after the start time to enable the calendar download.
- Set `mapUrl` to a Google Maps link and `rsvpEndpoint` to the RSVP web app URL (see below). A blank map link disables the map button; a blank endpoint keeps the RSVP form's send button disabled.
- Edit `memories` to write the memory notes. Each note has a short English `title` and a Vietnamese `text`. Four notes suit the two-column layout.
- Set `avatarUrl` to a square image in `public/` for the round portrait on the graduate name card. Leave it blank to show a monogram made from the last two words of `graduateName`.
- The background track is the supplied `public/dam-ruc-ro.mp3`. Set `musicUrl` to change or remove it. If the browser blocks playback on load, the page retries on the first click or tap.
- The included [Hứa by JGKiD, with a beat by Lion Riddims](https://soundcloud.com/jgkid/hua) recording is shared under [CC BY-NC-SA](https://creativecommons.org/licenses/by-nc-sa/3.0/).
- Edit `invitationMessage` to customize the closing paragraphs.
- Set `siteUrl` to the production HTTPS URL so the build emits absolute social image metadata and guests share the canonical link. Keep the included preview or change `shareImageUrl`. Shared URLs omit the guest name.

The starter configuration uses placeholders until the event details and personal media are supplied.

## RSVP sheet

The **Mình sẽ đến** button opens a form that sends each reply to a Google Sheet through a Google Apps Script web app. Each reply becomes a row with the time, the guest's name, and an optional message.

1. Create a Google Sheet, then open **Extensions → Apps Script**.
2. Replace the editor contents with [google-apps-script/rsvp.gs](google-apps-script/rsvp.gs) and save.
3. Choose **Deploy → New deployment**, select the **Web app** type, set **Execute as** to *Me* and **Who has access** to *Anyone*, then deploy and authorize the script.
4. Copy the web app URL ending in `/exec` into `rsvpEndpoint` in the invitation configuration.
5. Open the URL in a browser to check it: it should show `{"ok":true,"service":"rsvp"}`. The `RSVP` tab appears with the first reply.

After changing the script, use **Deploy → Manage deployments → Edit → New version** so the same URL serves the new code.

## Project structure

- `src/components/` contains the five chapters, including the layered envelope, the graduate name card, and the memory notes.
- `src/hooks/useMotion.ts` contains the responsive GSAP effects.
- `src/lib/` contains date, calendar, and sharing utilities.
- `src/index.css` contains shared tokens and `src/App.css` contains chapter layouts.
- `public/` contains the botanical artwork, favicon, and social preview.
- `design-system/pocket-memories/MASTER.md` documents the visual system.

## Deploy on Vercel

1. Push the project to a GitHub repository.
2. In Vercel, choose **Add New → Project**, then import the repository using the **Vite** framework preset.
3. Use Node.js 24, the build command `npm run build`, and the output directory `dist`. The project root is the directory containing `package.json`.
4. Set `siteUrl` to the final URL in the invitation configuration and deploy that commit. Open the deployed site and verify the ceremony links and shared preview.

See the [Vercel Vite guide](https://vercel.com/docs/frameworks/frontend/vite).
