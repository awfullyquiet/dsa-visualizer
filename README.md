# DSA Visualizer

DSA Visualizer is a project we've been working on to help
other students like us understand how data is organized in
different data structures and how operations affect the
stored data through interactive visualizations.

We built this as our semester project and plan to continue
improving it over time. Currently, it only supports data
structure visualizations, but we plan to add algorithm
visualizations in the future.

## Live Demo:
[Try DSA Visualizer](https://dsa-visualizer.site.je/)

## Screenshots:
![homepage](path/to/image.png)

## Features:
- Interactive animations
- Custom data input
- Random data generation
- Input validation
- Time and space complexity analysis
- Light and dark mode
- User registration and login
- Responsive design
## Supported Visualizers
| Data Structure | Implementation | Operations | 
|----------------|----------------|------------|
| [Array](https://dsa-visualizer.site.je/pages/array.php) | Array | Insertion, Deletion | 
| [Linked List](https://dsa-visualizer.site.je/pages/linkedlist.php) | Linked List | Insertion at the end, Insertion at the begining, Insertion at the middle, Deletion at the end, Deletion at the begining, Deletion at the middle  |
| [Stack Using Array](https://dsa-visualizer.site.je/pages/stack-array.php) | Array | Push, Pop  | 
| [Stack Using Linked List](https://dsa-visualizer.site.je/pages/stack-linkedlist.php) | Linked List | Push, Pop | 
| [Queue Using Array](https://dsa-visualizer.site.je/pages/queue-array.php) | Array | Enqueue, Dequeue  | 
| [Queue Using Linked List](https://dsa-visualizer.site.je/pages/queue-linkedlist.php) | Linked List | Enqueue, Dequeue | 

## Tech Stack

- **Frontend** –  ![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
- **Backend** – ![PHP](https://img.shields.io/badge/PHP-777BB4?style=for-the-badge&logo=php&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-4479A1?style=for-the-badge&logo=mysql&logoColor=white)
- **Icons** – ![Lucide](https://img.shields.io/badge/Lucide-F56565?style=for-the-badge&logo=lucide&logoColor=white)
- **Hosting** – ![InfinityFree](https://img.shields.io/badge/InfinityFree-6C3BCA?style=for-the-badge)

## Installation and Setup

### Prerequisites

- [Git](https://git-scm.com/)
- [XAMPP](https://www.apachefriends.org/)
- A modern web browser

### Clone the Repository

Navigate to the XAMPP htdocs directory.

```bash
cd C:/xampp/htdocs
```

Clone the repository.

```bash
git clone https://github.com/awfullyquiet/dsa-visualizer.git
```
### Start the Local Server

1. Open the XAMPP Control Panel.
2. Start Apache and MySQL.

### Database Setup

1. Open [phpMyAdmin](http://localhost/phpmyadmin/).
2. Click on **New**.
3. Create a database named `dsa_visualizer`.
4. Select the newly created database.
5. Navigate to the **SQL** tab.
6. Execute the following SQL query.

```sql
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Configure Database Connection

Open `pages/dbconnection.php` and update the database
configuration according to your local environment.

```php
$host = "localhost";
$dbname = "dsa_visualizer";
$username = "root";
$password = "";
```

Make sure these values are used by the existing PDO connection.

### Run the Project

Open the following URL in your browser.

[http://localhost/dsa-visualizer/](http://localhost/dsa-visualizer/)

## Project Structure

```text
dsa-visualizer/
├── .github/
│   └── workflows/             # GitHub Actions workflows
├── assets/
│   ├── icons/                 # Logo and favicon
│   └── screenshots/           # Project screenshots
├── css/
│   ├── global.css             # Shared styles and themes
│   ├── home.css               # Homepage styles
│   ├── array.css              # Array styles
│   ├── linkedlist.css         # Linked list styles
│   ├── qarray.css             # Array-based queue styles
│   └── sarray.css             # Array-based stack styles
├── js/
│   ├── algorithms/            # Reserved for future algorithms
│   ├── visualizers/           # Visualization logic and animations
│   │   ├── array.js
│   │   ├── linkedlist.js
│   │   ├── queue-array.js
│   │   ├── queue-linkedlist.js
│   │   ├── stack-array.js
│   │   └── stack-linkedlist.js
│   ├── global.js              # Shared UI functionality
│   ├── home.js                # Homepage interactions
│   └── validation.js          # Input validation
├── pages/
│   ├── about.php
│   ├── array.php
│   ├── linkedlist.php
│   ├── queue-array.php
│   ├── queue-linkedlist.php
│   ├── stack-array.php
│   ├── stack-linkedlist.php
│   ├── dbconnection.php       # Database connection
│   ├── log_in.php             # Login page
│   ├── log_out.php            # Logout handler
│   ├── signUp.php             # Registration page
│   └── user-account.php       # Authentication logic
├── tests/
│   └── array.test.js          # Array tests
├── index.php                  # Homepage
├── navbar.php                 # Shared navigation bar
└── README.md                  # Project documentation
```
## Future Improvements

- [ ] Sorting algorithms
- [ ] Searching algorithms
- [ ] Quiz system
- [ ] User progress tracking

## Contributors

- [@awfullyquiet](https://github.com/awfullyquiet)
- [@yoake](https://github.com/yoake)

## License

This project is licensed under the [MIT License](LICENSE).

