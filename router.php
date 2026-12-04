<?php
/**
 * Router script for PHP built-in web server to support WordPress permalinks and static assets.
 */

$root = __DIR__;
$uri = urldecode(parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH));
$filePath = $root . $uri;

// If file exists directly, let PHP server serve it
if (is_file($filePath)) {
    return false;
}

// If directory exists and has index.php, let PHP server serve it
if (is_dir($filePath) && is_file(rtrim($filePath, '/\\') . '/index.php')) {
    return false;
}

// Otherwise route request through WordPress root index.php
$_SERVER['SCRIPT_NAME'] = '/index.php';
require_once $root . '/index.php';
