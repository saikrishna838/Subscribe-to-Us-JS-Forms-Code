let subscribeForm = document.getElementById("subscribeForm");
let nameEl = document.getElementById("name");
let emailEl = document.getElementById("email");
let nameErrMsg = document.getElementById("nameErrMsg");
let emailErrMsg = document.getElementById("emailErrMsg");

let formData = {
    name: "",
    email: ""
};

// Validate Name on Blur
nameEl.addEventListener("blur", function() {
    if (event.target.value === "") {
        nameErrMsg.textContent = "Required*";
    } else {
        nameErrMsg.textContent = "";
    }
});

// Validate Email on Blur
emailEl.addEventListener("blur", function() {
    if (event.target.value === "") {
        emailErrMsg.textContent = "Required*";
    } else {
        emailErrMsg.textContent = "";
    }
});

// Validate Form on Submit
subscribeForm.addEventListener("submit", function(event) {
    event.preventDefault(); // Prevent form submission

    let isValid = true;

    if (nameEl.value.trim() === "") {
        nameErrMsg.textContent = "Required*";
        isValid = false;
    }

    if (emailEl.value.trim() === "") {
        emailErrMsg.textContent = "Required*";
        isValid = false;
    }

    if (isValid) {
        alert("Form Submitted Successfully!");
        subscribeForm.reset(); // Reset the form
    }
});