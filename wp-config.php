<?php
/**
 * Custom WordPress configuration for Private Eye Bouncers (Local Environment)
 */

define( 'DB_NAME', 'private_eye_bouncers' );
define( 'DB_USER', 'root' );
define( 'DB_PASSWORD', '' );
define( 'DB_HOST', 'localhost' );
define( 'DB_CHARSET', 'utf8mb4' );
define( 'DB_COLLATE', '' );

define( 'AUTH_KEY',         '[S/xV5}_JROAL,iwhxW9&FDh:Q%RE(K@:+ 3}kUO.u+Lq=J~tAYr*S.Sp>Ae+JQ4' );
define( 'SECURE_AUTH_KEY',  '0IS+%- .dw+rcU!:<46<lRTE36)_>1svD}e?Rz<% ~WvB3,l[24FPIYj<oBiaafO' );
define( 'LOGGED_IN_KEY',    '0IS+%- .dw+rcU!:<46<lRTE36)_>1svD}e?Rz<% ~WvB3,l[24FPIYj<oBiaafO' );
define( 'NONCE_KEY',        '0IS+%- .dw+rcU!:<46<lRTE36)_>1svD}e?Rz<% ~WvB3,l[24FPIYj<oBiaafO' );
define( 'AUTH_SALT',        '0IS+%- .dw+rcU!:<46<lRTE36)_>1svD}e?Rz<% ~WvB3,l[24FPIYj<oBiaafO' );
define( 'SECURE_AUTH_SALT', '0IS+%- .dw+rcU!:<46<lRTE36)_>1svD}e?Rz<% ~WvB3,l[24FPIYj<oBiaafO' );
define( 'LOGGED_IN_SALT',   '0IS+%- .dw+rcU!:<46<lRTE36)_>1svD}e?Rz<% ~WvB3,l[24FPIYj<oBiaafO' );
define( 'NONCE_SALT',       '0IS+%- .dw+rcU!:<46<lRTE36)_>1svD}e?Rz<% ~WvB3,l[24FPIYj<oBiaafO' );

$table_prefix = 'wp_';

define( 'WP_DEBUG', true );
define( 'WP_DEBUG_LOG', true );
define( 'WP_DEBUG_DISPLAY', false );
define( 'DISABLE_WP_CRON', true );
define( 'WP_HTTP_BLOCK_EXTERNAL', true );
define( 'WP_AUTO_UPDATE_CORE', false );

// Dynamic host and protocol detection for live tunnel sync & local development
$peb_host = isset( $_SERVER['HTTP_X_FORWARDED_HOST'] ) ? $_SERVER['HTTP_X_FORWARDED_HOST'] : ( isset( $_SERVER['HTTP_HOST'] ) ? $_SERVER['HTTP_HOST'] : 'localhost:8000' );
$peb_proto = ( isset( $_SERVER['HTTP_X_FORWARDED_PROTO'] ) && $_SERVER['HTTP_X_FORWARDED_PROTO'] === 'https' ) || ( isset( $_SERVER['HTTPS'] ) && $_SERVER['HTTPS'] === 'on' ) ? 'https://' : 'http://';

define( 'WP_SITEURL', $peb_proto . $peb_host );
define( 'WP_HOME', $peb_proto . $peb_host );

// Allow direct file uploads and installations without FTP prompts
define( 'FS_METHOD', 'direct' );

if ( ! defined( 'ABSPATH' ) ) {
	define( 'ABSPATH', __DIR__ . '/' );
}

require_once ABSPATH . 'wp-settings.php';
