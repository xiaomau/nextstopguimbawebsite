<?php
$logFile = __DIR__ . '/downloads/downloads.log';
$totalDownloads = 0;

if (file_exists($logFile)) {
    $lines = file($logFile, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES);
    $totalDownloads = count($lines);
}

$allowedPages = ['home', 'olshco', 'church', 'plaza', 'barangays'];
$requestedPage = isset($_GET['page']) ? strtolower(trim((string) $_GET['page'])) : 'home';

if (!in_array($requestedPage, $allowedPages, true)) {
    require __DIR__ . '/404.php';
    exit;
}

$currentPage = $requestedPage;
$siteTitle = 'Next Stop: Guimba';
$siteDescription = "Download our application now!\nView the scenes and explore the wonders our town has to offer";
?>
<!doctype html>
<html lang="en" data-theme="dark">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
    <meta name="description" content="Explore the scenic lakes, local landmarks, and documented history of all 64 barangays in Guimba, Nueva Ecija.">
    <link rel="icon" type="image/png" sizes="32x32" href="assets/logo.png">
    <title><?= htmlspecialchars($siteTitle, ENT_QUOTES, 'UTF-8') ?></title>

    <script>
      (function () {
        try {
          var saved = localStorage.getItem('nsg_theme');
          document.documentElement.setAttribute('data-theme', saved || 'dark');
        } catch (e) {}
      })();
    </script>

    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js" defer></script>

    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&family=Space+Grotesk:wght@600;700&display=swap" rel="stylesheet">

    <link rel="stylesheet" href="assets/style.css?v=300">
    <?php if ($currentPage === 'home'): ?>
      <script src="assets/carousel.js?v=300" defer></script>
    <?php endif; ?>
    <script src="assets/app.js?v=300" defer></script>
</head>
<body class="nsg-body">

<nav class="navbar bg-custom-green fixed-top shadow-sm w-100">
  <div class="container-fluid px-3 px-md-4 px-xl-5">
    <a class="navbar-brand d-flex align-items-center gap-2 min-w-0" href="index.php">
      <img src="assets/logo.png" alt="Logo" class="nav-logo flex-shrink-0" height="32">
      <span class="fw-bold fs-6 fs-sm-5 text-truncate">Next Stop: Guimba</span>
    </a>

    <div class="d-flex align-items-center gap-2">
      <button type="button" id="themeToggleBtn" class="nsg-icon-btn" aria-label="Switch to light or dark theme" title="Switch theme">
        <span id="themeToggleIcon">☀</span>
      </button>

      <button class="navbar-toggler border-0" type="button" data-bs-toggle="collapse" data-bs-target="#mainNavbar" aria-controls="mainNavbar" aria-expanded="false" aria-label="Toggle navigation">
        <span class="navbar-toggler-icon"></span>
      </button>
    </div>

    <div class="collapse navbar-collapse" id="mainNavbar">
      <ul class="navbar-nav ms-auto py-2 gap-1">
        <li class="nav-item"><a class="nav-link custom-nav-item" href="index.php">Home</a></li>
        <li class="nav-item"><a class="nav-link custom-nav-item" href="index.php#features">App Features</a></li>
        <li class="nav-item"><a class="nav-link custom-nav-item" href="index.php#lakes">10 Wonders of Guimba</a></li>
        <li class="nav-item"><a class="nav-link custom-nav-item" href="index.php#demo-video">Watch Demo</a></li>
        <li class="nav-item"><a class="nav-link custom-nav-item" href="index.php#downloads">Total Downloads</a></li>
        <li class="nav-item"><a class="nav-link custom-nav-item" href="index.php#about-team">About Us</a></li>
        <li class="nav-item mt-2">
          <a class="btn btn-download-apk w-100 text-nowrap" href="/download.php">Download APK</a>
        </li>
      </ul>
    </div>
  </div>
</nav>
 
