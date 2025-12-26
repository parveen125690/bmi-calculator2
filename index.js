function calculateBMI() {
    const height = document.getElementById('height').value;
    const weight = document.getElementById('weight').value;
    const resultDisplay = document.getElementById('button');

    if (height === "" || weight === "") {
        resultDisplay.innerHTML = "Please enter valid number";
        return;
    }
    const bmi = (weight / ((height * height) / 10000)).toFixed(2);
    
    resultDisplay.innerHTML = "YOUR BMI IS: " + bmi;
    updateGuideColors(bmi); 
}

function updateGuideColors(bmi) {
    const less = document.getElementById("less");
    const mod = document.getElementById("mod");
    const above = document.getElementById("above");

    less.style.color = "black";
    mod.style.color = "black";
    above.style.color = "black";
    if (bmi < 18.6) {
        less.style.color = "orange";
    } 
    else if (bmi >= 18.6 && bmi <= 24.9) {
        mod.style.color = "green";
    } 
    else {
        above.style.color = "red"; 
    }
}

function resetBMI() {
    
    document.getElementById('height').value = "";
    document.getElementById('weight').value = "";
    document.getElementById('button').innerHTML = "CALCULATE";

    
    document.getElementById("less").style.color = "black";
    document.getElementById("mod").style.color = "black";
    document.getElementById("above").style.color = "black";
}