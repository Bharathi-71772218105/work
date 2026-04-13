<?php
include 'configure.php';

if (isset($_GET['id'])) {
    $id = $_GET['id'];
    // Assuming status column is used for soft deletes based on the SELECT query in login.php
    $query = "UPDATE registers SET status = 1 WHERE id= '$id'";
    
    // If you don't use status for soft delete and want hard delete, uncomment the next line:
    // $query = "DELETE FROM registers WHERE register_no = '$id'";
    
    if (mysqli_query($connection, $query)) {
        header("Location: login.php");
        exit();
    } else {
        echo "Error deleting record: " . mysqli_error($connection);
    }
} else {
    header("Location: login.php");
    exit();
}
?>