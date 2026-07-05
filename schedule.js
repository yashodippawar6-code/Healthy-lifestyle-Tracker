document.getElementById("schedule-form").addEventListener("submit", function(event) {
    event.preventDefault();

    // Create the schedule object
    let schedule = {
        workout: document.getElementById("workout").value,
        water: [
            document.getElementById("water1").value,
            document.getElementById("water2").value,
            document.getElementById("water3").value
        ],
        breakfast: document.getElementById("breakfast").value,
        lunch: document.getElementById("lunch").value,
        dinner: document.getElementById("dinner").value,
        sleep: document.getElementById("sleep").value
    };

    // Save the schedule in localStorage
    localStorage.setItem("userSchedule", JSON.stringify(schedule));

    // Optionally, log the schedule for testing purposes
    console.log(schedule);

    // Redirect to reminders.html after saving the schedule
    window.location.href = "reminders.html";
});
