
<!DOCTYPE html>
<html lang="en">
<head> 
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>login page</title>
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
    <form action="<?php htmlspecialchars($_SERVER["PHP_SELF"]);?>" method=post>
        <h1>Sign Up</h1>
        <label for =email>Email:</label>
        <input type=email name =email id = email required>
        <label for=username>Username:</label>
        <input type=text name=username id=username placeholder='enter your username'>
        <label for=password>Password:</label>
        <input type=password name=password id=password placeholder='enter your password'>
        <label for=confirm_password>Confirm password:</label>
        <input type =password name = confrim_password id =confirm_password
        required>
        <button name="sign in"n>Sign in</button>
    </form>
    </div> 
</body>
</html>