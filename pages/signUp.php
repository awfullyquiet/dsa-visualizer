<?php
 session_start();
 if(isset($_SESSION['errors']))
    {
        $errors=$_SESSION['errors'];
    }
?>
<!doctype html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Sign up | DSA Visualizer</title>
    <link rel="icon" href="../assets/icons/icon.svg">
    <script>
        try {
            document.documentElement.dataset.theme = localStorage.getItem("theme") || "light";
        } catch {}
    </script>
    <link rel="stylesheet" href="../css/global.css">
    <link rel="stylesheet" href="../css/auth.css">
    <script src="https://unpkg.com/lucide@0.468.0/dist/umd/lucide.js" defer></script>
    <style>
        .signup .auth-card { gap: 18px; }
        .signup .auth-form { gap: 16px; }
        .signup .auth-logo { width: 52px; height: 52px; }
        .signup .error { color: #b91c1c; font-size: 14px; }
        [data-theme="dark"] .signup .error { color: #fca5a5; }
        .signup .form-group:has(.error) .input-wrapper { border-color: #ef4444; }
        .signup .message:empty { display: none; }
        .signup .message .error-main {
            padding: 10px;
            color: #b91c1c;
            background: rgba(239,68,68,.1);
            border-radius: 10px;
            font-size: 14px;
            text-align: center;
        }
        [data-theme="dark"] .signup .message .error-main { color: #fca5a5; }
        .signup .auth-footer a { display: inline-block; }
    </style>
</head>
<body>
    <main class="auth-container signup">
        <article class="auth-card" aria-labelledby="signup-title">
            <div class="auth-header">
                <a href="../index.php" aria-label="DSA Visualizer home">
                    <img src="../assets/icons/icon.svg" alt="" class="auth-logo">
                </a>
                <h1 id="signup-title">Create your account</h1>
                <p>Sign up for DSA Visualizer.</p>
            </div>

            <section class="message" role="alert"><?php
        if(isset($errors['user_exist']))
            {
                echo '<div class ="error-main"> <p>'.$errors['user_exist'].'</p </div>';
            }
        ?></section>

            <form action="user-account.php" method="post" class="auth-form">
                <div class="form-group">
                    <label for="email">Email address</label>
                    <div class="input-wrapper">
                        <i data-lucide="mail" aria-hidden="true"></i>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            class="form-control"
                            placeholder="you@example.com"
                            autocomplete="email"
                            aria-describedby="email-error"
                            maxlength="255"
                            required
                        >
                    </div>
                    <section id="email-error" class="message" role="alert"><?php
        if(isset($errors['email']))
            {
                echo '<div class ="error"> <p>'.$errors['email'].'</p </div>';
            }
        ?></section>
                </div>

                <div class="form-group">
                    <label for="name">Username</label>
                    <div class="input-wrapper">
                        <i data-lucide="user" aria-hidden="true"></i>
                        <input
                            type="text"
                            id="name"
                            name="name"
                            class="form-control"
                            placeholder="Enter your username"
                            autocomplete="nickname"
                            aria-describedby="name-error"
                            maxlength="100"
                            required
                        >
                    </div>
                    <section id="name-error" class="message" role="alert"><?php
        if(isset($errors['name']))
            {
                echo '<div class ="error"> <p>'.$errors['name'].'</p </div>';
            }
        ?></section>
                </div>

                <div class="form-group">
                    <label for="password">Password</label>
                    <div class="input-wrapper">
                        <i data-lucide="lock" aria-hidden="true"></i>
                        <input
                            type="password"
                            id="password"
                            name="password"
                            class="form-control"
                            placeholder="At least 8 characters"
                            autocomplete="new-password"
                            aria-describedby="password-error"
                            minlength="8"
                            required
                        >
                    </div>
                    <section id="password-error" class="message" role="alert"><?php
        if(isset($errors['password']))
            {
                echo '<div class ="error"> <p>'.$errors['password'].'</p </div>';
            }
        ?></section>
                </div>

                <div class="form-group">
                    <label for="confirm_password">Confirm password</label>
                    <div class="input-wrapper">
                        <i data-lucide="lock-keyhole" aria-hidden="true"></i>
                        <input
                            type="password"
                            id="confirm_password"
                            name="confirm_password"
                            class="form-control"
                            placeholder="Repeat your password"
                            autocomplete="new-password"
                            aria-describedby="confirm_password-error"
                            minlength="8"
                            required
                        >
                    </div>
                    <section id="confirm_password-error" class="message" role="alert"><?php
        if(isset($errors['confirm_password']))
            {
                echo '<div class ="error"> <p>'.$errors['confirm_password'].'</p </div>';
            }
        ?></section>
                </div>

                <button type="submit" name="sign_up" value="1" class="btn auth-btn">
                    Create account
                    <i data-lucide="arrow-right" aria-hidden="true"></i>
                </button>
            </form>

            <div class="auth-footer">
                <p>Already have an account? <a href="log_in.php">Log in</a></p>
            </div>
        </article>
    </main>

    <script>
        document.addEventListener("DOMContentLoaded", () => {
            window.lucide?.createIcons();
            const password = document.getElementById("password");
            const confirm = document.getElementById("confirm_password");
            function checkPasswords() {
                const mismatch = confirm.value && password.value !== confirm.value;
                confirm.setCustomValidity(mismatch ? "Passwords do not match." : "");
            }
            password.addEventListener("input", checkPasswords);
            confirm.addEventListener("input", checkPasswords);
        });
    </script>
</body>
</html>
<?php
if(isset($_SESSION['errors']))
    {
        unset($_SESSION['errors']);
    }
?>