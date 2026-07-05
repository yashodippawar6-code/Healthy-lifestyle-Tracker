window.addEventListener("DOMContentLoaded", function () {
    // Retrieve the schedule from localStorage
    let savedSchedule = JSON.parse(localStorage.getItem("userSchedule"));

    // Check if there's a saved schedule
    if (savedSchedule) {
        // Create an HTML string to display the schedule
        let scheduleHTML = `
            <ul>
                <li><strong>Workout:</strong> ${savedSchedule.workout}</li>
                <li><strong>Water Intake 1:</strong> ${savedSchedule.water[0]}</li>
                <li><strong>Water Intake 2:</strong> ${savedSchedule.water[1]}</li>
                <li><strong>Water Intake 3:</strong> ${savedSchedule.water[2]}</li>
                <li><strong>Breakfast:</strong> ${savedSchedule.breakfast}</li>
                <li><strong>Lunch:</strong> ${savedSchedule.lunch}</li>
                <li><strong>Dinner:</strong> ${savedSchedule.dinner}</li>
                <li><strong>Sleep:</strong> ${savedSchedule.sleep}</li>
            </ul>
        `;

        // Inject the schedule into the page
        document.getElementById("schedule-display").innerHTML = scheduleHTML;

        // Request notification permission if not already granted
        if (Notification.permission !== "granted") {
            Notification.requestPermission().then(function (permission) {
                if (permission === "granted") {
                    console.log("Notification permission granted.");
                } else {
                    console.log("Notification permission denied.");
                }
            });
        } else {
            console.log("Notification permission already granted.");
        }

        // Schedule notifications for each task
        scheduleNotification(savedSchedule);
    } else {
        // If no schedule is found in localStorage
        document.getElementById("schedule-display").innerHTML = "<p>No schedule found. Please set your schedule first.</p>";
    }
});

// Function to create and schedule notifications for each task
function scheduleNotification(schedule) {
    // Get the current time
    const now = new Date();

    // Function to create and schedule notifications for each task
    function createNotification(taskName, taskTime) {
        // Convert the task time to a Date object (assuming time format like "HH:mm")
        const [hours, minutes] = taskTime.split(":");
        const taskDate = new Date();
        taskDate.setHours(hours);
        taskDate.setMinutes(minutes);
        taskDate.setSeconds(0); // Set seconds to 0 for precision

        // Log the times to debug
        console.log(`Current time: ${now.toLocaleTimeString()} | Task time: ${taskDate.toLocaleTimeString()}`);

        // Calculate the time to the notification (difference in milliseconds)
        const timeToNotification = taskDate - now;

        // If the task time is in the future, schedule the notification
        if (timeToNotification > 0) {
            setTimeout(function () {
                new Notification(`Reminder: ${taskName}`, {
                    body: `It's time for ${taskName}.`,
                    icon: 'https://example.com/reminder-icon.png', // Optional: Add a custom icon for notifications
                });
            }, timeToNotification);
            console.log(`Notification scheduled for ${taskName} at ${taskDate.toLocaleTimeString()}`);
        } else {
            console.log(`Task ${taskName} is in the past. Skipping notification.`);
        }
    }

    // Schedule notifications for all tasks based on the time set in the schedule
    createNotification("Workout", schedule.workout);
    schedule.water.forEach((waterTime, index) => {
        createNotification(`Water Intake ${index + 1}`, waterTime);
    });
    createNotification("Breakfast", schedule.breakfast);
    createNotification("Lunch", schedule.lunch);
    createNotification("Dinner", schedule.dinner);
    createNotification("Sleep", schedule.sleep);
}