<?php if ($currentPage === 'home'): ?>
    <header class="site-header">
      <div class="header-slideshow" aria-hidden="true">
        <div class="slide" style="background-image: url('assets/header1.jpg');"></div>
        <div class="slide" style="background-image: url('assets/header2.jpg');"></div>
        <div class="slide" style="background-image: url('assets/header3.jpeg');"></div>
      </div>
      <div class="header-overlay" aria-hidden="true"></div>

      <div class="container-fluid nsg-container position-relative z-2 text-center">
        <span class="nsg-hero-pill mb-3">GUIMBA, NUEVA ECIJA • OFFICIAL GUIDE</span>
        <div class="site-logo-title">
          <img src="assets/logo.png" alt="Next Stop Guimba Emblem" class="site-logo">
          <h1><?= htmlspecialchars($siteTitle, ENT_QUOTES, 'UTF-8') ?></h1>
        </div>
        <p class="mt-3 mx-auto nsg-hero-desc"><?= nl2br(htmlspecialchars($siteDescription, ENT_QUOTES, 'UTF-8')) ?></p>

        <!-- <div class="d-flex flex-wrap justify-content-center gap-3 mt-4">
          <a href="/download.php" class="btn btn-download-apk btn-lg px-4">Download Android APK</a>
          <a href="#history-showcase" class="btn nsg-btn-ghost btn-lg px-4">Explore Town History</a>
        </div> -->
      </div>
    </header>

    <main class="container-fluid nsg-container">
      <!-- HISTORY SPLIT SHOWCASE -->
      <section id="history-showcase" class="nsg-section">
        <div class="row g-4 g-xl-5 align-items-center">
          <div class="col-lg-6">
            <div class="nsg-split-stack">
              <div id="nsgSplitPhotoTrigger" class="nsg-split-media-frame" role="button" tabindex="0" aria-label="Open selected Guimba history">
                <img id="nsgSplitImage" src="assets/olscho.jpeg" alt="Guimba Heritage Landmark" class="nsg-split-img">
                <div class="nsg-split-caption-bar">
                  <span class="nsg-split-chip" id="nsgSplitTag">INSTITUTION</span>
                  <div class="fw-bold text-white fs-5 mt-1" id="nsgSplitName">Our Lady of the Sacred Heart College of Guimba</div>
                  <div class="small text-light opacity-75" id="nsgSplitMeta">Guimba, Nueva Ecija • Educational Heritage</div>
                  <div class="d-flex flex-wrap gap-2 mt-2">
                    <span class="nsg-split-pill" id="nsgSplitBadgePrimary">OLSHCO</span>
                    <span class="nsg-split-pill" id="nsgSplitBadgeSecondary">EDUCATIONAL HERITAGE</span>
                  </div>
                </div>
              </div>
            </div>

            <!-- Accessible Controls for Desktop & Mobile -->
            <div class="d-flex align-items-center justify-content-between mt-3 px-1">
              <div class="d-flex gap-2" id="nsgSplitDots" role="tablist" aria-label="History topics"></div>
              <div class="d-flex gap-2">
                <button type="button" id="nsgSplitPrev" class="nsg-mini-nav-btn" aria-label="Previous history topic">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <polyline points="15 18 9 12 15 6"></polyline>
                </svg>
              </button>
              <button type="button" id="nsgSplitNext" class="nsg-mini-nav-btn" aria-label="Next history topic">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <polyline points="9 18 15 12 9 6"></polyline>
                </svg>
              </button>
              </div>
            </div>
          </div>

          <div class="col-lg-6">
            <div class="nsg-kicker">GUIMBA HISTORY ARCHIVE</div>
            <h2 class="nsg-split-heading mt-2 mb-3" id="nsgSplitHeading">ACADEMIC ROOTS AND COMMUNITY LEGACY.</h2>
            <p class="nsg-paired-sub mb-4" id="nsgSplitDesc">
              Trace the historical milestones and lasting educational contribution of OLSHCO in Guimba. Click the photo or button below to read the full archive.
            </p>

            <div class="row g-2 g-sm-3 mb-4">
              <div class="col-4">
                <div class="nsg-stat-box h-100">
                  <div class="nsg-stat-num" id="nsgStatNum1">1/4</div>
                  <div class="nsg-stat-label" id="nsgStatLabel1">Heritage Topic</div>
                </div>
              </div>
              <div class="col-4">
                <div class="nsg-stat-box h-100">
                  <div class="nsg-stat-num" id="nsgStatNum2">OLSHCO</div>
                  <div class="nsg-stat-label" id="nsgStatLabel2">School Archive</div>
                </div>
              </div>
              <div class="col-4">
                <div class="nsg-stat-box h-100">
                  <div class="nsg-stat-num" id="nsgStatNum3">GUIMBA</div>
                  <div class="nsg-stat-label" id="nsgStatLabel3">Nueva Ecija</div>
                </div>
              </div>
            </div>

            <div class="d-flex flex-wrap gap-2">
              <a id="nsgSplitReadMore" href="index.php?page=olshco" class="btn btn-download-apk d-inline-flex align-items-center gap-2 px-4">
                <span>Read Full History</span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                  <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
              </a>
              <a href="index.php?page=barangays" class="btn nsg-btn-ghost px-3">Browse 64 Barangays</a>
            </div>
          </div>
        </div>
      </section>

      <!-- PAIRED GUIDE CARDS -->
      <section class="nsg-section">
        <div class="mb-4">
          <span class="nsg-kicker">LOCAL GUIDE &amp; HERITAGE</span>
          <h2 class="nsg-paired-title mt-1">EXPLORING GUIMBA MADE CLEAR AND SIMPLE.</h2>
          <p class="nsg-paired-sub mb-0">
            Verified local destinations, visitor reviews, and documented town history brought together in one portal.
          </p>
        </div>

        <div class="d-flex flex-column gap-3">
          <div class="row g-3 align-items-stretch position-relative">
            <div class="col-md-6">
              <div class="nsg-pair-left h-100">
                <div class="nsg-pair-tag nsg-tag-muted">BEFORE YOU GO</div>
                <div class="nsg-pair-heading">Unfamiliar local spots</div>
                <p class="nsg-pair-copy mb-0">Visitors and newcomers often don't know where scenic lakes, landmarks, or local spots are located.</p>
              </div>
            </div>
            <span class="nsg-pair-arrow d-none d-md-flex" aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </span>
            <div class="col-md-6">
              <div class="nsg-pair-right h-100">
                <div class="nsg-pair-tag nsg-tag-accent">WITH THE APP</div>
                <div class="nsg-pair-heading">Curated previews &amp; visitation logs</div>
                <p class="nsg-pair-copy mb-0">Browse destinations with descriptions, ratings, visitor feedback, and clear local details.</p>
              </div>
            </div>
          </div>

          <div class="row g-3 align-items-stretch position-relative">
            <div class="col-md-6">
              <div class="nsg-pair-left h-100">
                <div class="nsg-pair-tag nsg-tag-muted">BEFORE YOU GO</div>
                <div class="nsg-pair-heading">Scattered town history</div>
                <p class="nsg-pair-copy mb-0">Documented histories of Guimba, OLSHCO, the church, plaza, and all 64 barangays are spread out.</p>
              </div>
            </div>
            <span class="nsg-pair-arrow d-none d-md-flex" aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </span>
            <div class="col-md-6">
              <div class="nsg-pair-right h-100">
                <div class="nsg-pair-tag nsg-tag-accent">WITH THE WEB PORTAL</div>
                <div class="nsg-pair-heading">Dedicated history archives</div>
                <p class="nsg-pair-copy mb-0">Read organized historical stories and barangay records anytime on dedicated subpages.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- APP SCREENSHOTS STRIP -->
      <section id="app-screens" class="screenshots-section nsg-section">
        <div class="text-center">
          <span class="nsg-section-badge mb-2">Mobile Experience</span>
          <h2 class="section-title mb-2">App Interface Preview</h2>
          <p class="text-muted mb-4">Drag or swipe horizontally to inspect the Android application screens</p>

          <div class="nsg-tilt-strip" id="nsgFeaturesStrip" aria-label="App features gallery">
            <div class="nsg-tilt-track" id="nsgFeaturesTrack">
              <div class="nsg-tilt-card">
                <img src="secure-file.php?file=screen1.jpg&v=3" alt="Login Screen" class="img-fluid" loading="lazy">
                <p class="slide-caption">Login &amp; Authentication</p>
              </div>
              <div class="nsg-tilt-card">
                <img src="secure-file.php?file=screen2.jpg&v=3" alt="Register Screen" class="img-fluid" loading="lazy">
                <p class="slide-caption">Quick Registration</p>
              </div>
              <div class="nsg-tilt-card">
                <img src="secure-file.php?file=screen3.jpg&v=3" alt="Policy Agreement" class="img-fluid" loading="lazy">
                <p class="slide-caption">Policy Agreement</p>
              </div>
              <div class="nsg-tilt-card">
                <img src="secure-file.php?file=screen4.jpg&v=4" alt="Discover Places" class="img-fluid" loading="lazy">
                <p class="slide-caption">Discover Places</p>
              </div>
              <div class="nsg-tilt-card">
                <img src="secure-file.php?file=screen5.jpg&v=3" alt="Interactive Map" class="img-fluid" loading="lazy">
                <p class="slide-caption">Interactive Map</p>
              </div>
              <div class="nsg-tilt-card">
                <img src="secure-file.php?file=screen6.jpg&v=3" alt="Place Details" class="img-fluid" loading="lazy">
                <p class="slide-caption">Place Details &amp; Reviews</p>
              </div>
              <div class="nsg-tilt-card">
                <img src="secure-file.php?file=screen7.jpg&v=3" alt="Visitation Logs" class="img-fluid" loading="lazy">
                <p class="slide-caption">Visitation Logs</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- WONDERS OF GUIMBA CAROUSEL -->
      <section id="lakes" class="lakes-section nsg-section">
        <div class="text-center">
          <span class="nsg-section-badge mb-2">Eco-Tourism</span>
          <h2 class="section-title mb-2">Wonders of Guimba</h2>
          <p class="section-subtitle text-muted mb-4">Discover the beautiful natural scenery of Guimba</p>

          <div class="nsg-spotlight-stage" id="nsgWondersStage">
            <button type="button" class="nsg-edge-arrow nsg-edge-prev" id="nsgWonderPrev" aria-label="Previous wonder">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <polyline points="15 18 9 12 15 6"></polyline>
              </svg>
            </button>

            <div class="nsg-spotlight-track" id="nsgWondersTrack">
              <div class="nsg-spotlight-card" data-wonder-index="0">
                <img src="secure-file.php?file=lake1.jpg" alt="Lubaw Lake" class="img-fluid w-100">
                <div class="lake-name">Lubaw Lake</div>
              </div>
              <div class="nsg-spotlight-card" data-wonder-index="1">
                <img src="secure-file.php?file=lake2.jpg" alt="Felistina Lake" class="img-fluid w-100">
                <div class="lake-name">Felistina Lake</div>
              </div>
              <div class="nsg-spotlight-card" data-wonder-index="2">
                <img src="secure-file.php?file=lake3.jpg" alt="Nagpandayan Lake" class="img-fluid w-100">
                <div class="lake-name">Nagpandayan Lake</div>
              </div>
              <div class="nsg-spotlight-card" data-wonder-index="3">
                <img src="secure-file.php?file=lake4.jpg" alt="Kapungdulan Lake" class="img-fluid w-100">
                <div class="lake-name">Kapungdulan Lake</div>
              </div>
              <div class="nsg-spotlight-card" data-wonder-index="4">
                <img src="secure-file.php?file=lake5.jpg" alt="Tampac Uno Lake" class="img-fluid w-100">
                <div class="lake-name">Tampac Uno Lake</div>
              </div>
              <div class="nsg-spotlight-card" data-wonder-index="5">
                <img src="secure-file.php?file=lake6.jpg" alt="Nagcamarinan Lake" class="img-fluid w-100">
                <div class="lake-name">Nagcamarinan Lake</div>
              </div>
              <div class="nsg-spotlight-card" data-wonder-index="6">
                <img src="secure-file.php?file=lake7.jpg" alt="Tanggal Lake" class="img-fluid w-100">
                <div class="lake-name">Tanggal Lake</div>
              </div>
              <div class="nsg-spotlight-card" data-wonder-index="7">
                <img src="secure-file.php?file=lake8.jpg" alt="Galapon Lake" class="img-fluid w-100">
                <div class="lake-name">Galapon Lake</div>
              </div>
              <div class="nsg-spotlight-card" data-wonder-index="8">
                <img src="secure-file.php?file=lake9.jpg" alt="Pritil Waterfalls" class="img-fluid w-100">
                <div class="lake-name">Pritil Waterfalls</div>
              </div>
              <div class="nsg-spotlight-card" data-wonder-index="9">
                <img src="secure-file.php?file=lake10.jpg" alt="Partida Uno Dam" class="img-fluid w-100">
                <div class="lake-name">Partida Uno Dam</div>
              </div>
            </div>

            <button type="button" class="nsg-edge-arrow nsg-edge-next" id="nsgWonderNext" aria-label="Next wonder">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <polyline points="9 18 15 12 9 6"></polyline>
              </svg>
            </button>
          </div>

          <div class="nsg-wonder-dots mt-4" id="nsgWonderDots" aria-label="Wonder slides"></div>
        </div>
      </section>

      <!-- FEATURES SECTION -->
      <section id="features" class="features-section nsg-section">
        <div class="text-center">
          <h2 class="section-title mb-2">Why Choose Next Stop: Guimba</h2>
          <p class="section-subtitle text-muted mb-4 mb-lg-5">Everything you need to discover and experience the best local spots</p>

          <div class="row g-3 g-md-4 justify-content-center">
            <div class="col-12 col-md-4">
              <div class="feature-card h-100">
                <div class="feature-icon-wrapper mx-auto mb-3">
                  <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" fill="currentColor" viewBox="0 0 16 16" aria-hidden="true">
                    <path d="M8 16s6-5.686 6-10A6 6 0 0 0 2 6c0 4.314 6 10 6 10zm0-7a3 3 0 1 1 0-6 3 3 0 0 1 0 6z"/>
                  </svg>
                </div>
                <h3>Interactive Map</h3>
                <p class="mb-0">Explore Guimba effortlessly with pinned tourist spots, real-time directions, and categories.</p>
              </div>
            </div>

            <div class="col-12 col-md-4">
              <div class="feature-card h-100">
                <div class="feature-icon-wrapper mx-auto mb-3">
                  <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" fill="currentColor" viewBox="0 0 16 16" aria-hidden="true">
                    <path d="M4 0h8a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V2a2 2 0 0 1 2-2zm0 1a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1V2a1 1 0 0 0-1-1H4z"/>
                    <path d="M8 5a2 2 0 1 0 0 4 2 2 0 0 0 0-4z"/>
                  </svg>
                </div>
                <h3>Place Previews</h3>
                <p class="mb-0">View high-quality descriptions, video tours, ratings, and authentic visitor feedback before visiting.</p>
              </div>
            </div>

            <div class="col-12 col-md-4">
              <div class="feature-card h-100">
                <div class="feature-icon-wrapper mx-auto mb-3">
                  <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" fill="currentColor" viewBox="0 0 16 16" aria-hidden="true">
                    <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z"/>
                  </svg>
                </div>
                <h3>Ratings &amp; Comments</h3>
                <p class="mb-0">See community feedback, rate your favorite destinations, and leave reviews to guide other travelers.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- VIDEO SHOWCASES (SIDE BY SIDE ON DESKTOP, STACKED ON MOBILE) -->
      <section id="demo-video" class="nsg-section">
        <div class="row g-4">
          <div class="col-lg-6 text-center">
            <span class="nsg-section-badge mb-2">Scenic Tour</span>
            <h2 class="h3 fw-bold mb-3">Wonders of Guimba</h2>
            <div class="video-frame ratio ratio-16x9">
              <video controls preload="metadata" playsinline poster="assets/lakes.jpg">
                <source src="secure-file.php?file=lakes_showcase.mp4" type="video/mp4">
                Your browser does not support HTML5 video.
              </video>
            </div>
          </div>

          <div class="col-lg-6 text-center">
            <span class="nsg-section-badge mb-2">App Walkthrough</span>
            <h2 class="h3 fw-bold mb-3">See It In Action</h2>
            <div class="video-frame ratio ratio-16x9">
              <video controls preload="metadata" playsinline poster="assets/appdemo.jpg">
                <source src="secure-file.php?file=demo.mp4" type="video/mp4">
                Your browser does not support HTML5 video.
              </video>
            </div>
          </div>
        </div>
      </section>

      <!-- DOWNLOADS CTA BANNER -->
      <section id="downloads" class="downloads-section nsg-section">
        <div class="nsg-cta-banner mx-auto">
          <div class="row g-4 align-items-center text-center text-md-start">
            <div class="col-md-7">
              <span class="nsg-section-badge mb-2">Android Release</span>
              <h2 class="section-title mb-2">Ready to Explore Guimba?</h2>
              <p class="text-muted mb-3">Download the official Android APK to unlock offline-ready spot guides, interactive maps, and community reviews.</p>
              <a href="/download.php" class="btn btn-download-apk px-4 py-2">Download APK Now</a>
            </div>
            <div class="col-md-5">
              <div class="download-badge-card mx-auto text-center">
                <div class="download-icon mb-2">📥</div>
                <div id="total-downloads" class="display-5 fw-bold nsg-counter-value">
                  <?= number_format((int) $totalDownloads) ?>
                </div>
                <span class="text-muted small">Total Active Downloads</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- ABOUT OUR TEAM, PURPOSE & PLATFORM SCOPE -->
      <section id="about-team" class="about-team-section nsg-section">
        <div class="text-center mb-4 mb-lg-5 nsg-reveal">
          <span class="nsg-section-badge mb-2">Who We Are</span>
          <h2 class="section-title mb-2">About Next Stop: Guimba</h2>
          <p class="section-subtitle text-muted mx-auto nsg-about-lead">
            Meet the developers behind the platform, our mission for local tourism, and what we showcase for the community.
          </p>
        </div>

        <div class="row g-4 mb-5">
          <div class="col-lg-6 nsg-reveal">
            <div class="nsg-info-card h-100 text-start p-3 p-sm-4">
              <div class="d-flex align-items-center gap-3 mb-3">
                <div class="feature-icon-wrapper flex-shrink-0 mb-0 nsg-icon-sm">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 16 16" aria-hidden="true">
                    <path d="M8 16.016a7.5 7.5 0 0 0 1.962-14.74A1 1 0 0 0 9 0H7a1 1 0 0 0-.962 1.276A7.5 7.5 0 0 0 8 16.016zm6.5-7.5a6.5 6.5 0 1 1-13 0 6.5 6.5 0 0 1 13 0z"/>
                    <path d="m6.94 7.44 4.95-2.83-2.83 4.95-4.949 2.83 2.828-4.95z"/>
                  </svg>
                </div>
                <div>
                  <h3 class="h5 fw-bold mb-0 nsg-card-heading">Our Purpose</h3>
                  <span class="nsg-subtitle-tag">Smart Tourism &amp; Local Heritage</span>
                </div>
              </div>
              <p class="mb-3">
                Created by student developers from Guimba, <strong>Next Stop: Guimba</strong> bridges local tourism and digital heritage preservation through an accessible web portal and Android mobile application.
              </p>
              <p class="mb-0">
                Our goal is to empower residents, travelers, and researchers to explore scenic destinations, check visitor feedback, and learn the documented history of Guimba, OLSHCO, St. John the Evangelist Parish, Guimba Plaza, and all 64 barangays.
              </p>
            </div>
          </div>

          <div class="col-lg-6 nsg-reveal">
            <div class="nsg-info-card nsg-scope-highlight h-100 text-start p-3 p-sm-4">
              <div class="d-flex align-items-center gap-3 mb-3">
                <div class="feature-icon-wrapper flex-shrink-0 mb-0 nsg-icon-sm">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 16 16" aria-hidden="true">
                    <path d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14zm0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16z"/>
                    <path d="m8.93 6.588-2.29.287-.082.38.45.083c.294.07.352.176.288.469l-.738 3.468c-.194.897.105 1.319.808 1.319.545 0 1.178-.252 1.465-.598l.088-.416c-.2.176-.492.246-.686.246-.275 0-.375-.193-.304-.533L8.93 6.588zM9 4.5a1 1 0 1 1-2 0 1 1 0 0 1 2 0z"/>
                  </svg>
                </div>
                <div>
                  <h3 class="h5 fw-bold mb-0 nsg-card-heading">What We Showcase</h3>
                  <span class="nsg-subtitle-tag">Platform Scope &amp; Limitations</span>
                </div>
              </div>
              <p class="mb-3">
                To maintain accurate, curated local content, our website and app strictly showcase verified destinations and records within the <strong>Municipality of Guimba</strong>:
              </p>
              <ul class="list-unstyled mb-0 d-flex flex-column gap-2 nsg-scope-list">
                <li>
                  <span class="nsg-bullet-ok flex-shrink-0">✓</span>
                  <span><strong>Local Attractions &amp; Lakes:</strong> Curated tourist spots, nature lakes, and cultural places.</span>
                </li>
                <li>
                  <span class="nsg-bullet-ok flex-shrink-0">✓</span>
                  <span><strong>Community &amp; History:</strong> Interactive maps, visitation logs, user ratings, and LGU/NCCA-documented local histories.</span>
                </li>
                <li>
                  <span class="nsg-bullet-limit flex-shrink-0">!</span>
                  <span><strong>Scope Notice:</strong> We serve solely as an informational showcase—we do not process online payments, resort reservations, or destinations outside Guimba.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div class="text-center mb-4 nsg-reveal">
          <h3 class="fw-bold nsg-card-heading">Meet The Team</h3>
          <p class="text-muted small mb-0">The innovators behind Next Stop: Guimba</p>
        </div>

        <div class="row g-3 g-md-4 justify-content-center">
          <div class="col-12 col-sm-6 col-lg-3 nsg-reveal">
            <div class="nsg-team-card h-100 text-center p-3 p-md-4">
              <div class="nsg-avatar-ring mx-auto mb-3">
                <img src="assets/member1.jpg" alt="Nina Del Rosario" loading="lazy">
              </div>
              <h3 class="h6 fw-bold mb-1 nsg-card-heading">Nina Del Rosario</h3>
              <span class="nsg-team-role d-inline-block mb-2">Lead Developer &amp; UI / UX Designer</span>
              <p class="small text-muted mb-0">Full-stack web architecture/design, dynamic routing, and Android APK development.</p>
            </div>
          </div>

          <div class="col-12 col-sm-6 col-lg-3 nsg-reveal">
            <div class="nsg-team-card h-100 text-center p-3 p-md-4">
              <div class="nsg-avatar-ring mx-auto mb-3">
                <img src="assets/member2.jpg" alt="Aljon Corpuz" loading="lazy">
              </div>
              <h3 class="h6 fw-bold mb-1 nsg-card-heading">Aljon Corpuz</h3>
              <span class="nsg-team-role d-inline-block mb-2">Research &amp; QA</span>
              <p class="small text-muted mb-0">Local destination profiling, system testing, and ISO/IEC 25010 evaluation.</p>
            </div>
          </div>

          <div class="col-12 col-sm-6 col-lg-3 nsg-reveal">
            <div class="nsg-team-card h-100 text-center p-3 p-md-4">
              <div class="nsg-avatar-ring mx-auto mb-3">
                <img src="assets/member3.jpg" alt="Jerald Cabiao" loading="lazy">
              </div>
              <h3 class="h6 fw-bold mb-1 nsg-card-heading">Jerald Cabiao</h3>
              <span class="nsg-team-role d-inline-block mb-2">Research &amp; Data</span>
              <p class="small text-muted mb-0">Local destination profiling, lake showcases, and 64-barangay historical archives.</p>
            </div>
          </div>

          <div class="col-12 col-sm-6 col-lg-3 nsg-reveal">
            <div class="nsg-team-card h-100 text-center p-3 p-md-4">
              <div class="nsg-avatar-ring mx-auto mb-3">
                <img src="assets/member4.jpg" alt="Carlo Caseria" loading="lazy">
              </div>
              <h3 class="h6 fw-bold mb-1 nsg-card-heading">Carlo Caseria</h3>
              <span class="nsg-team-role d-inline-block mb-2">Documentation</span>
              <p class="small text-muted mb-0">Project documentation and archival verification.</p>
            </div>
          </div>
        </div>
      </section>
    </main>

