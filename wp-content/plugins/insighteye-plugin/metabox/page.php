<?php
return array(
	'title'      => 'Insighteye Setting',
	'id'         => 'insighteye_meta',
	'icon'       => 'el el-cogs',
	'position'   => 'normal',
	'priority'   => 'core',
	'post_types' => array( 'page', 'post', 'team', 'service', 'project' ),
	'sections'   => array(
		require_once INSIGHTEYEPLUGIN_PLUGIN_PATH . '/metabox/header.php',
		require_once INSIGHTEYEPLUGIN_PLUGIN_PATH . '/metabox/banner.php',
		require_once INSIGHTEYEPLUGIN_PLUGIN_PATH . '/metabox/sidebar.php',
		require_once INSIGHTEYEPLUGIN_PLUGIN_PATH . '/metabox/footer.php',
	),
);