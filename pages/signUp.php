<?php
 session_start();
 if(isset($_SESSION['errors']))
    {
        $errors=$_SESSION['errors'];
    }
?>
<!DOCTYPE html>
<html lang="en">
<head> 
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Sign up page</title>
    <style>
        *{
    margin:0;
    padding:0;
    box-sizing: border-box;
}
body
{
    background-color:rgb(220, 214, 207);
    display:flex;
    justify-content: center;
    align-items: center;
    height:100vh;
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}
.container
{
    height:500px;
    width:500px;
    padding:20px;
    background-color: azure;
    border-radius: 20px;
}
h1{
    text-align: center;
    color:rgb(47, 103, 103);
    margin-bottom: 5px;
}
input
{
    display:block;
    width:100%;
    margin-bottom: 30px;
    height: 25px;
    padding: 5px;
    border-radius: 5px;
    border:1px solid;
}
label
{
    font-size: 20px;
    font-weight: 600;
}
button
{
    width:100%;
    padding:5px;
    background-color: antiquewhite;
    font-size: 15px;
    border:1px solid;
    border-radius:5px;
    cursor:pointer;
}
    </style>
</head>
<body>
    <div class='container'>
          <?php
        if(isset($errors['user_exist']))
            {
                echo '<div class ="error-main"> <p>'.$errors['user_exist'].'</p </div>';
            }
        ?>
    <form action="user-account.php" method=post>
        <h1>Sign Up</h1>
        <label for =email>Email:</label>
        <input type=email name =email id = email required>
           <?php
        if(isset($errors['email']))
            {
                echo '<div class ="error"> <p>'.$errors['email'].'</p </div>';
            }
        ?>
        <label for=name>Username:</label>
        <input type=text name=name id=name placeholder='enter your username'>
           <?php
        if(isset($errors['name']))
            {
                echo '<div class ="error"> <p>'.$errors['name'].'</p </div>';
            }
        ?>
        <label for=password>Password:</label>
        <input type=password name=password id=password placeholder='enter your password'>
           <?php
        if(isset($errors['password']))
            {
                echo '<div class ="error"> <p>'.$errors['password'].'</p </div>';
            }
        ?>
        <label for=confirm_password>Confirm password:</label>
        <input type =password name = confirm_password id =confirm_password
        required>
           <?php
        if(isset($errors['confirm_password']))
            {
                echo '<div class ="error"> <p>'.$errors['confirm_password'].'</p </div>';
            }
        ?>
        <button name="sign_up"n>Sign up</button>
    </form>
    </div> 
</body>
</html>
<?php
if(isset($_SESSION['errors']))
    {
        unset($_SESSION['errors']);
    }
?>