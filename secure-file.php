<?php
$allowed = ['jpg', 'jpeg', 'png', 'gif', 'mp4', 'webm'];

$file = trim((string) ($_GET['file'] ?? ''));
$file = parse_url($file, PHP_URL_PATH);

if (!is_string($file) || $file === '' || strpos($file, '..') !== false) {
    http_response_code(400);
    exit('Invalid file name.');
}

$filename = basename($file);
$baseDir  = realpath(__DIR__ . '/assets');

if ($baseDir === false) {
    http_response_code(500);
    exit('Server configuration error.');
}

$fullPath = realpath($baseDir . '/' . $filename);

if ($fullPath === false || !is_file($fullPath)) {
    http_response_code(404);
    exit('File not found.');
}

if (strpos($fullPath, $baseDir . DIRECTORY_SEPARATOR) !== 0) {
    http_response_code(403);
    exit('Access denied.');
}

$ext = strtolower(pathinfo($filename, PATHINFO_EXTENSION));

if (!in_array($ext, $allowed, true)) {
    http_response_code(403);
    exit('Forbidden file type.');
}

$mimeTypes = [
    'jpg'  => 'image/jpeg',
    'jpeg' => 'image/jpeg',
    'png'  => 'image/png',
    'gif'  => 'image/gif',
    'mp4'  => 'video/mp4',
    'webm' => 'video/webm',
];

$mimeType = $mimeTypes[$ext];
$fileSize = filesize($fullPath);

while (ob_get_level()) {
    ob_end_clean();
}

function sendCommonMediaHeaders(string $mimeType, int $length, bool $isVideo): void
{
    header('Content-Type: ' . $mimeType);
    if ($isVideo) {
        header('Accept-Ranges: bytes');
    }
    header('Content-Length: ' . $length);
    header('Cache-Control: public, max-age=86400, immutable');
    header('X-Content-Type-Options: nosniff');
    header('X-Frame-Options: SAMEORIGIN');
}

if (in_array($ext, ['mp4', 'webm'], true)) {
    $fp = fopen($fullPath, 'rb');
    if (!$fp) {
        http_response_code(500);
        exit('Error opening video file.');
    }

    $start = 0;
    $end   = $fileSize - 1;

    if (isset($_SERVER['HTTP_RANGE']) && preg_match('/bytes=(\d+)-(\d*)/i', $_SERVER['HTTP_RANGE'], $matches)) {
        $start = (int) $matches[1];
        if ($matches[2] !== '') {
            $end = (int) $matches[2];
        }

        if ($start > $end || $start >= $fileSize) {
            fclose($fp);
            http_response_code(416);
            header("Content-Range: bytes */{$fileSize}");
            exit;
        }

        $end    = min($end, $fileSize - 1);
        $length = ($end - $start) + 1;

        http_response_code(206);
        header("Content-Range: bytes {$start}-{$end}/{$fileSize}");
    } else {
        http_response_code(200);
        $length = $fileSize;
    }

    sendCommonMediaHeaders($mimeType, $length, true);

    fseek($fp, $start);
    $bufferSize     = 65536;
    $bytesRemaining = $length;

    while ($bytesRemaining > 0 && !feof($fp) && connection_status() === 0) {
        $readAmount = min($bufferSize, $bytesRemaining);
        echo fread($fp, $readAmount);
        flush();
        $bytesRemaining -= $readAmount;
    }

    fclose($fp);
    exit;
}

sendCommonMediaHeaders($mimeType, $fileSize, false);
readfile($fullPath);
exit;