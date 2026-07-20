function validateForm(){
    let valid = true;
    function setError(id,message){
        document.getElementById(id).innerHTML = message;
        valid = false;
    }
    function clearError(id){
        document.getElementById(id).innerHTML = "";
    }
    let fullname = document.getElementById("fullname").value.trim();
    let username = document.getElementById("username").value.trim();
    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value;
    let confirmPassword = document.getElementById("confirmPassword").value;
    let phone = document.getElementById("phone").value.trim();
    let dob = document.getElementById("dob").value;
    let terms = document.getElementById("terms").checked;
    let gender = document.getElementsByName("gender");
    let genderSelected = false;
    for (let g of gender){
        if (g.checked) {
            genderSelected = true;
        }
    }
    if (fullname == "") {
        setError("nameError","Full name is required");
    } else if (!/^[A-Za-z ]+$/.test(fullname)) {
        setError("nameError" , "Only letters and spaces are allowed");
    } else if (fullname.length < 3 || fullname.length > 50) {
        setError("nameError" , "Name must be 3 to 50 characters");
    } else {
        clearError("nameError");
    }
    if (username == "") {
        setError("usernameError" , "Username is required");
    } else if (username.includes(" ")) {
        setError("usernameError","Username cannot contain spaces");
    } else if (!/^[A-Za-z0-9_]+$/.test(username)) {
        setError("usernameError" , "Only letters, digits and _ allowed");
    } else if (username.length < 4 || username.length > 20) {
        setError("usernameError" , "Username must be 4 to 20 characters");
    } else {
        clearError("usernameError");
    }
    let emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[A-Za-z]{2,}$/;
    if (email == "") {
        setError("emailError" , "Email is required");
    } else if (!emailPattern.test(email)) {
        setError("emailError" , "Enter a valid email address");
    } else {
        clearError("emailError");
    }
    if (password == ""){
        setError("passwordError" , "Password is required");
    } else if (password.length < 8) {
        setError("passwordError" , "Password must be atleast 8 characters");
    } else if (!/[A-Z]/.test(password)) {
        setError("passwordError" , "Password must contain an uppercase letter");
    } else if (!/[a-z]/.test(password)) {
        setError("passwordError" , "Password must contain a lowercase letter");
    } else if (!/[0-9]/.test(password)) {
        setError("passwordError" , "Password must contain a digit");
    } else if (!/[!@#$%^&*]/.test(password)) {
        setError("passwordError" , "Password must contain a special character");
    } else {
        clearError("passwordError");
    }
    if (confirmPassword == "") {
        setError("confirmError" , "Please confirm your password");
    } else if (confirmPassword != password) {
        setError("confirmError" , "Passwords do not match");
    } else {
        clearError("confirmError");
    }
    if (phone == "") {
        setError("phoneError" , "Phone number is required")
    } else if (phone.length != 10) {
        setError("phoneError" , "Phone number must be exactly 10 digits")
    } else if (!/^[6-9][0-9]{9}$/.test(phone)) {
        setError("phoneError" , "Phone number must start with 6, 7, 8 or 9")
    } else {
        clearError("phoneError");
    }
    if (dob == "") {
        setError("dobError", "Date of birth is required");
    } else {

        let birth = new Date(dob);
        let today = new Date();

        if (birth > today) {
            setError("dobError", "Date of birth cannot be in the future");
        } else {

            let age = today.getFullYear() - birth.getFullYear();
            let month = today.getMonth() - birth.getMonth();

            if (month < 0 || (month == 0 && today.getDate() < birth.getDate())) {
                age--;
            }

            if (age < 18) {
                setError("dobError", "You must be at least 18 years old");
            } else {
                clearError("dobError");
            }
        }
    }
    if (!genderSelected) {
        setError("genderError" , "Please select a gender");
    } else {
        clearError("genderError");
    }
    if (!terms) {
        setError("termsError" , "You must accept the Terms & Conditions");
    } else {
        clearError("termsError");
    }
    if (valid) {
        alert("Registration Successful");
    }
    return valid;
}