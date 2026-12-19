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


## Add a blog post without touching any code
1. In GitHub open the folder `src/content/blog`, choose **Add file, Create new file**, and name it like `my-new-post.md`.
2. Paste the post. Copy the top of `mdm-and-therapy-billing.md` to start. The lines between the two `---` marks hold the title, date, summary and cover image.
3. Optional pictures go in `src/assets/blog-images`. Use the same file name in the post, for example `cover: my-cover.png`.
4. Click **Commit changes**. Cloudflare rebuilds in a minute or two. The blog page, the page address, the sitemap, the search tags and the readable text for search engines are all created automatically.

### What you can write inside a post
- `## Heading` and `### Smaller heading`
- Plain paragraphs, `- bullet` lines and `1. numbered` lines
- Tables written with `|` marks
- `![alt text](image-file.png)` then a line like `*caption text*`
- A pain point box, a warning box or a checklist box that starts with `:::pain Title`, `:::warn Title` or `:::checklist Title` and ends with `:::`
- A `## Frequently asked questions` section with each question as a `###` line followed by its answer

## SEO that runs by itself
Every build creates a real page file for every address with its own title, description, share image and structured data, plus `sitemap.xml` and `llms.txt`. After the first deploy submit `https://revmedixsolutions.com/sitemap.xml` in Google Search Console and Bing Webmaster Tools. You do this once.
