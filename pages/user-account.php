<?php
require_once 'dbconnection.php';

session_start();
$errors=[];
if($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['sign_up']))
    {
        $email = filter_input(INPUT_POST,'email',FILTER_SANITIZE_EMAIL);
        $name = $_POST['name'];
        $password = $_POST['password'];
        $confirm_password = $_POST['confirm_password'];
        $created_at =date('Y-m-d H:i:s');

        if(!filter_var($email,FILTER_VALIDATE_EMAIL))
            {
                $errors['email']='Invalid email format.';
            }
        if(empty($name))
            {
                $errors['name']='Name is required.';
            }
        if(strlen($password)<8)
            {
                $errors['password']='Password must be at least 8 characters long.';
            }
        if($password !== $confirm_password)
            {
                $errors['confirm_password']= 'Password do not match.';
            }
        $stmt = $pdo->prepare('SELECT id FROM users WHERE email=:email');
        $stmt ->execute(['email'=>$email]);
        if($stmt->fetch())
            {
                $errors['user_exist']='Email is already registered.';
            }
        if(!empty($errors))
            {
                $_SESSION['errors'] = $errors;
                header('Location: signUp.php');
                exit();
            }
            $hashPassword = password_hash($password,PASSWORD_BCRYPT);
            $stmt = $pdo->prepare('INSERT INTO users(email,password,name,created_at)
                VALUES(:email,:password,:name,:created_at)');
                $stmt->execute([
                    'email' => $email,
                    'password' => $hashPassword,
                    'name' => $name,
                    'created_at' => $created_at
                ]);

                $_SESSION['user'] = [
                    'id' => $pdo->lastInsertId(),
                    'email' => $email,
                    'name' => $name,
                    'created_at' => $created_at
                ];

header('Location: ../index.php');
exit();
    }    
    if($_SERVER['REQUEST_METHOD']==='POST' && isset($_POST['log_in'])) 
        {
            $email = filter_input(INPUT_POST,'email',FILTER_SANITIZE_EMAIL);
            $password = $_POST['password'];
            if(!filter_var($email,FILTER_VALIDATE_EMAIL))
                {
                    $errors ['email'] ='Ivalid email format';
                }
                if(empty($password))
                    {
                        $errors['password']='Password cannot be empty';
                    }
                    if(!empty($errors))
                        {
                            $_SESSION['errors']=$errors;
                            header('location: log_in.php');
                            exit();
                        }
             $stmt = $pdo->prepare('SELECT * FROM users WHERE email=:email');
             $stmt ->execute(['email'=>$email]);
             $user = $stmt->fetch();

             if($user && password_verify($password,$user['password']))
                {
                    $_SESSION['user']=
                    [
                        'id'=>$user['id'],
                        'email'=>$user['email'],
                        'name'=>$user['name'],
                        'created_at'=>$user['created_at']

                    ];
                    header('Location: ../index.php');
                    exit();
                }
                else{
                    $errors['login']='Invalid email or password';  
                    $_SESSION['errors']=$errors;
                    header('Location: log_in.php');
                    exit();             
                    }
        }      
    ?>