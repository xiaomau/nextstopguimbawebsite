<?php
http_response_code(404);
$requestedUri = htmlspecialchars(parse_url($_SERVER['REQUEST_URI'] ?? '/', PHP_URL_PATH) ?: '/', ENT_QUOTES, 'UTF-8');
?>
<!DOCTYPE HTML PUBLIC "-//IETF//DTD HTML 2.0//EN">
<html><head>
<title>404 Not Found</title>
</head><body>
<h1>Not Found</h1>
<p>The requested URL <?php echo $requestedUri; ?> was not found on this server.</p>
<hr>
<address>Apache Server at nextstopguimba.online Port 443</address>
</body></html>
