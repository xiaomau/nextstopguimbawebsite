<?php

$logFile = __DIR__ . '/downloads.log';
$dailyCounts = [];

if (file_exists($logFile)) {
    $lines = file($logFile, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES);
    foreach ($lines as $line) {
        // Grab the date at the start of each line
        if (preg_match('/^(\d{4}-\d{2}-\d{2}) /', $line, $matches)) {
            $date = $matches[1];
            // Increment count for that date
            if (!isset($dailyCounts[$date])) {
                $dailyCounts[$date] = 0;
            }
            $dailyCounts[$date]++;
        }
    }
}

// Prepare JSON in "date" => "downloads" format
$jsonData = [];
foreach ($dailyCounts as $date => $count) {
    $jsonData[] = [
        'date' => $date,
        'downloads' => $count
    ];
}

// Return JSON if requested
header('Content-Type: application/json');
echo json_encode($jsonData);
exit;
