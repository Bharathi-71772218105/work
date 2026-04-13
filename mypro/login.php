<?php
 include 'configure.php';

if (isset($_POST['register'])) {
    $name        = $_POST['user'];
    $reg_no      = $_POST['reg_no'];
    $stream      = $_POST['stream'];
    $email       = $_POST['email'];
    $address     = $_POST['address'];
    $gender      = $_POST['gender'];
    $phone       = $_POST['phone_no'];
    $age         = $_POST['age'];
    $course      = $_POST['course'];
    $duration    = $_POST['duration'];
    $college     = $_POST['college'];
    $course_mode = $_POST['course_mode'];

    $query="INSERT INTO registers(register_no,name,
            stream,email_id,address,gender,phone_number,age,course,duration,college,college_mode) VALUES('$reg_no', '$name', '$stream', '$email', '$address', '$gender', '$phone', '$age', '$course', '$duration', '$college', '$course_mode')";
    if (mysqli_query($connection, $query)) {
        echo " Data inserted successfully";
    }
}
$select="SELECT *FROM Registers where status=0";
$result=mysqli_query($connection,$select);

if (mysqli_num_rows($result) > 0) {

    echo "<h2>Student Registered Records</h2>";

    echo "<table border='1' cellpadding='10'>";
    echo "<tr>
            <th>Reg No</th>
            <th>Name</th>
            <th>Stream</th>
            <th>Email</th>
            <th>Address</th>
            <th>Gender</th>
            <th>Phone</th>
            <th>Age</th>
            <th>Course</th>
            <th>Duration</th>
            <th>College</th>
            <th>Mode</th>
            <th>Action</th>
          </tr>";


    while ($row = mysqli_fetch_assoc($result)) {
        echo "<tr>
                <td>{$row['register_no']}</td>
                <td>{$row['name']}</td>
                <td>{$row['stream']}</td>
                <td>{$row['email_id']}</td>
                <td>{$row['address']}</td>
                <td>{$row['gender']}</td>
                <td>{$row['phone_number']}</td>
                <td>{$row['age']}</td>
                <td>{$row['course']}</td>
                <td>{$row['duration']}</td>
                <td>{$row['college']}</td>
                <td>{$row['college_mode']}</td>
                 <td>
                 <a href='edit.php?id={$row['id']}'>Edit</a>
                 <a href='delete.php?id={$row['id']}'>Delete</a>
                 </td>
              </tr>";
    }

    echo "</table>";

} else {
    echo "No records found";
}

?>
