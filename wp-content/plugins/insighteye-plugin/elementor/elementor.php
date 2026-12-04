<?php

namespace INSIGHTEYEPLUGIN\Element;


class Elementor {
	static $widgets = array(
		//Home Page One
		'main_slider',
		'service_grid',
		'client_carousel',
		'choose_us',
		'video_section',
		'testimonials_carousel',
		'team_grid',
		'blog_grid',
		'project_grid',
		'service_tab',
		'google_map',
		'icon_box',
		'hero_title',
		'feature_image_box',
		'button',
		'feature_list_widget',
		'funfact_box',
		'accordian',
		'shape_img',
		'form',
		'contact_info',
		'social_icon',
		'our_skills',
		
	);

	static function init() {
		add_action( 'elementor/init', array( __CLASS__, 'loader' ) );
		add_action( 'elementor/elements/categories_registered', array( __CLASS__, 'register_cats' ) );
	}

	static function loader() {

		foreach ( self::$widgets as $widget ) {

			$file = INSIGHTEYEPLUGIN_PLUGIN_PATH . '/elementor/' . $widget . '.php';
			if ( file_exists( $file ) ) {
				require_once $file;
			}

			add_action( 'elementor/widgets/widgets_registered', array( __CLASS__, 'register' ) );
		}
	}

	static function register( $elemntor ) {
		foreach ( self::$widgets as $widget ) {
			$class = '\\INSIGHTEYEPLUGIN\\Element\\' . ucwords( $widget );

			if ( class_exists( $class ) ) {
				$elemntor->register_widget_type( new $class );
			}
		}
	}

	static function register_cats( $elements_manager ) {

		$elements_manager->add_category(
			'insighteye',
			[
				'title' => esc_html__( 'Insighteye', 'insighteye' ),
				'icon'  => 'fa fa-plug',
			]
		);
		$elements_manager->add_category(
			'templatepath',
			[
				'title' => esc_html__( 'Template Path', 'insighteye' ),
				'icon'  => 'fa fa-plug',
			]
		);

	}
}

Elementor::init();