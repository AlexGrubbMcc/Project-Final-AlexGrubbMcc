# Man Made Burgers

Alexander Grubb’s final project for GDES 245 Web 1. The site turns an original burger brand from Digital Design Applications II into a fictional restaurant website.

## Pages

- `index.html` is Home. It introduces the brand and puts the spotlight on the Classic Blaze Burger.
- `about.html` is Our Mission. It tells the brand story and includes a three-field demo signup. The browser checks the required fields and shows a message after a valid entry.
- `product.html` is Our Menu. It presents the Classic Blaze Burger for an illustrative price of $9.50. The three tabs switch the product details, the accordion expands the FAQs, and Add to cart updates the total on the page.

All three pages use `css/styles.css`. Its media queries stack the layouts on small screens. About and Product load jQuery 3.7.1 before `js/script.js`, as shown in the instructor’s VS Code walkthrough. Each tab button’s `data-tab` matches the ID of its panel. A question button opens the FAQ answer directly after it.

Open `index.html` in a browser to see the site. You can edit the HTML, CSS, and JavaScript in VS Code. The project has no install or build step. The interactive features load jQuery from its CDN and run in the browser, with no account, order, or payment processing.

## Original work and credits

- Alexander Grubb created the Man Made Burgers identity, menu illustrations, social artwork, and Photoshop layouts. See the [original desktop design](images/original-desktop.webp) and the [original mobile design](images/original-mobile.webp).
- The site uses the supplied stock imagery from the original project. The Classic Blaze photo is Adobe Stock asset #244611436, as marked on the original. The product page uses the original photo and a detail from that same photo.
- The [Final Project walkthrough for VS Code](https://mcckc.instructure.com/courses/29716/modules/items/2520645) informed the navigation list, quantity field, jQuery tabs, and FAQ accordion. [Practice Nine](https://mcckc.instructure.com/courses/29716/assignments/924533) informed the labels, field types, and browser validation in the signup form.
- Codex assisted with translating Alexander’s design into the three web pages and testing the site.