<?php else: ?>
    <main class="container-fluid nsg-container nsg-subpage-main">
        <div class="card p-3 p-sm-4 p-lg-5 shadow-sm my-4 rounded-4 nsg-subpage-card" id="history-content-display">
            <div class="d-flex flex-wrap justify-content-between align-items-center gap-3 border-bottom pb-3 mb-4">
                <input type="hidden" id="router-page-type" value="<?= htmlspecialchars($currentPage, ENT_QUOTES, 'UTF-8') ?>">
                
                <nav class="nsg-subnav-tabs" aria-label="History archive sections">
                  <a href="index.php" class="nsg-subnav-btn d-inline-flex align-items-center gap-1">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                      <polyline points="15 18 9 12 15 6"></polyline>
                    </svg>
                    <span>Home</span>
                  </a>
                  <a href="index.php?page=olshco" class="nsg-subnav-btn <?= $currentPage === 'olshco' ? 'is-active' : '' ?>">OLSHCO</a>
                  <a href="index.php?page=church" class="nsg-subnav-btn <?= $currentPage === 'church' ? 'is-active' : '' ?>">Parish Church</a>
                  <a href="index.php?page=plaza" class="nsg-subnav-btn <?= $currentPage === 'plaza' ? 'is-active' : '' ?>">Plaza</a>
                  <a href="index.php?page=barangays" class="nsg-subnav-btn <?= $currentPage === 'barangays' ? 'is-active' : '' ?>">64 Barangays</a>
                </nav>

                <span class="nsg-kicker">HISTORY ARCHIVE • GUIMBA</span>
            </div>

            <div id="dynamic-content-target">
                <div class="text-center py-5">
                    <div class="spinner-border text-success" role="status"></div>
                    <p class="mt-2 text-muted">Loading historical archive...</p>
                </div>
            </div>
        </div>
    </main>
<?php endif; ?>

<footer class="text-center py-4 px-3 w-100">
  <div class="nsg-container mx-auto d-flex flex-column flex-sm-row justify-content-between align-items-center gap-2">
    <span>&copy; <?= date('Y') ?> Next Stop: Guimba. All rights reserved.</span>
    <!-- <span class="small opacity-75">Municipality of Guimba, Nueva Ecija</span> -->
  </div>
</footer>
</body>
</html>