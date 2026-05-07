function calculateBMI() {
    const weight = parseFloat(document.getElementById("weight").value);
    const height = parseFloat(document.getElementById("height").value);

    if (isNaN(weight) || isNaN(height) || height < 0.3 || weight <= 1 || height >= 3 || weight > 1000) {
        alert("Please enter valid weight and height values. \n -------------------------------------------- \n weight number in kg and height number in m.");
               
        return;
    }

    const bmi = weight / (height * height);
    document.getElementById("result").innerText =  bmi.toFixed(2);
}
 function BMIcondition() {
    const bmi = parseFloat(document.getElementById("result").innerText);
    let condition = "";
if (isNaN(bmi)) {
        document.getElementById("result").innerText = "";
        document.getElementById("condition").innerText = "Please calculate BMI first.";

        return;
    }else{
    if (bmi < 18.5) {
        condition = "an Underweight. \n 🤨😥😰😩";
    } else if (bmi >= 18.5 && bmi < 24.9) {
        condition = "a Normal weight. \n 🥰👌🙌👍";
    } else if (bmi >= 25 && bmi < 29.9) {
        condition = "an Overweight. \n 🤦‍♂️😢😱😰";
    } else {
        condition = "an Obesity. \n 😱😰😪😳";
    }
}

    document.getElementById("condition").innerText = " your health status is in "+ condition;
}

function BMIreset()
{
            document.getElementById("result").innerText = "";
            document.getElementById("condition").innerText = "";
}

function login_check() {
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    if (username === "admin@ad" && password === "admin123") {
        alert("Login successful!");
        window.location.href = "BMI.html"; // Redirect to BMI page
    } else {
        alert("Invalid username or password.");
    }
}