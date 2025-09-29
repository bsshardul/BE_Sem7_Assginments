const nameField = document.getElementById("name");
    const addressField = document.getElementById("address");
    const cityField = document.getElementById("city");
    const stateField = document.getElementById("state");
    const genderField = document.getElementById("gender");
    const emailField = document.getElementById("email");
    const mobileField = document.getElementById("mobile");

    const nameRegex = /^[A-Za-z ]+$/;
    const emailRegex = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
    const mobileRegex = /^[0-9]{10}$/;

    function validateName() {
        const value = nameField.value.trim();
        if (!value) {
            document.getElementById("nameError").textContent = "Name is required.";
            return false;
        } else if (!nameRegex.test(value)) {
            document.getElementById("nameError").textContent = "Enter a valid name.";
            return false;
        }
        document.getElementById("nameError").textContent = "";
        return true;
    }

    function validateAddress() {
        const value = addressField.value.trim();
        if (!value) {
            document.getElementById("addressError").textContent = "Address is required.";
            return false;
        }
        document.getElementById("addressError").textContent = "";
        return true;
    }

    function validateCity() {
        const value = cityField.value.trim();
        if (!value) {
            document.getElementById("cityError").textContent = "City is required.";
            return false;
        } else if (!nameRegex.test(value)) {
            document.getElementById("cityError").textContent = "City must contain only letters.";
            return false;
        }
        document.getElementById("cityError").textContent = "";
        return true;
    }

    function validateState() {
        const value = stateField.value.trim();
        if (!value) {
            document.getElementById("stateError").textContent = "State is required.";
            return false;
        } else if (!nameRegex.test(value)) {
            document.getElementById("stateError").textContent = "State must contain only letters.";
            return false;
        }
        document.getElementById("stateError").textContent = "";
        return true;
    }

    function validateGender() {
        const value = genderField.value.trim();
        if (!value) {
            document.getElementById("genderError").textContent = "Select your gender.";
            return false;
        }
        document.getElementById("genderError").textContent = "";
        return true;
    }

    function validateEmail() {
        const value = emailField.value.trim();
        if (!value) {
            document.getElementById("emailError").textContent = "Email is required.";
            return false;
        } else if (!emailRegex.test(value)) {
            document.getElementById("emailError").textContent = "Enter a valid email.";
            return false;
        }
        document.getElementById("emailError").textContent = "";
        return true;
    }

    function validateMobile() {
        const value = mobileField.value.trim();
        if (!value) {
            document.getElementById("mobileError").textContent = "Mobile number is required.";
            return false;
        } else if (!mobileRegex.test(value)) {
            document.getElementById("mobileError").textContent = "Enter a valid 10-digit natural number.";
            return false;
        } else if (parseInt(value, 10) <= 6000000000) {
            document.getElementById("mobileError").textContent = "Number must be greater than 6000000000.";
            return false;
        }
        document.getElementById("mobileError").textContent = "";
        return true;
    }

    nameField.addEventListener("blur", validateName);
    addressField.addEventListener("blur", validateAddress);
    cityField.addEventListener("blur", validateCity);
    stateField.addEventListener("blur", validateState);
    genderField.addEventListener("blur", validateGender);
    emailField.addEventListener("blur", validateEmail);
    mobileField.addEventListener("blur", validateMobile);

    function submitForm() {
        if (
            validateName() & validateAddress() &
            validateCity() & validateState() &
            validateGender() & validateEmail() &
            validateMobile()
        ) {
            document.getElementById("studentForm").style.display = "none";
            document.getElementById("result").innerHTML =
                `Welcome <span style="color:blue">${nameField.value}</span>!<br>
                 Your form has been submitted successfully.`;
        }
    }