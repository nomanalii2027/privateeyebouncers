<?php
$steps = [];
$t0 = microtime(true);
function pstep($name) {
    global $steps, $t0;
    $steps[] = [$name, round((microtime(true) - $t0) * 1000, 1)];
}
pstep('start');

// Let's hook into early filters
// First define DB and constants
require_once __DIR__ . '/wp-config.php';
// wait, wp-config already requires wp-settings!
