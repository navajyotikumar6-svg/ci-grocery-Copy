CI GROCERY - FREE STATIC GROCERY DELIVERY WEBSITE
=================================================

WHAT IS INCLUDED
- Responsive grocery storefront (mobile + desktop)
- Sample products and categories
- Product search
- Shopping cart with quantity controls
- Checkout form (name, phone, delivery address, payment method, note)
- WhatsApp order message
- Cash on Delivery and UPI order option
- No database or paid software required for this starter version

IMPORTANT: SET YOUR WHATSAPP NUMBER
1. Open config.js in Notepad or a code editor.
2. Find: whatsappNumber: "91XXXXXXXXXX"
3. Replace it with your WhatsApp number including India country code 91.
   Example format: "919876543210" (use your own number; no + or spaces).
4. Save the file.

OPTIONAL UPI ID
- In config.js, add your verified UPI ID in upiId.
- This starter version does NOT collect online UPI payments automatically.
- If customer selects UPI, the order goes to WhatsApp and you can share your verified UPI QR/ID yourself.
- Never ask customers to pay to an unverified UPI ID.

EDIT PRODUCTS AND PRICES
- Open app.js.
- At the top, edit the PRODUCTS list.
- Each product has id, name, category, price, unit, emoji and desc.
- Use a unique id for each product.
- Prices are sample placeholders. Confirm/update all prices before publishing.

TEST ON YOUR COMPUTER
1. Extract the ZIP file.
2. Open the ci_grocery_website folder.
3. Double-click index.html to preview in your browser.
4. Add products to cart and test checkout.
5. WhatsApp ordering will work only after you set your real WhatsApp number.

FREE HOSTING WITH GITHUB PAGES
1. Create/sign in to a GitHub account: https://github.com/
2. Create a new public repository, for example: ci-grocery.
3. Upload these four files: index.html, styles.css, app.js, config.js.
   (README.txt is optional.)
4. In the repository, open Settings -> Pages.
5. Under Build and deployment, choose "Deploy from a branch".
6. Select branch "main" and folder "/ (root)", then Save.
7. Wait for GitHub Pages to publish. Your free website address will look like:
   https://YOUR-USERNAME.github.io/ci-grocery/
8. Open the link on your phone and test the full order flow.

ALTERNATIVE FREE HOSTING: CLOUDFLARE PAGES
1. Visit https://pages.cloudflare.com/
2. Sign in and choose Pages.
3. Connect your GitHub repository and select the ci-grocery repository.
4. For a plain HTML site, leave build command blank and set output directory to / (root).
5. Deploy. Cloudflare will provide a free pages.dev address.

BEFORE GOING LIVE - CHECKLIST
[ ] Replace the WhatsApp number in config.js.
[ ] Update sample product prices, units and descriptions.
[ ] Add/remove products to match actual stock.
[ ] Confirm delivery coverage and delivery charges.
[ ] Test an order on a phone.
[ ] Publish a clear privacy/contact policy if collecting customer details.
[ ] Keep the WhatsApp number and order phone monitored.

LIMITATIONS OF THIS FREE STARTER
- Orders are sent to WhatsApp; there is no automatic admin dashboard.
- Product stock is not synced or reserved.
- No customer accounts, order history, live rider tracking or automated receipts.
- UPI is a customer-selected payment preference only; payment is not processed on the site.
- Hosting is free on the free-tier service, subject to that provider's terms and limits.
