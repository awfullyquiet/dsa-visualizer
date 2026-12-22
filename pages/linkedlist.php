<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>DSA Visualizer</title>
    <link rel="stylesheet" href="../css/global.css?v=<?= filemtime(__DIR__ . '/../css/global.css') ?>" />
    <link rel="stylesheet" href="../css/linkedlist.css?v=<?php echo filemtime('../css/linkedlist.css'); ?> "/>

    <link
      rel="shortcut icon"
      href="../assets/icons/favicon.ico"
      type="image/x-icon"
    />

    <script src="../js/validation.js" defer></script>
    <script src="../js/visualizers/linkedlist.js?v=<?php echo filemtime('../js/visualizers/linkedlist.js'); ?>" defer></script>
    <script src="../js/global.js" defer></script>
    <script src="https://unpkg.com/lucide@0.468.0/dist/umd/lucide.js"></script>
  </head>
  <body>
    <?php require_once '../navbar.php'; ?>
    <main>
      <section class="page-intro">
        <h1>Linked List</h1>
      </section>
      <div class="visualizer-workspace">
        <div class="control-panel" style="grid-area: box1">
          <section class="linkedlist-config card">
            <h2>Linked List Configuration</h2>
            
            <label for="input-values">Custom Linked List</label>

            <input
              type="text"
              class="form-control"
              id="input-values"
              
            />
            <span id="errorMsg" style="color: red; font-size: 0.9em"></span>
            <button class="apply-linkedlist btn">Apply linked list</button>

            <hr />

            <button class="btn">Random Linked List 🔀</button>
          </section>
          <section class="operation-control card">
            <h2>Operation Controls</h2>
            <label for="operation-menu">Select Operation</label>
            <select name="operation" class="form-control" id="operation-menu">
              <option value="insertion-end">Insertion at the end</option>
              <option value="insertion-beginning">Insertion at the beginning</option>
              <option value="deletion-end">Deletion at the end</option>
              <option value="deletion-beginning">Deletion at the beginning</option>
              <option value="deletion-middle">Deletion at the middle</option>
              <option value="insertion-at-any">Insertion at any position</option>
            </select>
            <label for="index-input">Enter position</label>
            <input
              type="number"
              name="index"
              id="index-input"
              class="form-control"
            />
            <span id="index-input-error"></span>
            <label for="value-input">Enter value</label>
            <input
              type="number"
              name="value"
              id="value-input"
              class="form-control"
            />
            <span id="value-input-error"></span>
            <button class="btn">Execute</button>
          </section>
        </div>
        <div class="visualization-panel" style="grid-area: box2">
          <section class="display card">
            <h2>Linked List Display</h2>
            <div class="linkedlist-container">
              <div class="linkedlist-track">
                <svg class="pointer-layer">
                  <defs>
                    <marker
                      id="list-arrowhead"
                      markerWidth="6"
                      markerHeight="6"
                      refX="5"
                      refY="3"
                      orient="auto"
                    >
                      <path d="M 0 0 L 6 3 L 0 6 Z" fill="context-stroke" />
                    </marker>
                  </defs>
                </svg>
            </div>
            </div>
          </section>
          <div class="information-div"></div>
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
