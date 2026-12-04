<?php
/**
 * Default Template Main File.
 *
 * @package INSIGHTEYE
 * @author  TemplatePath
 * @version 1.0
 */

get_header();
$data  = \INSIGHTEYE\Includes\Classes\Common::instance()->data( 'single' )->get();
$layout = $data->get( 'layout' );
$sidebar = $data->get( 'sidebar' );
if (is_active_sidebar( $sidebar )) {$layout = 'right';} else{$layout = 'full';}
$class = ( !$layout || $layout == 'full' ) ? 'col-lg-12 col-sm-12 col-md-12' : 'col-lg-8 col-md-12 col-sm-12';
?>

<?php if ( is_front_page() ) : ?>
    <?php while ( have_posts() ): the_post(); ?>
        <?php 
            remove_filter( 'the_content', 'wpautop' );
            the_content(); 
            add_filter( 'the_content', 'wpautop' );
        ?>
    <?php endwhile; ?>
<?php else : ?>
    <?php if ( $data->get( 'enable_banner' ) ) : ?>
        <?php do_action( 'insighteye_banner', $data );?>
    <?php else:?>
    <?php
        $peb_subtitles = array(
            'services' => 'Event bouncers, venue door staff, close protection, retail officers, and venue planning.',
            'portfolio-vip-clients' => 'Public appearances, concerts, festivals, and sports fixtures protected across Pakistan.',
            'security-equipment' => 'Walk-through scanner gates, handheld detectors, radios, and temporary event CCTV.',
            'our-team' => 'Leadership, supervisors, and event guards.',
            'contact-us' => 'Operations desk for event security, close protection, and equipment bookings.',
            'about-us' => 'Uniformed bouncers, venue security, and close protection based in Islamabad and Rawalpindi.'
        );
        $peb_slug = get_post_field( 'post_name', get_post() );
        $peb_sub = isset($peb_subtitles[$peb_slug]) ? $peb_subtitles[$peb_slug] : 'Close protection and event security across Pakistan.';
    ?>
    <!-- page-title -->
    <section class="page-title p_relative centred">
        <div class="bg-layer" style="background-image: url('<?php echo esc_url( $data->get( 'banner' ) ); ?>');"></div>
        <div class="auto-container">
            <div class="content-box">
                <h1><?php if( $data->get( 'title' ) ) echo wp_kses( $data->get( 'title' ), true ); else( the_title( ) ); ?></h1>
                <p class="page-subtitle"><?php echo esc_html($peb_sub); ?></p>
                <ul class="bread-crumb clearfix">
                    <?php echo insighteye_the_breadcrumb(); ?>
                </ul>
            </div>
        </div>
    </section>
    <!-- page-title end -->
    <?php endif;?>

    <!-- sidebar-page-container -->
    <section class="sidebar-page-container sec-pad-3">
        <div class="auto-container">
            <div class="row clearfix">
                <?php
                    if ( $data->get( 'layout' ) == 'left' ) {
                        do_action( 'insighteye_sidebar', $data );
                    }
                ?>
                <div class="content-side <?php echo esc_attr( $class ); ?> <?php if ( $data->get( 'layout' ) == 'left' ) echo 'pl-0'; elseif ( $data->get( 'layout' ) == 'right' ) echo ''; ?>">
                     <div class="blog-details-content">
                        <div class="thm-unit-test">
                            <?php while ( have_posts() ): the_post(); ?>
                                <?php the_content(); ?>
                            <?php endwhile; ?>
                            <div class="clearfix"></div>
                         </div>
                     </div>
                </div>
                <?php
                    if ( $layout == 'right' ) {
                        $data->set('sidebar', 'default-sidebar');
                        do_action( 'insighteye_sidebar', $data );
                    }
                ?>
            </div>
        </div>
    </section>
<?php endif; ?>
<?php get_footer(); ?>
