# 🛒 SwiftCart

SwiftCart is a modern and responsive **e-commerce web application** that provides users with a smooth online shopping experience.  
It is built with scalability, performance, and clean UI/UX in mind.

---

## 📌 Features

- ✅ User authentication (Sign up / Login / Logout)  
- ✅ Browse products with categories & filters  
- ✅ Product details page with images, price, and description  
- ✅ Shopping cart management (add, update, remove items)  
- ✅ Checkout process with order summary  
- ✅ Admin dashboard for managing products & orders  
- ✅ Responsive design (mobile-friendly)  

---

## 🛠️ Tech Stack

### Frontend:
- **HTML, SASS**
- **Bootstrap, Tailwind CSS, Flowbite**
- **Angular**

---

## 📂 Project Structure

```
SwiftCart/
├── .editorconfig
├── .gitignore
├── .postcssrc.json
├── .vscode/
│   ├── extensions.json
│   ├── launch.json
│   └── tasks.json
├── angular.json
├── package-lock.json
├── package.json
├── public/
│   └── favicon.ico
├── README.md
├── src/
│   ├── app/
│   │   ├── app.config.server.ts
│   │   ├── app.config.ts
│   │   ├── app.html
│   │   ├── app.routes.server.ts
│   │   ├── app.routes.ts
│   │   ├── app.scss
│   │   ├── app.ts
│   │   ├── Features/
│   │   │   └── Product/
│   │   │       ├── Components/
│   │   │       │   ├── product-card/
│   │   │       │   │   ├── product-card.html
│   │   │       │   │   ├── product-card.scss
│   │   │       │   │   └── product-card.ts
│   │   │       │   ├── product-details/
│   │   │       │   │   ├── product-details.html
│   │   │       │   │   ├── product-details.scss
│   │   │       │   │   └── product-details.ts
│   │   │       │   └── product-list/
│   │   │       │       ├── product-list.html
│   │   │       │       ├── product-list.scss
│   │   │       │       └── product-list.ts
│   │   │       ├── Interfaces/
│   │   │       │   └── product.ts
│   │   │       └── Services/
│   │   │           └── products.ts
│   │   └── Shared/
│   │       └── Services/
│   │           └── flowbite.ts
│   ├── environments/
│   │   ├── environments.prod.ts
│   │   └── environments.ts
│   ├── index.html
│   ├── main.server.ts
│   ├── main.ts
│   ├── server.ts
│   └── styles.scss
├── tsconfig.app.json
├── tsconfig.json
└── tsconfig.spec.json
```
