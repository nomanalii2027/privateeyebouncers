# Private Eye Bouncers — Local WordPress Site

A fully portable, zero-configuration local WordPress development environment with the **Insighteye — Private Security & Investigator** theme.

---

## 🚀 Quick Start

### Start the Site
- **Option 1**: Double-click [`start-site.bat`](file:///c:/Users/Tech%20Hub%20Systems/Documents/Private%20Eye%20Bouncers/start-site.bat)
- **Option 2**: Run `npm start` in your terminal

Your browser will automatically open:
- **Frontend**: [http://localhost:8000](http://localhost:8000)
- **Admin Dashboard**: [http://localhost:8000/wp-admin](http://localhost:8000/wp-admin)

### Stop the Site
- Close the command prompt window or double-click [`stop-site.bat`](file:///c:/Users/Tech%20Hub%20Systems/Documents/Private%20Eye%20Bouncers/stop-site.bat) (or run `npm run stop`).

---

## 🔐 Admin Login Credentials

| Field | Value |
|---|---|
| **URL** | [http://localhost:8000/wp-admin](http://localhost:8000/wp-admin) |
| **Username** | `admin` |
| **Password** | `admin12345` |
| **Email** | `admin@privateeyebouncers.local` |

---

## 🎨 Active Theme & Companion Plugins

- **Theme**: **Insighteye** (Private Security & Investigator Business Theme)
- **Core Plugin**: `insighteye-plugin` (Custom widgets, post types, layout shortcodes)
- **Page Builder**: `elementor` (Drag-and-drop page builder)
- **Forms**: `contact-form-7`
- **Newsletter**: `mailchimp-for-wp`
- **Deployment / Migration**: `all-in-one-wp-migration`

### Demo Content
The theme includes full demo content (pages, services, bouncer & security templates). You can import demo content directly inside **WP-Admin** under **Appearance > Theme Setup / Demo Import**.

---

## 📦 How to Deploy Later (to Live Hosting)

1. In WP-Admin, navigate to **All-in-One WP Migration > Export**.
2. Click **Export To > File** to download your full `.wpress` site package.
3. On your live hosting server (Hostinger, cPanel, SiteGround, etc.):
   - Install a standard WordPress site.
   - Install the **All-in-One WP Migration** plugin.
   - Go to **Import**, upload your file, and click restore.
