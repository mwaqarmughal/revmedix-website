# RevMedix website (free hosting version)

## 1. Make forms email you (free, required)
Both the Contact form and the Careers application form email info@revmedixsolutions.com through Web3Forms.
1. Go to web3forms.com, enter info@revmedixsolutions.com, and copy the access key they email you.
2. In Cloudflare Pages, open your project > Settings > Variables and add `VITE_WEB3FORMS_KEY` = your key, then redeploy.
3. Send a test message from your live Contact page and confirm it arrives. Check spam the first time.

Built in: field validation with clear messages, a hidden spam trap, a minimum-time check, a 30-second resend limit, and friendly errors when the network fails.
Free plan note: Web3Forms does not accept file attachments, so applicants share a resume link instead.

## 2. Deploy on Cloudflare Pages
1. Upload this folder to a GitHub repository (do not upload node_modules or dist).
2. Cloudflare > Workers & Pages > Create > Pages > Connect to Git.
3. Build command: `npm run build`   Output directory: `dist`
4. Add your custom domain in the project's Custom domains tab.

## Add a blog post
Open `src/lib/siteData.js`, find `RESOURCES`, and copy one entry. Change `slug`, `title`, `summary`, `highlights` and `body`. The page, list and URL are created automatically. Also add the new URL to `public/sitemap.xml`.

## Add or edit a job
Edit the `CAREERS` list in `src/lib/siteData.js`.

## Images
The logo is now stored in `public/logo.jpg`. Other photos in `siteData.js` (`IMAGES`) still load from Hostinger's servers. Download them and save them in `public/` before you cancel Hostinger, then change their paths.
