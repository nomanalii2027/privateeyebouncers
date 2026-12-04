<?php
/**
 * 404 page file
 *
 * @package    WordPress
 * @subpackage Insighteye
 * @author     Template Path <admin@template_path.com>
 * @version    1.0
 */

$allowed_html = wp_kses_allowed_html( 'post' );

$error_img   = $options->get( 'error_image' );
$error_img   = insighteye_set( $error_img, 'url', INSIGHTEYE_URI . 'assets/images/icons/error-1.png' );

?>
<?php get_header();
$data = \INSIGHTEYE\Includes\Classes\Common::instance()->data( '404' )->get();
$options = insighteye_WSH()->option();
if ( class_exists( '\Elementor\Plugin' ) AND $data->get( 'tpl-type' ) == 'e' AND $data->get( 'tpl-elementor' ) ) {
	echo Elementor\Plugin::instance()->frontend->get_builder_content_for_display( $data->get( 'tpl-elementor' ) );
} else {
?>

<?php if ( $data->get( 'enable_banner' ) ) : ?>
	<?php do_action( 'insighteye_banner', $data );?>
<?php else:?>

<!-- page-title -->
<section class="page-title p_relative">
    <div class="auto-container">
        <div class="content-box">
            <h1>Page not found</h1>
            <p class="page-subtitle">The page you requested could not be found.</p>
            <ul class="bread-crumb clearfix">
                <?php echo insighteye_the_breadcrumb(); ?>
            </ul>
        </div>
    </div>
</section>
<!-- page-title end -->

<?php endif;?>    

<!-- error-section -->
<section class="error-section sec-pad">
    <div class="auto-container">
        <div class="content-box">
            <h2>We could not locate that page.</h2>
            <p class="peb-body-copy mb-4">Return to the home page or contact the Islamabad operations desk at +92 316 5546622.</p>
            <a href="<?php echo esc_url( home_url( '/' ) ); ?>" class="peb-pill-btn-primary">
                <span>Back to Home</span>
            </a>
        </div>
    </div>
</section>
<!-- error-section end -->
         
<?php }
get_footer(); ?>
