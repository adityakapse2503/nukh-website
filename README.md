# NUKH lead form

## 1. Connect Google Sheets
1. Create a Google Sheet.
2. Open Extensions > Apps Script, replace the code with `google-apps-script/Code.gs`, and save.
3. Click Deploy > New deployment > type "Web app".
4. Set "Execute as" to **Me** and "Who has access" to **Anyone**. Deploy and authorize.
5. Copy the URL ending in `/exec` into `sheetUrl` in `src/config.js`.

After editing the script later, use Deploy > Manage deployments > Edit > New version.

## 2. Run (Node.js 18+)
    npm install
    npm run dev

## 3. Publish
    npm run build
Upload the `dist` folder to Netlify, Vercel or any static host.

## Customise
- Links and numbers: `src/config.js`
- Logo: put `Logo 5.png` in `src/Logo/`
- Colors and font: top of `src/styles.css` (font link in `index.html`)

Note: the /exec URL is visible to anyone using the site, so someone could send junk rows.
