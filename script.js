// ---------- Registration check ----------
function checkRegister() {
  var name = document.getElementById("name").value;
  var email = document.getElementById("email").value;
  var phone = document.getElementById("phone").value;
  var password = document.getElementById("password").value;
  var confirm = document.getElementById("confirm").value;
  var error = document.getElementById("error");

  if (name == "" || email == "" || phone == "" || password == "") {
    error.innerHTML = "Please fill all the fields.";
    return false;
  }
  if (email.indexOf("@") == -1) {
    error.innerHTML = "Enter a valid email.";
    return false;
  }
  if (phone.length != 10) {
    error.innerHTML = "Phone number must be 10 digits.";
    return false;
  }
  if (password.length < 6) {
    error.innerHTML = "Password must be at least 6 characters.";
    return false;
  }
  if (password != confirm) {
    error.innerHTML = "Passwords do not match.";
    return false;
  }

  // save user in browser (just for demo)
  localStorage.setItem("userEmail", email);
  localStorage.setItem("userPassword", password);
  alert("Registration successful! Please login.");
  window.location.href = "login.html";
  return false;
}

// ---------- Login check ----------
function checkLogin() {
  var email = document.getElementById("lemail").value;
  var password = document.getElementById("lpassword").value;
  var error = document.getElementById("lerror");

  if (email == "" || password == "") {
    error.innerHTML = "Please enter email and password.";
    return false;
  }
  if (email == localStorage.getItem("userEmail") &&
      password == localStorage.getItem("userPassword")) {
    alert("Login successful! Welcome.");
    window.location.href = "menu.html";
  } else {
    error.innerHTML = "Wrong email or password.";
  }
  return false;
}

// ---------- Cart on menu page ----------
var cart = [];
var total = 0;

function addToCart(item, price) {
  cart.push(item);
  total = total + price;
  showCart();
}

function showCart() {
  var list = document.getElementById("cartList");
  list.innerHTML = "";
  for (var i = 0; i < cart.length; i++) {
    list.innerHTML += "<li>" + cart[i] + "</li>";
  }
  document.getElementById("total").innerHTML = total;
}

function placeOrder() {
  var msg = document.getElementById("orderMsg");
  if (cart.length == 0) {
    msg.innerHTML = "Your cart is empty.";
  } else {
    msg.innerHTML = "Order placed! Total Rs. " + total + ". Thank you!";
    cart = [];
    total = 0;
    showCart();
  }
}

// ---------- Contact form check ----------
function checkContact() {
  var name = document.getElementById("cname").value;
  var email = document.getElementById("cemail").value;
  var msg = document.getElementById("cmsg").value;
  var error = document.getElementById("cerror");
  var success = document.getElementById("csuccess");
  error.innerHTML = "";
  success.innerHTML = "";

  if (name == "" || email == "" || msg == "") {
    error.innerHTML = "Please fill all the fields.";
  } else if (email.indexOf("@") == -1) {
    error.innerHTML = "Enter a valid email.";
  } else {
    success.innerHTML = "Thank you! We will contact you soon.";
  }
  return false;
}
