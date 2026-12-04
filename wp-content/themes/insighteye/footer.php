<?php
/**
 * Footer Main File.
 *
 * @package INSIGHTEYE
 * @author  Template Path
 * @version 1.0
 */
global $wp_query;
$page_id = ( $wp_query->is_posts_page ) ? $wp_query->queried_object->ID : get_the_ID();
?>

	<div class="clearfix"></div>
</main>

	<?php insighteye_template_load( 'templates/footer/footer.php', compact( 'page_id' ) );?>
	<!-- Lightbox Video Modal -->
	<div id="pebVideoModal" class="peb-video-modal" aria-hidden="true" role="dialog">
	    <div class="peb-modal-dialog">
	        <div class="peb-modal-header">
	            <h3 class="peb-modal-title">
	                <span id="pebModalTitle">Deployment Footage</span>
	            </h3>
	            <button id="pebModalClose" class="peb-modal-close" aria-label="Close video player">&times;</button>
	        </div>
	        <div class="peb-modal-video-frame">
	            <video id="pebModalVideo" class="peb-modal-video" controls playsinline preload="none"></video>
	        </div>
	        <div class="peb-modal-footer">
	            <p id="pebModalDesc" class="peb-modal-desc"></p>
	            <div class="peb-modal-actions">
	                <a href="https://wa.me/923165546622?text=Hello%20Private%20Eye%20Bouncers,%20I%20am%20interested%20in%20booking%20event%20bouncers." target="_blank" rel="noopener noreferrer" class="peb-btn peb-btn-primary" style="padding: 9px 20px; font-size: 0.85rem;">
	                    Hire This Security Unit
	                </a>
	            </div>
	        </div>
	    </div>
	</div>
</div>

<?php wp_footer(); ?>
</body>
</html>
