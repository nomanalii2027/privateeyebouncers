<?php
$start = microtime(true);
echo "Starting WP load...\n";
require_once __DIR__ . '/wp-load.php';
echo "Loaded WP in " . (microtime(true) - $start) . " seconds\n";

