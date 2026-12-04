<?php
$options = insighteye_WSH()->option();
$peb_home = esc_url( home_url( '/' ) );
$peb_services = esc_url( home_url( '/services/' ) );
$peb_vip = esc_url( home_url( '/portfolio-vip-clients/' ) );
$peb_equip = esc_url( home_url( '/security-equipment/' ) );
$peb_team = esc_url( home_url( '/our-team/' ) );
$peb_contact = esc_url( home_url( '/contact-us/' ) );
$peb_quote_target = is_page( 'contact-us' ) ? '#quote-form' : $peb_contact . '#quote-form';
?>

<!-- main header -->
<header class="main-header peb-main-header">
    <!-- header-top (minimal high-contrast status bar) -->
    <div class="header-top peb-header-top">
        <div class="outer-container">
            <div class="top-inner d-flex justify-content-between align-items-center">
                <div class="top-left d-flex align-items-center">
                    <div class="top-status-badge d-inline-flex align-items-center">
                        <span class="top-status-text top-status-full">24/7 RAPID TACTICAL DEPLOYMENT</span>
                        <span class="top-status-text top-status-mobile">24/7 RAPID DEPLOYMENT</span>
                    </div>
                    <span class="top-divider" aria-hidden="true"></span>
                    <span class="top-region-text">Islamabad &bull; Rawalpindi &bull; Nationwide Pakistan</span>
                </div>
                <div class="top-right d-flex align-items-center">
                    <a href="tel:+923165546622" class="top-phone-link" title="Call PEB Operations">
                        <span class="op-label">Operations:</span>
                        <span class="op-num">+92 316 5546622</span>
                    </a>
                    <a href="https://www.instagram.com/privateeyebouncer_/" target="_blank" rel="noopener noreferrer" class="top-social-link" title="Follow @privateeyebouncer_ on Instagram">
                        <span class="social-handle">@privateeyebouncer_</span>
                    </a>
                </div>
            </div>
        </div>
    </div>

    <!-- unified brand navbar -->
    <nav class="peb-mock-navbar" aria-label="Primary navigation">
        <a href="<?php echo $peb_home; ?>" class="peb-nav-brand peb-straddle-brand" title="Private Eye Bouncers">
            <img decoding="async" src="<?php echo esc_url(get_site_url(null, '/wp-content/uploads/peb-logo.png')); ?>" alt="Private Eye Bouncers Official Crest" class="peb-brand-logo-img" width="75" height="90">
        </a>

        <div class="peb-nav-pills-wrap">
            <ul class="peb-nav-links">
                <li><a href="<?php echo $peb_home; ?>" class="<?php echo is_front_page() ? 'active' : ''; ?>">Home</a></li>
                <li><a href="<?php echo $peb_services; ?>" class="<?php echo is_page('services') ? 'active' : ''; ?>">Services</a></li>
                <li><a href="<?php echo $peb_vip; ?>" class="<?php echo is_page('portfolio-vip-clients') ? 'active' : ''; ?>">VIP Clients</a></li>
                <li><a href="<?php echo $peb_equip; ?>" class="<?php echo is_page('security-equipment') ? 'active' : ''; ?>">Equipment</a></li>
                <li><a href="<?php echo $peb_team; ?>" class="<?php echo is_page('our-team') ? 'active' : ''; ?>">Team</a></li>
                <li><a href="<?php echo $peb_contact; ?>" class="<?php echo is_page('contact-us') ? 'active' : ''; ?>">Contact</a></li>
            </ul>

            <a href="<?php echo $peb_contact; ?>" class="peb-nav-cta-btn">
                <span>Hire Bouncers</span>
                <span class="btn-arrow" aria-hidden="true">&nearr;</span>
            </a>
        </div>

        <button type="button" id="pebMobileMenuToggle" class="peb-mobile-menu-btn" aria-expanded="false" aria-controls="pebMobileDrawer" aria-label="Open navigation menu">
            <span class="peb-hb-line"></span>
            <span class="peb-hb-line"></span>
            <span class="peb-hb-line"></span>
        </button>
    </nav>
</header>
<!-- main-header end -->

<!-- Mobile Navigation Drawer -->
<div id="pebMobileDrawer" class="peb-mobile-drawer" role="dialog" aria-modal="true" aria-label="Site navigation" aria-hidden="true">
    <div id="pebMobileDrawerBackdrop" class="peb-mobile-drawer-backdrop"></div>
    <div class="peb-mobile-drawer-panel">
        <div>
            <div class="peb-drawer-header">
                <span class="peb-drawer-title">Private Eye Bouncers</span>
                <button type="button" id="pebMobileDrawerClose" class="peb-drawer-close" aria-label="Close navigation menu">&times;</button>
            </div>
            <ul class="peb-drawer-nav">
                <li><a href="<?php echo $peb_home; ?>" class="<?php echo is_front_page() ? 'active' : ''; ?>">Home</a></li>
                <li><a href="<?php echo $peb_services; ?>" class="<?php echo is_page('services') ? 'active' : ''; ?>">Services</a></li>
                <li><a href="<?php echo $peb_vip; ?>" class="<?php echo is_page('portfolio-vip-clients') ? 'active' : ''; ?>">VIP Clients</a></li>
                <li><a href="<?php echo $peb_equip; ?>" class="<?php echo is_page('security-equipment') ? 'active' : ''; ?>">Equipment</a></li>
                <li><a href="<?php echo $peb_team; ?>" class="<?php echo is_page('our-team') ? 'active' : ''; ?>">Team</a></li>
                <li><a href="<?php echo $peb_contact; ?>" class="<?php echo is_page('contact-us') ? 'active' : ''; ?>">Contact</a></li>
            </ul>
            <a href="<?php echo $peb_contact; ?>" class="peb-drawer-cta">Hire Bouncers</a>
        </div>
        <div class="peb-drawer-contact">
            <a href="tel:+923165546622" class="peb-drawer-contact-link">Operations: +92 316 5546622</a>
            <a href="https://www.instagram.com/privateeyebouncer_/" target="_blank" rel="noopener noreferrer" class="peb-drawer-contact-link">@privateeyebouncer_</a>
            <p class="peb-drawer-region">Islamabad &bull; Rawalpindi &bull; Nationwide Pakistan</p>
        </div>
    </div>
</div>

<!-- Mobile Bottom Action Bar -->
<div class="peb-mobile-bottom-bar" role="region" aria-label="Quick actions">
    <a href="tel:+923165546622" class="peb-bottom-bar-btn peb-bottom-bar-call">Call Operations</a>
    <a href="<?php echo $peb_quote_target; ?>" class="peb-bottom-bar-btn peb-bottom-bar-quote">Request a quote</a>
</div>
<main id="main-content">
