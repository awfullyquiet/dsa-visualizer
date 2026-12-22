<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>DSA Visualizer</title>
    <link rel="stylesheet" href="../css/global.css?v=<?= filemtime(__DIR__ . '/../css/global.css') ?>" />
    <link rel="stylesheet" href="../css/qarray.css?v=<?php echo filemtime('../css/qarray.css'); ?>" />

    <link
      rel="shortcut icon"
      href="../assets/icons/favicon.ico"
      type="image/x-icon"
    />

    <script src="../js/validation.js" defer></script>
    <script src="../js/visualizers/queue-array.js" defer></script>
    <script src="../js/global.js" defer></script>
    <script src="https://unpkg.com/lucide@0.468.0/dist/umd/lucide.js"></script>
  </head>
  <body>
  <?php require_once '../navbar.php'; ?>
    <main>
      <section class="page-intro">
        <h1>Queue using array</h1>
      </section>
      <div class="visualizer-workspace">
        <div class="control-panel" style="grid-area: box1">
          <section class="qarray-config card">
            <h2>Queue Configuration</h2>
            <label for="data-size">Queue size</label>
            <input
              type="number"
              name="data-size"
              id="data-size"
              class="form-control"
            />
            <span id="data-size-error" class="input-error-message"></span>
            <label for="input-values">Custom Queue</label>

            <input type="text" class="form-control" id="input-values" />
            <span id="input-values-error" class="input-error-message"></span>
            <button class="apply-qarray btn">Apply array</button>

            <hr />

            <button class="btn">Random Queue 🔀</button>
          </section>
          <section class="operation-control card">
            <h2>Operation Controls</h2>
            <label for="operation-menu">Select Operation</label>
            <select name="operation" class="form-control" id="operation-menu">
              <option value="enqueue">enqueue</option>
              <option value="dequeue">dequeue</option>
            </select>

            <input
              type="number"
              name="index"
              id="index-input"
              class="form-control"
              value="0"
            />
            <span id="index-input-error" class="input-error-message"></span>
            <label for="value-input">Enter value</label>
            <input
              type="number"
              name="value"
              id="value-input"
              class="form-control"
            />
            <span id="value-input-error" class="input-error-message"></span>
            <button class="btn">Execute</button>
          </section>
        </div>
        <div class="visualization-panel" style="grid-area: box2">
          <section class="display card">
            <h2>Queue Display</h2>
            <div class="qarray-container">
              <div class="qarray-track">
                <div
                  id="front-pointer"
                  class="queue-pointer front-pointer"
                  hidden
                >
                  FRONT
                  <span>↓</span>
                </div>

                <div
                  id="rear-pointer"
                  class="queue-pointer rear-pointer"
                  hidden
                >
                  REAR
                  <span>↓</span>
                </div>
                <!--formula for the line:  centerX = 30 + (index × 76) -->
                <svg class="arrow-layer">
                  <defs>
                    <marker
                      id="arrowhead"
                      markerWidth="6"
                      markerHeight="6"
                      refX="5"
                      refY="3"
                      orient="auto"
                    >
                      <path d="M 0 0 L 6 3 L 0 6 Z" fill="orange" />
                    </marker>
                  </defs>
                  <!--formula for the line:  centerX = 30 + (index × 76) -->
                  <path
                    id="movement-pointer"
                    d=""
                    stroke="orange"
                    stroke-width="3"
                    fill="none"
                    marker-end="url(#arrowhead)"
                  />
                </svg>
              </div>
            </div>
          </section>
          <div class="playback card">
            <button class="play-btn" id="play-button">▶</button>
          </div>
        </div>
        <section class="complexity card" style="grid-area: box3">
          <h2>Complexity Analysis</h2>
          <div class="complexity-container">
            <section class="time-complexity small-card">
              <h3>Time Complexity</h3>
              <h4>Inserting an Element</h4>
              <div class="time-container">
                <p>Best case</p>
                <span>O(1)</span>
                <p>Average case</p>
                <span>O(n)</span>
                <p>Worst case</p>
                <span>O(n)</span>
              </div>
              <h4>Deleting an Element</h4>
              <div class="time-container">
                <p>Best case</p>
                <span>O(1)</span>
                <p>Average case</p>
                <span>O(n)</span>
                <p>Worst case</p>
                <span>O(n)</span>
              </div>
            </section>
            <section class="space-complexity small-card">
              <h3>Space Complexity</h3>
              <p>Auxiliary space</p>
              <span>O(n)</span>
            </section>
          </div>
        </section>
      </div>
    </main>
    <footer></footer>
  </body>
</html>
