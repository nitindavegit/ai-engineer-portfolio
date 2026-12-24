Nitin Dave — Colorful Black-hole Favicon

These files are in frontend/public/favicon/.

Add inside the <head> of frontend/public/index.html:

<link rel="icon" type="image/png" sizes="32x32" href="%PUBLIC_URL%/favicon/favicon-32x32.png" />
<link rel="icon" type="image/png" sizes="16x16" href="%PUBLIC_URL%/favicon/favicon-16x16.png" />
<link rel="shortcut icon" href="%PUBLIC_URL%/favicon/favicon.ico" />
<link rel="apple-touch-icon" sizes="180x180" href="%PUBLIC_URL%/favicon/apple-touch-icon.png" />
<link rel="manifest" href="%PUBLIC_URL%/favicon/site.webmanifest" />
<meta name="theme-color" content="#faf8f6" />

Remove any old favicon links, rebuild, and redeploy.
