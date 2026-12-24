# Seun Ade demo website

Five static pages, one stylesheet (`styles.css`), one script (`site.js`). There is no build step: open `index.html` or upload the files to any host. **Every file sits in one folder, with no subfolders**, so upload them all together.

- **Colours and spacing** are the variables at the top of `styles.css`.
- **Header, demo label and footer** are repeated in each page. When porting to a framework, move them into one shared layout.
- **The enquiry form and WhatsApp buttons** are placeholders handled in `site.js`. Nothing is sent or saved. Links such as `contact.html?for=coaching` preselect the enquiry type.
- **Talk posters and the book cover** are HTML and CSS, so their words and colours can be edited without design software.
- **Portraits** get a light green wash from the `.tint` class. Use black and white photos for the same look.
- **Before going live**, change `og:image` in each page to a full web address, because social sites ignore relative ones.
- Photos are free stock from Pexels: portrait 41238148, seated 41238153, workshop 7971355, team 8555016, podcast 9660718. Pexels asks that people in photos are not shown as endorsing a product, so keep the notes that say they are models.
- Archivo is included under the SIL Open Font License (`FONT-LICENSE.txt`).

Demo concept by Em & A Studios. Seun Ade is fictional.
