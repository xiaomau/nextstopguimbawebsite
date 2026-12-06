<?php
// Set timezone to Philippine time
date_default_timezone_set('Asia/Manila');

// Path to APK file
$apkFile = __DIR__ . '/downloads/nextstopguimba.apk';

// Check if file exists
if (!file_exists($apkFile)) {
    http_response_code(404);
    die('File not found.');
}

// Logging Configuration
$logFile = __DIR__ . '/downloads/downloads.log';
$ip = $_SERVER['REMOTE_ADDR'] ?? '0.0.0.0';
$currentTime = time();
$timeFormatted = date('Y-m-d H:i:s', $currentTime);

$isDuplicate = false;

// Check recent entries for rate-limiting / deduplication (within 5 seconds)
if (file_exists($logFile)) {
    $lines = file($logFile, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES);
    $recentLines = array_slice($lines, -20); // Check last 20 entries

    foreach ($recentLines as $line) {
        if (strpos($line, $ip) !== false) {
            if (preg_match('/^(\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2})/', $line, $matches)) {
                $lastTime = strtotime($matches[1]);
                if (($currentTime - $lastTime) < 5) {
                    $isDuplicate = true;
                    break;
                }
            }
        }
    }
}

// Append to log using exclusive file lock to avoid race conditions
if (!$isDuplicate) {
    $entry = "$timeFormatted - $ip downloaded " . basename($apkFile) . "\n";
    file_put_contents($logFile, $entry, FILE_APPEND | LOCK_EX);
}

// Clean buffer to prevent output corruption
if (ob_get_level()) {
    ob_end_clean();
}

// Serve APK for download
header('Content-Description: File Transfer');
header('Content-Type: application/vnd.android.package-archive');
header('Content-Disposition: attachment; filename="' . basename($apkFile) . '"');
header('Expires: 0');
header('Cache-Control: must-revalidate');
header('Pragma: public');
header('Content-Length: ' . filesize($apkFile));

readfile($apkFile);
exit;
