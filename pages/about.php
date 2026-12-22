<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>DSA Visualizer - home</title>
    <link rel="stylesheet" href="../css/global.css?v=<?= filemtime(__DIR__ . '/../css/global.css') ?>" />
    <link rel="stylesheet" href="../css/home.css" />
    <script src="../js/global.js" defer></script>
    <script src="https://unpkg.com/lucide@0.468.0/dist/umd/lucide.js"></script>
  </head>
  <body>
    <?php require_once '../navbar.php'; ?>
    <main>
      <section class="hero">
        <h1>About</h1>
        <p>
          Our DSA visualizer will provide you with interactive insights on how the data structure 
          works in actuality. 
        </p>
        <h2>Why this website exists?</h2>
        <p>Although this project was intended for our semester project. We intend to help other
            fellow students grasp the concept of DSA along with us. We provide animations with as
            much accuracy as possible through our understanding, we are open to your feedback on
            how you think it will make it better.
        </p>
      </section>

      <div class="about" id="about"></div>
    </main>

    <footer></footer>
  </body>
</html>
