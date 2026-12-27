<?php
session_start();
if (isset($_SESSION['errors'])) {
    $errors = $_SESSION['errors'];
}
?>
<!DOCTYPE html>
<html lang="en">

<head>
    <title>Log In | DSA Visualizer</title>

    <link rel="icon" href="../assets/icons/icon.svg">
    <link rel="stylesheet" href="../css/global.css">
    <link rel="stylesheet" href="../css/auth.css">

    <script src="https://unpkg.com/lucide@0.468.0/dist/umd/lucide.js"></script>
    <script>
    const savedTheme = localStorage.getItem("theme") || "light";
    document.documentElement.setAttribute("data-theme", savedTheme);
</script>

    
</head>

<body>

    <main class="auth-container">

        <section class="auth-card">

            <div class="auth-header">
                <img
                    src="../assets/icons/icon.svg"
                    alt="DSA Visualizer"
                    class="auth-logo">

                <h1>Welcome back</h1>
                <p>Log in to your DSA Visualizer account.</p>
            </div>

            <?php
            if (isset($errors['login'])) {
                echo '<div class ="error-main"><p>' . $errors['login'] . '</div>';
            }
            ?>

            <form action="user-account.php" method="post" class="auth-form">

                <!-- Email -->
                <div class="form-group">

                    <label for="email">Email address</label>

                    <div class="input-wrapper">
                        <i data-lucide="mail"></i>

                        <input
                            type="email"
                            name="email"
                            id="email"
                            class="form-control"
                            placeholder="Enter your email"
                            autocomplete="username"
                            required>
                    </div>

                    <?php
                    if (isset($errors['email'])) {
                        echo '<div class ="error-main"><p>' . $errors['email'] . '</div>';
                    }
                    ?>

                </div>

                <!-- Password -->
                <div class="form-group">

                    <label for="password">Password</label>

                    <div class="input-wrapper">
                        <i data-lucide="lock"></i>

                        <input
                            type="password"
                            name="password"
                            id="password"
                            class="form-control"
                            placeholder="Enter your password"
                            autocomplete="current-password"
                            required>
                    </div>

                    <?php
                    if (isset($errors['password'])) {
                        echo '<div class ="error-main"><p>' . $errors['password'] . '</div>';
                    }
                    ?>

                </div>

                <button type="submit" name="log_in" class="btn auth-btn">
                    Log in
                    <i data-lucide="arrow-right"></i>
                </button>

            </form>

            <div class="auth-footer">
                <p>
                    Don't have an account?
                    <a href="signUp.php">Sign up</a>
                </p>
            </div>

        </section>

    </main>
    <script>
    lucide.createIcons();
</script>

</body>

</html>
<?php
if (isset($_SESSION['errors'])) {
    unset($_SESSION['errors']);
}
?>