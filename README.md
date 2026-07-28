# Dealership Website Setup

## 1. Upload to GitHub
Upload every file and folder in this package to the root of your GitHub repository. In GitHub, open **Settings → Pages**, choose **Deploy from a branch**, then select the `main` branch and `/root` folder.

## 2. Change the business information
Open `assets/data.js`. Update the dealership name, phone, email, city, and tagline near the top.

## 3. Update vehicle information
Every vehicle is stored in the `VEHICLES` list inside `assets/data.js`. Replace the placeholder price and mileage:

- `price: null` → for example `price: 23995`
- `mileage: null` → for example `mileage: 48250`

Fill in title status, drivetrain, colors, VIN, description, and features. To add a vehicle, copy one entire vehicle object, paste it after the previous object, and give it a unique `id` and `stock` number.

## 4. Add photos
Put images in `assets/images/`. Update each vehicle's `image` and `gallery` paths in `assets/data.js`. Use lowercase filenames without spaces, such as:

`assets/images/2021-nissan-rogue-front.jpg`

The first gallery image becomes the large main photo. The included photos are placeholders.

## 5. Activate forms
This static site uses Formspree placeholders. Create a Formspree form and replace `YOUR_FORM_ID` in both `contact.html` and `trade-in.html`. You can also replace those forms with a Google Form link.

## 6. Important disclosures
The vehicle detail page includes a general history disclosure. Customize it to match your dealership's actual process and Utah legal requirements. Do not advertise reconstructed/rebuilt vehicles without clearly and accurately disclosing title status where required.

## Main files
- `index.html` — landing page
- `inventory.html` — searchable inventory
- `vehicle.html` — automatically displays the selected vehicle
- `financing.html` — payment estimator
- `trade-in.html` — trade-in form
- `contact.html` — contact form
- `assets/data.js` — dealership and inventory information
- `assets/style.css` — all site styling
- `assets/script.js` — inventory, filters, galleries, and calculator
