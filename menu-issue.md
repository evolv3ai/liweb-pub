# Menu Navigation Issue - Handoff Document

## Problem Summary

Dropdown menu parent links (Services, Products, Our Clients) cannot be clicked to navigate to their landing pages on desktop. Bootstrap's `data-bs-toggle="dropdown"` intercepts the click and toggles the dropdown instead.

## Affected Pages

Landing pages that are unreachable via navigation:
- `services.html`
- `products.html`
- `our-clients.html`

(Note: `about.html` works because the dropdown includes an "About Us" link)

## Current HTML Structure

```html
<div class="nav-item dropdown">
    <a href="products.html" class="nav-link dropdown-toggle" data-bs-toggle="dropdown">Products</a>
    <div class="dropdown-menu border-0 m-0">
        <a href="products.html" class="dropdown-item d-lg-none">Our Products</a>  <!-- MOBILE ONLY -->
        <a href="products/carpet-resilient.html" class="dropdown-item">Carpet & Resilient</a>
        <!-- etc -->
    </div>
</div>
```

## What Works

**Mobile:** Adding a `d-lg-none` link inside the dropdown (e.g., "Our Products") allows mobile users to reach the landing page. This has been implemented for Products in `index.html`.

## What Doesn't Work (Desktop)

Clicking "Products" on desktop should navigate to `products.html`, but instead it toggles the dropdown open/closed.

## Desired Behavior

| Viewport | Hover | Click |
|----------|-------|-------|
| Desktop (>=992px) | Shows dropdown | Navigates to landing page |
| Mobile (<992px) | N/A | Toggles dropdown (use "Our Products" link inside) |

## CSS Already Configured

The template CSS (`master.css` lines 284-298) already has hover-based dropdowns for desktop:

```css
.navbar .nav-item .dropdown-menu {
    display: block;
    visibility: hidden;
    /* ... */
}

.navbar .nav-item:hover .dropdown-menu {
    visibility: visible;
    /* ... */
}
```

So on desktop, hovering shows the dropdown. The issue is purely the click behavior.

## Attempted Solutions (All Failed)

### 1. jQuery click handler
```javascript
$('.navbar .nav-link.dropdown-toggle').on('click', function (e) {
    if ($(window).width() >= 992) {
        window.location.href = $(this).attr('href');
    }
});
```
**Result:** Bootstrap's handler runs first/instead.

### 2. stopImmediatePropagation
```javascript
$('.navbar .nav-link.dropdown-toggle').on('click', function (e) {
    if ($(window).width() >= 992) {
        e.preventDefault();
        e.stopImmediatePropagation();
        window.location.href = $(this).attr('href');
    }
});
```
**Result:** Bootstrap still intercepts.

### 3. Capture phase on elements
```javascript
document.querySelectorAll('.navbar .nav-link.dropdown-toggle').forEach(function(link) {
    link.addEventListener('click', function(e) {
        if (window.innerWidth >= 992) {
            e.preventDefault();
            e.stopPropagation();
            window.location.href = this.getAttribute('href');
        }
    }, true); // capture phase
});
```
**Result:** Bootstrap still intercepts.

### 4. Remove data-bs-toggle attribute on desktop
```javascript
if (window.innerWidth >= 992) {
    document.querySelectorAll('.navbar .nav-link.dropdown-toggle').forEach(function(link) {
        link.removeAttribute('data-bs-toggle');
    });
}
```
**Result:** Bootstrap already initialized before this runs.

### 5. Dispose Bootstrap dropdown instances
```javascript
if (window.innerWidth >= 992) {
    document.querySelectorAll('.navbar .nav-link.dropdown-toggle').forEach(function(link) {
        var dropdown = bootstrap.Dropdown.getInstance(link);
        if (dropdown) dropdown.dispose();
        link.removeAttribute('data-bs-toggle');
    });
}
```
**Result:** Instances may not exist yet / still doesn't work.

### 6. Document-level capture phase (current state in master.js)
```javascript
document.addEventListener('click', function(e) {
    if (window.innerWidth >= 992) {
        var link = e.target.closest('.navbar .nav-link.dropdown-toggle');
        if (link && link.getAttribute('href')) {
            e.stopPropagation();
            e.preventDefault();
            window.location.href = link.getAttribute('href');
        }
    }
}, true);
```
**Result:** Still not working.

## Possible Next Steps

1. **Remove `data-bs-toggle` from HTML entirely** - Handle mobile dropdown toggle via custom JS instead of Bootstrap

2. **Split the link and dropdown trigger** - Use a separate caret/arrow icon for the dropdown toggle, keep the text as a normal link:
   ```html
   <a href="products.html" class="nav-link">Products</a>
   <button class="dropdown-toggle" data-bs-toggle="dropdown"></button>
   ```

3. **Override Bootstrap's dropdown JS** - Modify or replace the Bootstrap dropdown component

4. **Use a different menu library** - Replace Bootstrap navbar with a custom or alternative solution

5. **Check script load order** - Ensure master.js loads before Bootstrap, or use DOMContentLoaded timing

## Files Involved

- `new-build/assets/js/master.js` - Current JS attempts (lines 6-17)
- `new-build/assets/css/master.css` - Hover dropdown CSS (lines 284-298)
- `new-build/index.html` - Test page with Products mobile link added (line 70)
- All 31 HTML files with navigation need updating once solution is found

## Commits Related to This Issue

- `1f0fa7a` - Added mobile-only "Our Products" link
- `d4cc8fe` - First JS attempt
- `9dd8c04` - stopImmediatePropagation attempt
- `b26117b` - Capture phase attempt
- `496fbb2` - Remove data-bs-toggle attempt
- `4074f12` - Dispose Bootstrap instances attempt
- `126c056` - Document-level capture attempt (current)
