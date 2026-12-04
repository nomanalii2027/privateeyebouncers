(function () {
    'use strict';

    // 1. Sticky Header Scroll Handler
    var header = document.querySelector('.main-header');
    if (header) {
        var checkScroll = function () {
            if (window.scrollY > 50) {
                header.classList.add('is-scrolled');
            } else {
                header.classList.remove('is-scrolled');
            }
        };
        window.addEventListener('scroll', checkScroll, { passive: true });
        checkScroll();
    }

    // 2. Accessible Mobile Navigation Drawer
    var toggleBtn = document.getElementById('pebMobileMenuToggle');
    var drawer = document.getElementById('pebMobileDrawer');
    var backdrop = document.getElementById('pebMobileDrawerBackdrop');
    var closeBtn = document.getElementById('pebMobileDrawerClose');

    if (toggleBtn && drawer) {
        var lastFocused = null;
        var getFocusable = function () {
            return Array.prototype.slice.call(
                drawer.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')
            );
        };

        var openDrawer = function () {
            lastFocused = document.activeElement;
            drawer.classList.add('is-open');
            drawer.setAttribute('aria-hidden', 'false');
            toggleBtn.setAttribute('aria-expanded', 'true');
            document.body.classList.add('peb-drawer-open');
            document.body.style.overflow = 'hidden';
            var focusables = getFocusable();
            if (focusables.length) {
                focusables[0].focus();
            }
        };

        var closeDrawer = function (restoreFocus) {
            drawer.classList.remove('is-open');
            drawer.setAttribute('aria-hidden', 'true');
            toggleBtn.setAttribute('aria-expanded', 'false');
            document.body.classList.remove('peb-drawer-open');
            document.body.style.overflow = '';
            if (restoreFocus && lastFocused && typeof lastFocused.focus === 'function') {
                lastFocused.focus();
            }
        };

        toggleBtn.addEventListener('click', function () {
            var isOpen = drawer.classList.contains('is-open');
            if (isOpen) {
                closeDrawer(true);
            } else {
                openDrawer();
            }
        });

        if (closeBtn) {
            closeBtn.addEventListener('click', function () {
                closeDrawer(true);
            });
        }

        if (backdrop) {
            backdrop.addEventListener('click', function () {
                closeDrawer(true);
            });
        }

        drawer.querySelectorAll('a').forEach(function (link) {
            link.addEventListener('click', function () {
                closeDrawer(false);
            });
        });

        document.addEventListener('keydown', function (e) {
            if (!drawer.classList.contains('is-open')) return;
            if (e.key === 'Escape') {
                e.preventDefault();
                closeDrawer(true);
                return;
            }
            if (e.key === 'Tab') {
                var focusables = getFocusable();
                if (!focusables.length) return;
                var first = focusables[0];
                var last = focusables[focusables.length - 1];
                if (e.shiftKey && document.activeElement === first) {
                    e.preventDefault();
                    last.focus();
                } else if (!e.shiftKey && document.activeElement === last) {
                    e.preventDefault();
                    first.focus();
                }
            }
        });
    }

    // 3. Touch Swipe Support for Lightbox Stage
    var lbStage = document.querySelector('.peb-lightbox-stage');
    if (lbStage) {
        var touchStartX = 0;
        lbStage.addEventListener('touchstart', function (e) {
            if (e.touches && e.touches.length) {
                touchStartX = e.touches[0].clientX;
            }
        }, { passive: true });
        lbStage.addEventListener('touchend', function (e) {
            if (!e.changedTouches || !e.changedTouches.length) return;
            var dx = e.changedTouches[0].clientX - touchStartX;
            if (Math.abs(dx) < 40) return;
            var btn = document.getElementById(dx < 0 ? 'pebLightboxNext' : 'pebLightboxPrev');
            if (btn) btn.click();
        }, { passive: true });
    }

    // 4. Sitewide Contact Block WhatsApp Form
    var cbForm = document.getElementById('pebContactBlockForm');
    if (cbForm) {
        cbForm.addEventListener('submit', function (e) {
            e.preventDefault();
            var fields = cbForm.querySelectorAll('.peb-cb-field');
            var firstInvalid = null;
            fields.forEach(function (wrap) {
                var input = wrap.querySelector('input, select, textarea');
                if (!input) return;
                var val = (input.value || '').trim();
                if (input.hasAttribute('required') && !val) {
                    wrap.classList.add('has-error');
                    if (!firstInvalid) firstInvalid = input;
                } else {
                    wrap.classList.remove('has-error');
                }
            });
            if (firstInvalid) {
                firstInvalid.focus();
                return;
            }
            var name = (document.getElementById('pebCbName') || {}).value.trim();
            var phone = (document.getElementById('pebCbPhone') || {}).value.trim();
            var evType = (document.getElementById('pebCbType') || {}).value.trim();
            var evDate = (document.getElementById('pebCbDate') || {}).value.trim();
            var city = (document.getElementById('pebCbCity') || {}).value.trim();
            var msg = (document.getElementById('pebCbMessage') || {}).value.trim();
            var text =
                'Hello Private Eye Bouncers,\n' +
                'Name: ' + name + '\n' +
                'Phone: ' + phone + '\n' +
                'Event type: ' + evType + '\n' +
                'Event date: ' + evDate + '\n' +
                'City: ' + city + '\n' +
                'Details: ' + msg;
            var waUrl = 'https://wa.me/923165546622?text=' + encodeURIComponent(text);
            window.open(waUrl, '_blank', 'noopener,noreferrer');
        });
        cbForm.querySelectorAll('input, select, textarea').forEach(function (input) {
            input.addEventListener('input', function () {
                var wrap = input.closest('.peb-cb-field');
                if (wrap && (input.value || '').trim()) {
                    wrap.classList.remove('has-error');
                }
            });
        });
    }
})();
