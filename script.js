// BMI Calculator
function calculateBMI() {

    let weight = parseFloat(document.getElementById("weight").value);
    let height = parseFloat(document.getElementById("height").value);

    // Validation
    if (!weight || !height) {
        document.getElementById("bmiResult").innerHTML =
            "Please enter valid weight and height";
        return;
    }

    // Convert cm to meter if needed
    if (height > 10) {
        height = height / 100;
    }

    let bmi = weight / (height * height);

    let result = "";

    if (bmi < 18.5) {
        result = "Underweight";
    }
    else if (bmi >= 18.5 && bmi < 25) {
        result = "Normal Weight";
    }
    else {
        result = "Overweight";
    }

    document.getElementById("bmiResult").innerHTML =
        `Your BMI is ${bmi.toFixed(2)} (${result})`;
}


// Workout Recommendation
function showWorkout() {

    let goal = document.getElementById("goal").value;

    let workout = "";

    if (goal === "weightloss") {
        workout = `
            <ul>
                <li>Running - 30 mins</li>
                <li>Jump Rope - 15 mins</li>
                <li>HIIT Workout</li>
            </ul>
        `;
    }
    else if (goal === "musclegain") {
        workout = `
            <ul>
                <li>Push Ups - 4 Sets</li>
                <li>Bench Press</li>
                <li>Deadlift</li>
            </ul>
        `;
    }
    else if (goal === "fitness") {
        workout = `
            <ul>
                <li>Yoga - 20 mins</li>
                <li>Walking - 30 mins</li>
                <li>Stretching</li>
            </ul>
        `;
    }
    else {
        workout = "Please select a goal";
    }

    document.getElementById("workoutResult").innerHTML = workout;
}


// Water Tracker
let water = 0;

function addWater() {
    water++;
     document.getElementById("waterCount").innerHTML =
        `${water} ${water === 1 ? 'Glass' : 'Glasses'}`;
}