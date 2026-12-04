<?php
// Set up environment to mimic GET /
$_SERVER['HTTP_HOST'] = '127.0.0.1:8000';
$_SERVER['SERVER_NAME'] = '127.0.0.1';
$_SERVER['SERVER_PORT'] = '8000';
$_SERVER['REQUEST_URI'] = '/';
$_SERVER['REQUEST_METHOD'] = 'GET';
$_SERVER['SCRIPT_NAME'] = '/index.php';
$_SERVER['PHP_SELF'] = '/index.php';

define('WP_USE_THEMES', true);

ob_start();
require_once __DIR__ . '/index.php';
$html = ob_get_clean();

// Make relative paths friendly for direct double-click file:// opening
// If paths start with /wp-content/ or /wp-includes/, change to ./wp-content/ etc.
// But keep absolute URLs if needed.
$standalone_html = preg_replace('#(href|src)=["\']/(wp-content|wp-includes)/#i', '$1="./$2/', $html);
$standalone_html = preg_replace('#(href|src)=["\']/(?!http|#|mailto|tel|//|https)#i', '$1="./', $standalone_html);

file_put_contents(__DIR__ . '/index.html', $standalone_html);
echo "Successfully generated standalone index.html! File size: " . strlen($standalone_html) . " bytes\n";

