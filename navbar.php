<?php
if (session_status() === PHP_SESSION_NONE) {
 session_start();}
$isLoggedIn = isset($_SESSION['user']);
$userName='';
$userEmail='';
$initials='';

if($isLoggedIn)
  {
    $userName = trim($_SESSION['user']['name'] ?? '');
    $userEmail= $_SESSION['user']['email'] ?? '';

    if($userName !=='')
      {
        $parts = preg_split('/\s+/',$userName);
      
    if(count($parts)>=2)
      {
        $firstLetter = substr($parts[0],0,1);
        $lastLetter = substr(end($parts),0,1);
        $initials=strtoupper($firstLetter.$lastLetter);
      }
      else
        {
          $initails=strtoupper(substr($parts[0],0,2));
        }
      }
  }
  //for path
  $basePath = basename(dirname($_SERVER['SCRIPT_NAME'])) === 'pages'
    ? '../'
    : '';
?>
<header>
  <nav>
    <div class="brand">
      <a href="<?= $basePath ?>index.php">
        <img src=""<?= $basePath ?>index.php"assets/icons/icon.svg" alt="logo" class="logo" />
      </a>
    </div>

    <div class="nav-right">
      <ul class="nav-links">
        <li><a href=""<?= $basePath ?>index.php"index.php">Home</a></li>
        <li><a href=""<?= $basePath ?>index.php"index.php#visualizers">Visualizers</a></li>
        <li><a href=""<?= $basePath ?>index.php"pages/about.php">About</a></li>

        <?php if (!$isLoggedIn): ?>
          <li><a href=""<?= $basePath ?>index.php"pages/signUp.php">Sign Up</a></li>
          <li><a href=""<?= $basePath ?>index.php"pages/log_in.php">Log in</a></li>
        <?php endif; ?>
      </ul>

      <?php if ($isLoggedIn): ?>
        <div class="profile-menu">
          <button
            type="button"
            class="avatar-btn"
            id="avatarBtn"
            title="<?php echo htmlspecialchars($userName); ?>"
          >
            <?php echo htmlspecialchars($initials); ?>
          </button>

          <div class="profile-dropdown" id="profileDropdown">
            <p class="profile-name"><?php echo htmlspecialchars($userName); ?></p>
            <p class="profile-email"><?php echo htmlspecialchars($userEmail); ?></p>
            <hr />
            <a href=""<?= $basePath ?>index.php"pages/log_out.php" class="logout-link">Log out</a>
          </div>
        </div>
      <?php endif; ?>

      <button class="theme-toggle">
        <i data-lucide="sun"></i> <i data-lucide="moon"></i>
      </button>
      <button class="menu-toggle">☰</button>
    </div>
  </nav>
</header>