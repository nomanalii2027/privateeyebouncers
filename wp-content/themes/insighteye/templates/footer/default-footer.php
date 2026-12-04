<?php
/**
 * Footer Template for Private Eye Bouncers
 *
 * @package INSIGHTEYE
 */
$peb_home = esc_url( home_url( '/' ) );
$peb_services = esc_url( home_url( '/services/' ) );
$peb_equip = esc_url( home_url( '/security-equipment/' ) );
$peb_team = esc_url( home_url( '/our-team/' ) );
?>
    <!-- shared contact block -->
    <section class="peb-contact-block-wrap" aria-labelledby="pebContactBlockHeading">
        <div class="peb-contact-block">
            <div class="peb-contact-block-info">
                <h2 id="pebContactBlockHeading">Contact Operations</h2>
                <p class="peb-contact-block-lead">Tell us the event, date and city and we will reply.</p>
                <ul class="peb-contact-block-links">
                    <li><a href="tel:+923165546622">Phone: +92 316 5546622</a></li>
                    <li><a href="https://wa.me/923165546622" target="_blank" rel="noopener noreferrer">WhatsApp: +92 316 5546622</a></li>
                    <li><a href="https://www.instagram.com/privateeyebouncer_/" target="_blank" rel="noopener noreferrer">Instagram: @privateeyebouncer_</a></li>
                    <li class="peb-contact-block-meta">Islamabad, Rawalpindi and nationwide Pakistan</li>
                    <li class="peb-contact-block-meta">24/7 operations</li>
                </ul>
            </div>
            <form id="pebContactBlockForm" class="peb-contact-block-form" novalidate>
                <div class="peb-cb-field">
                    <label for="pebCbName">Name</label>
                    <input type="text" id="pebCbName" name="name" required autocomplete="name" placeholder="Your name">
                    <span class="peb-cb-error" role="alert">Please enter your name.</span>
                </div>
                <div class="peb-cb-field">
                    <label for="pebCbPhone">Phone</label>
                    <input type="tel" id="pebCbPhone" name="phone" required autocomplete="tel" inputmode="tel" placeholder="+92 300 0000000">
                    <span class="peb-cb-error" role="alert">Please enter a phone number.</span>
                </div>
                <div class="peb-cb-field">
                    <label for="pebCbType">Event type</label>
                    <select id="pebCbType" name="event_type" required>
                        <option value="">Select event type</option>
                        <option value="Concert or festival">Concert or festival</option>
                        <option value="Close protection">Close protection</option>
                        <option value="Venue or hospitality">Venue or hospitality</option>
                        <option value="Private event or wedding">Private event or wedding</option>
                        <option value="Equipment rental">Equipment rental</option>
                    </select>
                    <span class="peb-cb-error" role="alert">Please select an event type.</span>
                </div>
                <div class="peb-cb-field">
                    <label for="pebCbDate">Event date</label>
                    <input type="date" id="pebCbDate" name="event_date" required>
                    <span class="peb-cb-error" role="alert">Please choose an event date.</span>
                </div>
                <div class="peb-cb-field peb-cb-full">
                    <label for="pebCbCity">City</label>
                    <input type="text" id="pebCbCity" name="city" required autocomplete="address-level2" placeholder="Islamabad, Rawalpindi, Lahore...">
                    <span class="peb-cb-error" role="alert">Please enter the city.</span>
                </div>
                <div class="peb-cb-field peb-cb-full">
                    <label for="pebCbMessage">Message</label>
                    <textarea id="pebCbMessage" name="message" required placeholder="Number of guards, venue, or equipment needed"></textarea>
                    <span class="peb-cb-error" role="alert">Please enter event details.</span>
                </div>
                <div class="peb-cb-full">
                    <button type="submit" class="peb-contact-block-submit">Send on WhatsApp</button>
                </div>
            </form>
        </div>
    </section>

    <!-- main-footer -->
    <footer class="main-footer" id="footer">
        <div class="auto-container">
            <div class="row clearfix mb-2">
                <!-- Col 1: About & Brand -->
                <div class="col-lg-4 col-md-6 mb-3">
                    <div class="footer-widget pr-lg-4">
                        <div class="footer-logo mb-2">
                            <a href="<?php echo $peb_home; ?>">
                                <img src="<?php echo esc_url( get_site_url( null, '/wp-content/uploads/peb-logo.png' ) ); ?>" alt="Private Eye Bouncers Official Spartan Crest" loading="lazy" decoding="async" style="max-height: 70px; width: auto;" />
                            </a>
                        </div>
                        <p style="color: #AAB4C3; font-size: 0.92rem; line-height: 1.55; margin-bottom: 12px;">
                            Event guards, venue staff, close protection, and screening gear in Islamabad, Rawalpindi, and Pakistan.
                        </p>
                        <div class="footer-social-links">
                            <a href="https://www.instagram.com/privateeyebouncer_/" target="_blank" rel="noopener noreferrer" class="peb-social-icon" aria-label="Follow PEB on Instagram" title="Follow PEB on Instagram">
                                <i class="fab fa-instagram" aria-hidden="true"></i>
                            </a>
                            <a href="https://wa.me/923165546622" target="_blank" rel="noopener noreferrer" class="peb-social-icon" aria-label="Chat on WhatsApp" title="Chat on WhatsApp">
                                <i class="fab fa-whatsapp" aria-hidden="true"></i>
                            </a>
                            <a href="mailto:privateeyebouncers@gmail.com" class="peb-social-icon" aria-label="Send Email" title="Send Email">
                                <i class="fas fa-envelope" aria-hidden="true"></i>
                            </a>
                        </div>
                    </div>
                </div>

                <!-- Col 2: Security Services -->
                <div class="col-lg-2 col-md-6 mb-3">
                    <div class="footer-widget">
                        <h3>Services<span></span></h3>
                        <ul>
                            <li><a href="<?php echo $peb_services; ?>">Event Security</a></li>
                            <li><a href="<?php echo $peb_services; ?>">Venue Security</a></li>
                            <li><a href="<?php echo $peb_services; ?>">Executive Protection</a></li>
                            <li><a href="<?php echo $peb_services; ?>">Retail Protection</a></li>
                            <li><a href="<?php echo $peb_services; ?>">Security Consultation</a></li>
                        </ul>
                    </div>
                </div>

                <!-- Col 3: Tactical Equipment -->
                <div class="col-lg-3 col-md-6 mb-3">
                    <div class="footer-widget">
                        <h3>Equipment Rentals<span></span></h3>
                        <ul>
                            <li><a href="<?php echo $peb_equip; ?>">Walk-Through Scanner Gates</a></li>
                            <li><a href="<?php echo $peb_equip; ?>">Handheld Metal Detectors</a></li>
                            <li><a href="<?php echo $peb_equip; ?>">Walkie-Talkies &amp; Headsets</a></li>
                            <li><a href="<?php echo $peb_equip; ?>">HD CCTV Event Surveillance</a></li>
                        </ul>
                    </div>
                </div>

                <!-- Col 4: 24/7 Operations Hotline -->
                <div class="col-lg-3 col-md-6 mb-3">
                    <div class="footer-widget">
                        <h3>24/7 Operations<span></span></h3>
                        <div class="peb-footer-op-card">
                            <div class="d-flex align-items-center mb-1">
                                <span style="font-size: 12px; font-weight: 700; letter-spacing: 0.5px; color: #AAB4C3; text-transform: uppercase;">Central Operations Hotline:</span>
                            </div>
                            <a href="tel:+923165546622" style="color: #FFFFFF; font-size: 1.15rem; font-weight: 800; text-decoration: none;">+92 316 5546622</a>
                        </div>
                        <a href="https://wa.me/923165546622" target="_blank" rel="noopener noreferrer" class="peb-footer-wa-card" style="text-decoration: none;">
                            <span style="font-size: 0.9rem; font-weight: 700; color: #FFFFFF;">WhatsApp Operations</span>
                            <span style="font-size: 0.85rem; color: #AAB4C3;">24/7 &rarr;</span>
                        </a>
                        <div style="margin-top: 8px; font-size: 0.88rem; color: #AAB4C3;">
                            <div>Official Email: <a href="mailto:privateeyebouncers@gmail.com" style="color: #FFFFFF; text-decoration: none;">privateeyebouncers@gmail.com</a></div>
                            <div style="margin-top: 2px;">HQ: <span style="color: #CBD5E1;">Islamabad &amp; Rawalpindi, Pakistan</span></div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Bottom Copyright -->
            <div class="footer-bottom" style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap;">
                <p>Copyright &copy; 2026 <strong>Private Eye Bouncers</strong>. All rights reserved.</p>
                <p>Professionalism &bull; Integrity &bull; Vigilance</p>
            </div>
        </div>
    </footer>
    <!-- main-footer end -->
