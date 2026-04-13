<?php
$host="localhost";
$db_user="root";
$db_pw="";
$db="crud";

$connection=mysqli_connect($host,$db_user,$db_pw,$db,3308);
if(!$connection){
    die("connection failed: ".mysqli_connect_error());
}
?>