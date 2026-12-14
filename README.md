# ShopHub (CSSE4103) - MERN + Redux Toolkit

Pages: Login, Register, Dashboard, Products, Add Product, Edit Product, Cart, Profile, About.

## No sample data
The database starts **empty**. Everything is saved in MongoDB when users use the app.

## Admin and customers
- The admin email is set in `server/index.js` (`ADMIN_EMAIL`, default **admin@shophub.com**).
- Register once with that email (Register page) -> that account is the **admin**.
  The admin can add / edit / delete products and upload product pictures.
- Anybody who registers with another email is a **customer**: can browse, search, use the cart and checkout.

## Run
```bash
cd server
npm install
npm start           # http://localhost:3001   (pictures are saved in server/uploads)

cd client
npm install --legacy-peer-deps
npm start           # http://localhost:3000
```
Database name: **shophub**. Collections: **userinfos**, **products**.

If you see `querySrv ECONNREFUSED`, the two `dns.setServers` lines at the top of `server/index.js` fix it.
To start again from zero: in MongoDB Atlas -> Browse Collections -> drop the `shophub` database
(and delete the files inside `server/uploads`).

## Tests (React Testing Library + vitest)
```bash
cd client
npm test
```

## Where each requirement is
- React UI framework: reactstrap (client/src/Components)
- TextBox, Button, DropDown, Radio, Checkbox, Date, File upload, Navbar + search: ProductForm.js, Products.js, Header.js
- CRUD + server-side processing: server/index.js (`processProduct` validates and calculates finalPrice / inStock; `/checkout` calculates total + VAT and reduces the stock; `onlyAdmin` protects add/edit/delete; multer saves the pictures)
- Collections / data types: server/Models (Text, Number, Boolean, Date)
- Register / login: Register.js, Login.js, server/index.js
- Profile (name, password, profile picture): Profile.jsx, `/updateUserProfile/:email` in server/index.js
- Location-based service: client/src/Components/Location.js (shown on the Dashboard)
- Developers page + references: client/src/Components/About.jsx  (edit the names!)

## Before you submit (checklist)
- [ ] Database has at least **5 users** and **5 products** (the database starts empty: register 5 accounts and add 5 products with pictures)
- [ ] Names / roles / references edited in `client/src/Components/About.jsx` (max 3 students)
- [ ] Prototype made in Figma / Wix and uploaded
- [ ] Project pushed to GitHub (client + server)
- [ ] Project deployed (client + server) and the live link works
- [ ] Screen-capture video recorded (show the website AND the data in MongoDB changing)
- [ ] Signed undertaking (page 1 of the guidelines) printed and given to the teacher

## Push to GitHub
```bash
git init
git add .
git commit -m "ShopHub MERN project"
git branch -M main
git remote add origin https://github.com/<your-user>/<repo>.git
git push -u origin main
```
(or two repositories: one for `client/`, one for `server/`).
Before pushing: change the password in the Atlas connection string and move it to an environment variable (`MONGO_URI`)
so your password is not public.

## Deploy
1. **Database:** MongoDB Atlas -> Network Access -> allow `0.0.0.0/0`.
2. **Server** (Render / Railway): root folder `server`, build `npm install`, start `npm start`.
   Environment variables: `MONGO_URI` = your Atlas string (ending with `/shophub`), `ADMIN_EMAIL` = your admin email.
   Note the public URL, for example `https://shophub-api.onrender.com`.
3. **Client** (Netlify / Vercel / Render static site): root folder `client`, build `npm run build`, publish `build`.
   Before building, replace every `http://localhost:3001` in `client/src` with the server URL
   (VS Code: Ctrl+Shift+H -> Replace All). Add a rewrite rule `/*  ->  /index.html` for React Router.
4. Pictures uploaded on a free host are deleted when the server restarts, so upload them again before the presentation.

## Note
The admin check uses the logged-in email sent in a header (there is no JWT token), which is enough for this
course project but is not real security.
# ShopHub
