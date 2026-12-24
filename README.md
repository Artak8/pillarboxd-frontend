# Pillarboxd Frontend
  
Frontend source code of Pillarboxd

## Prerequisites
- **Node.js 24**
- **`npm` 12**
  
An `.env.example` file is provided as a template. Copy it and configure your own environment variables for development and/or production.

You can create either or both of the following files:

- `.env.development`
- `.env.production`

You don't need both files. For example, if you only intend to run the development server, you don't need to configure production environment variables, and vice versa.

> Note: Make sure your environment files are excluded from version control. Only .env.example should be committed.

## Development

Open a terminal in the project's root directory and run:

```bash
npm run dev
```  

To run tests:

```bash
npm run test:run
```

## Production Build

To run the test suite with coverage:

```bash
npm run test:coverage
```

To compile the application:

```bash
npm run build
```  

After a successful build, a dist/ directory is generated containing the compiled production website.

### Preview

You can preview the production build locally by running:

```bash
npm run preview
```  

Alternatively, the contents of dist/ can be deployed to a web server or static hosting provider.

## Tech Stack

- **Language:** JavaScript
- **Framework:** React
- **Build Tool:** Vite
- **Testing:** Vitest
- **Routing:** React Router
- **Styling:** Sass
- **HTTP Client:** Axios
- **Animations:** GSAP