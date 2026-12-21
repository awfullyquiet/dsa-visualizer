<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>DSA Visualizer - home</title>
    <link rel="stylesheet" href="css/global.css?v=<?php echo filemtime('css/global.css'); ?>" />
    <link rel="stylesheet" href="css/home.css" />
   <script src="js/global.js?v=<?php echo filemtime('js/global.js'); ?>" defer></script>
    <script src="https://unpkg.com/lucide@0.468.0/dist/umd/lucide.js"></script>
  </head>
  <body>
    <?php 
    require_once 'navbar.php';
     ?>
    <main>
      <section class="hero">
        <canvas id="hero-canvas"></canvas>
        <h1>Master Data Structures & Algorithms Visually</h1>
        <p>Visualize your DSA with us.</p>
      </section>
      <section class="carousel-section" id="visualizers">
        <div class="section-header">
          <h2>Explore Data Structures</h2>
          <div class="carousel-controls">
            <button class="prev-btn">
              <i data-lucide="chevron-left"></i>
            </button>

            <button class="next-btn">
              <i data-lucide="chevron-right"></i>
            </button>
          </div>
        </div>

        <div class="visualizer-grid">
          <div class="visualizer-card">
            <div class="card-preview">
              <div class="mini-array">
                <span>10</span>
                <span>20</span>
                <span class="shift">30</span>
                <span class="shift">40</span>
                <span class="empty"></span>
                <span class="new-value">25</span>
              </div>
            </div>

            <div class="card-content">
              <h3>Array</h3>
              <p>Explore how elements are stored, inserted and deleted.</p>
              <a href="pages/array.html">Explore →</a>
            </div>
          </div>

          <div class="visualizer-card">
            <div class="card-preview">
              <div class="mini-linkedlist">
                <div class="mini-node">
                  <span>10</span>
                  <span class="node-pointer">●</span>
                </div>

                <span class="mini-arrow">→</span>

                <div class="mini-node">
                  <span>20</span>
                  <span class="node-pointer">●</span>
                </div>

                <span class="mini-arrow">→</span>

                <div class="mini-node">
                  <span>30</span>
                  <span class="node-pointer">∅</span>
                </div>
              </div>
            </div>

            <div class="card-content">
              <h3>Linked List</h3>
              <p>Explore how nodes are connected using pointers.</p>
              <a href="pages/linkedlist.html">Explore →</a>
            </div>
          </div>

          <div class="visualizer-card">
            <div class="card-preview">
              <div class="mini-queue">
                <div class="mini-front">FRONT</div>
                <div class="mini-rear">REAR</div>

                <div class="queue-cell queue-old">10</div>
                <div class="queue-cell">20</div>
                <div class="queue-cell">30</div>

                <div class="queue-cell queue-empty">
                  <span class="queue-new">40</span>
                </div>

                <div class="queue-cell queue-empty"></div>
              </div>
            </div>

            <div class="card-content">
              <h3>Queue using Array</h3>
              <p>Explore FIFO operations using front and rear pointers.</p>
              <a href="pages/queue-array.html">Explore →</a>
            </div>
          </div>
          <div class="visualizer-card">
            <div class="card-preview">
              <div class="mini-stack">
                <div class="mini-top">TOP</div>

                <div class="stack-cell">10</div>
                <div class="stack-cell">20</div>
                <div class="stack-cell">30</div>

                <div class="stack-cell stack-empty">
                  <span class="stack-new">40</span>
                </div>
              </div>
            </div>

            <div class="card-content">
              <h3>Stack using Array</h3>
              <p>
                Explore LIFO operations using push, pop and the top pointer.
              </p>
              <a href="pages/stack-array.html">Explore →</a>
            </div>
          </div>
          <div class="visualizer-card">
            <div class="card-preview">
              <div class="mini-queue-list">
                <div class="qll-front">FRONT</div>
                <div class="qll-rear">REAR</div>

                <div class="qll-node qll-old-node">
                  <span>10</span>
                  <span class="qll-pointer">●</span>
                </div>

                <span class="qll-arrow qll-old-arrow">→</span>

                <div class="qll-node">
                  <span>20</span>
                  <span class="qll-pointer">
                    <span class="qll-null">∅</span>
                    <span class="qll-link">●</span>
                  </span>
                </div>

                <span class="qll-arrow qll-new-arrow">→</span>

                <div class="qll-node qll-new-node">
                  <span>30</span>
                  <span class="qll-pointer">∅</span>
                </div>
              </div>
            </div>

            <div class="card-content">
              <h3>Queue using Linked List</h3>
              <p>Explore FIFO operations using linked nodes and pointers.</p>
              <a href="pages/queue-linkedlist.html">Explore →</a>
            </div>
          </div>
          <div class="visualizer-card">
            <div class="card-preview">
              <div class="mini-stack-list">
                <div class="sll-top">TOP</div>

                <div class="sll-node sll-new-node">
                  <span>30</span>
                  <span class="sll-pointer">●</span>
                </div>

                <span class="sll-arrow sll-new-arrow">→</span>

                <div class="sll-node">
                  <span>20</span>
                  <span class="sll-pointer">●</span>
                </div>

                <span class="sll-arrow">→</span>

                <div class="sll-node">
                  <span>10</span>
                  <span class="sll-pointer">∅</span>
                </div>
              </div>
            </div>

            <div class="card-content">
              <h3>Stack using Linked List</h3>
              <p>
                Explore LIFO operations using linked nodes and the top pointer.
              </p>
              <a href="pages/stack-linkedlist.html">Explore →</a>
            </div>
          </div>
          <div class="visualizer-card hammer">
            <i data-lucide="hammer" class="lucide"></i>
            <h3>More DSA in progress...</h3>
            <p></p>
          </div>
        </div>
        <div class="carousel-indicators"></div>
      </section>
      <div class="visualizer-grid" id="visualizers">
        <div class="visualizer-card">
          <i data-lucide="brackets" class="lucide"></i>
          <h3>Array</h3>
          <p>Understand array, its insertion and deletion</p>
          <a href="pages/array.php">Go -></a>
        </div>
        <div class="visualizer-card">
          <i data-lucide="link" class="lucide"></i>
          <h3>Linked List</h3>
          <p>Understand Linked List, its insertion and deletion</p>
          <a href="pages/linkedlist.php">Go -></a>
        </div>
        <div class="visualizer-card">
          <i data-lucide="list" class="lucide"></i>
          <h3>Queue using array</h3>
          <p>Understand queue using array, its insertion and deletion</p>
          <a href="pages/queue-array.php">Go -></a>
        </div>
        <div class="visualizer-card">
          <i data-lucide="list" class="lucide"></i>
          <h3>Queue using linked list</h3>
          <p>Understand queue using linked list, its insertion and deletion</p>
          <a href="pages/queue-linkedlist.php">Go -></a>
        </div>
        <div class="visualizer-card">
          <i data-lucide="layers" class="lucide"></i>
          <h3>Stack using array</h3>
          <p>Understand stack using array, its insertion and deletion</p>
          <a href="pages/stack-array.php">Go -></a>
        </div>
        <div class="visualizer-card">
          <i data-lucide="layers" class="lucide"></i>
          <h3>Stack using linked list</h3>
          <p>Understand stack using linked list, its insertion and deletion</p>
          <a href="pages/stack-linkedlist.php">Go -></a>
        </div>
        <div class="visualizer-card hammer">
          <i data-lucide="hammer" class="lucide "></i>
          <h3>More DSA in progress...</h3>
          <p></p>
        </div>
      </div>
      <div class="about" id="about"></div>
    </main>
    <footer></footer>
  </body>
</html>
