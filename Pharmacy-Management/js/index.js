var isAdmin = "false";

function validate() {
  var uname = document.forms["login-form"]["username"].value;
  var pswd = document.forms["login-form"]["password"].value;
  var xhttp = new XMLHttpRequest();
  xhttp.onreadystatechange = function() {
    if (xhttp.readyState === 4 && xhttp.status === 200) {
      isAdmin = xhttp.responseText.trim(); // .trim() removes any newline
      validateCredentials(); // call after receiving response
    }
  };
  xhttp.open("GET", "php/validateCredentials.php?action=is_admin&uname=" + encodeURIComponent(uname) + "&pswd=" + encodeURIComponent(pswd), true);
  xhttp.send();
}

function validateCredentials() {
  if (isAdmin === "true") {
    document.forms["login-form"].submit();
  } else {
    alert("Username or password invalid!");
  }
}

function validateAndSetup() {
  var pharmacy_name = document.getElementById('pharmacy_name');
  var address = document.getElementById('address');
  var email = document.getElementById('email');
  var contact_number = document.getElementById('contact_number');
  var username = document.getElementById('username');
  var password = document.getElementById('password');
  var confirm_password = document.getElementById('confirm_password');

  if (!validateName(pharmacy_name.value, 'pharmacy_name_error'))
    pharmacy_name.focus();
  else if (!validateAddress(address.value, 'address_error'))
    address.focus();
  else if (!notNull(email.value, 'email_error'))
    email.focus();
  else if (!validateContactNumber(contact_number.value, 'contact_number_error'))
    contact_number.focus();
  else if (!notNull(username.value, 'username_error'))
    username.focus();
  else if (username.value.includes(' ')) {
    showError('username_error', "mustn't contain spaces!");
    username.focus();
  }
  else if (password.value.includes(' ')) {
    showError('password_error', "mustn't contain spaces!");
    password.focus();
  }
  else if (password.value.length < 6) {
    showError('password_error', "must be at least 6 characters!");
    password.focus();
  }
  else if (password.value !== confirm_password.value) {
    hideError('password_error');
    showError('confirm_password_error', "Password mismatch!");
    confirm_password.focus();
  }
  else {
    hideError('confirm_password_error');
    var confirmation = prompt("Please type 'CONFIRM' below to complete setup!");
    if (confirmation === "CONFIRM") {
      var xhttp = new XMLHttpRequest();
      xhttp.onreadystatechange = function() {
        if (xhttp.readyState === 4 && xhttp.status === 200) {
          alert(xhttp.responseText);
        }
      };
      xhttp.open("GET", "php/validateCredentials.php?action=store_admin_info" +
        "&pharmacy_name=" + encodeURIComponent(pharmacy_name.value) +
        "&address=" + encodeURIComponent(address.value) +
        "&email=" + encodeURIComponent(email.value) +
        "&contact_number=" + encodeURIComponent(contact_number.value) +
        "&username=" + encodeURIComponent(username.value) +
        "&password=" + encodeURIComponent(password.value), true);
      xhttp.send();
      return true;
    }
  }
  return false;
}

function isSetupDone() {
  var xhttp = new XMLHttpRequest();
  xhttp.onreadystatechange = function() {
    if (xhttp.readyState === 4 && xhttp.status === 200) {
      if (xhttp.responseText.trim() === "true") {
        window.location.href = "http://localhost/Pharmacy-Management/login.php";
      }
    }
  };
  xhttp.open("GET", "php/validateCredentials.php?action=is_setup_done", true);
  xhttp.send();
}

function displayForgotPasswordForm() {
  document.getElementById("forgot-password-form").style.display = "block";
  document.getElementById("login-form").style.display = "none";
}

function displayLoginForm() {
  document.getElementById("forgot-password-form").style.display = "none";
  document.getElementById("login-form").style.display = "block";
}

function verifyEmailNumber() {
  var email = document.getElementById("email").value;
  var contact_number = document.getElementById("contact_number").value;

  var xhttp = new XMLHttpRequest();
  xhttp.onreadystatechange = function() {
    if (xhttp.readyState === 4 && xhttp.status === 200) {
      if (xhttp.responseText.trim() === "true") {
        document.getElementById("email-number-fields").style.display = "none";
        document.getElementById("username-password-fields").style.display = "block";
      } else {
        alert("Invalid email or contact number!");
      }
    }
  };
  xhttp.open("GET", "php/validateCredentials.php?action=verify_email_number&email=" + encodeURIComponent(email) + "&contact_number=" + encodeURIComponent(contact_number), true);
  xhttp.send();
}

function updateUsernamePassword() {
  var username = document.getElementById('username');
  var password = document.getElementById('password');
  var confirm_password = document.getElementById('confirm_password');
  var email = document.getElementById("email").value;
  var contact_number = document.getElementById("contact_number").value;

  if (!notNull(username.value, 'username_error'))
    username.focus();
  else if (username.value.includes(' ')) {
    showError('username_error', "mustn't contain spaces!");
    username.focus();
  }
  else if (password.value.includes(' ')) {
    showError('password_error', "mustn't contain spaces!");
    password.focus();
  }
  else if (password.value.length < 6) {
    showError('password_error', "must be at least 6 characters!");
    password.focus();
  }
  else if (password.value !== confirm_password.value) {
    hideError('password_error');
    showError('confirm_password_error', "Password mismatch!");
    confirm_password.focus();
  }
  else {
    hideError('confirm_password_error');
    var xhttp = new XMLHttpRequest();
    xhttp.onreadystatechange = function() {
      if (xhttp.readyState === 4 && xhttp.status === 200) {
        if (xhttp.responseText.trim() === "true") {
          alert("New username and password set successfully.");
          displayLoginForm();
        } else {
          alert("Failed to reset password!");
        }
      }
    };
    xhttp.open("GET", "php/validateCredentials.php?action=update_username_password" +
      "&username=" + encodeURIComponent(username.value) +
      "&password=" + encodeURIComponent(password.value) +
      "&email=" + encodeURIComponent(email) +
      "&contact_number=" + encodeURIComponent(contact_number), true);
    xhttp.send();
  }
  return false;
}

function showError(id, message) {
  var el = document.getElementById(id);
  el.style.display = "block";
  el.innerHTML = message;
}

function hideError(id) {
  document.getElementById(id).style.display = "none";
}
