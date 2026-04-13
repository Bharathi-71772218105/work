<?php
include 'configure.php';

if (isset($_GET['id'])) {
    $id = $_GET['id'];
    $result = mysqli_query($connection, "SELECT * FROM registers WHERE id='$id'");
    if (mysqli_num_rows($result) > 0) {
        $row = mysqli_fetch_assoc($result);
    } else {
        echo "Candidate not found.";
        exit;
    }
} else {
    echo "No ID provided.";
    exit;
}

if ($_SERVER['REQUEST_METHOD'] == 'POST' && isset($_POST['update'])) {
    $name        = $_POST['user'];
    $stream      = $_POST['stream'];
    $email       = $_POST['email'];
    $address     = $_POST['address'];
    $gender      = $_POST['gender'];
    $phone       = $_POST['phone_number'];
    $age         = $_POST['age'];
    $course      = $_POST['course'];
    $duration    = $_POST['duration'];
    $college     = $_POST['college'];
    $course_mode = $_POST['college_mode'];
    $reg_no      = $_POST['register_no']; // Using hidden or readonly field

    $update_query = "UPDATE registers SET 
        name='$name', 
        stream='$stream', 
        email_id='$email', 
        address='$address', 
        gender='$gender', 
        phone_number='$phone', 
        age='$age', 
        course='$course', 
        duration='$duration', 
        college='$college', 
        course_mode='$course_mode' 
        WHERE id='$id'";

    if (mysqli_query($connection, $update_query)) {
        echo "<script>alert('Data updated successfully'); window.location.href='login.php';</script>";
        exit;
    } else {
        echo "Error updating record: " . mysqli_error($connection);
    }
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Edit Candidate</title>
    <link rel="stylesheet" href="style.css"/>
    <style>
        body {
            font-family: Arial, sans-serif;
            background-color: #295ba6;
            margin: 0;
            padding: 0;
        }

        h1 {
            text-align: center;
            margin-top: 20px;
            color: #ffffff;
        }

        form {
            width: 400px;
            margin: 30px auto;
            padding: 20px;
            background-color: #ffffff;
            border-radius: 10px;
            box-shadow: 0px 0px 10px rgba(0,0,0,0.1);
        }

        input, select {
            width: 100%;
            padding: 8px;
            margin-top: 5px;
            border-radius: 5px;
            border: 1px solid #ccc;
            box-sizing: border-box;
        }

        input[type="radio"] {
            width: auto;
            margin-right: 5px;
        }

        button {
            width: 100%;
            padding: 10px;
            background-color: #007bff;
            color: white;
            border: none;
            border-radius: 5px;
            font-size: 16px;
            cursor: pointer;
            margin-top: 15px;
        }

        button:hover {
            background-color: #0056b3;
        }
        
        .back-link {
            display: block;
            text-align: center;
            margin-top: 10px;
            color: #007bff;
            text-decoration: none;
        }

        br {
            line-height: 15px;
        }
    </style>
</head>
<body>
    <h1>Edit Candidate Registration</h1>
    <form method="post" action="edit.php?id=<?php echo htmlspecialchars($id); ?>">
        Name:<input name="user" type="text" value="<?php echo htmlspecialchars($row['name']); ?>" required><br><br>
        
        <!-- Registration number is kept readonly so the user can't accidentally change their primary identifier -->
        register_no:<input name="reg_no" type="number" value="<?php echo htmlspecialchars($row['register_no']); ?>" readonly style="background-color: #e9ecef;"><br><br>
        
        stream:<input name="stream" type="text" value="<?php echo htmlspecialchars($row['stream']); ?>" required><br><br>
        email_id:<input name="email" type="email" value="<?php echo htmlspecialchars($row['email_id']); ?>" required><br><br>
        Address:<input name="address" type="text" value="<?php echo htmlspecialchars($row['address']); ?>" required><br><br>
        
        Gender:<br>
        <input name="gender" type="radio" value="male" <?php if($row['gender'] == 'male') echo 'checked'; ?>>Male
        <input name="gender" type="radio" value="female" <?php if($row['gender'] == 'female') echo 'checked'; ?>>Female<br><br>
        
        phone_number:<input name="phone_no" type="number" value="<?php echo htmlspecialchars($row['phone_number']); ?>" required><br><br>
        Age:<input name="age" type="number" value="<?php echo htmlspecialchars($row['age']); ?>" required><br><br>
        
        course:
        <select name="course">
            <option value="">select course</option>
            <option value="java" <?php if(strtolower($row['course']) == 'java') echo 'selected'; ?>>Java</option>
            <option value="php" <?php if(strtolower($row['course']) == 'php') echo 'selected'; ?>>PHP</option>
            <option value="python" <?php if(strtolower($row['course']) == 'python') echo 'selected'; ?>>Python</option>
            <option value="c" <?php if(strtolower($row['course']) == 'c') echo 'selected'; ?>>C</option>
        </select><br><br>
        
        duration:<input name="duration" type="number" value="<?php echo htmlspecialchars($row['duration']); ?>" required><br><br>
        college:<input name="college" type="text" value="<?php echo htmlspecialchars($row['college']); ?>" required><br><br>
        
        course_mode:
        <select name="course_mode">
            <option value="">Select Mode</option>
            <option value="Full-time" <?php if(strcasecmp($row['college_mode'], 'full-time') == 0) echo 'selected'; ?>>Full-time</option>
            <option value="Part-time" <?php if(strcasecmp($row['college_mode'], 'part-time') == 0) echo 'selected'; ?>>Part-time</option>
            <option value="Online" <?php if(strcasecmp($row['college_mode'], 'online') == 0) echo 'selected'; ?>>Online</option>
        </select><br><br>
        
        <button type="submit" name="update">Update</button>
        <a href="login.php" class="back-link">Cancel</a>
    </form>
</body>
</html>