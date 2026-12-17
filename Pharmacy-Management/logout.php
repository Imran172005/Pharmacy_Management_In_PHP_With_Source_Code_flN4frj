<?php
  // Start the session
  session_start();

  // Include DB connection
  require "php/db_connection.php";

  // If database connection is successful
  if ($con) {
    // Update login status in database
    $query = "UPDATE admin_credentials SET IS_LOGGED_IN = 'false'";
    $result = mysqli_query($con, $query);

    // Optional: log an error if the query fails
    if (!$result) {
      error_log("Logout query failed: " . mysqli_error($con));
    }
  } else {
    error_log("Database connection failed");
  }

  // Destroy session variables
  session_unset();
  session_destroy();

  // Redirect to login page
  header("Location: login.php");
  exit();
?>
