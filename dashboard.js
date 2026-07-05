document.addEventListener("DOMContentLoaded", function() {
    const table = document.getElementById("tracker-table");
    for (let i = 1; i <= 15; i++) {
        let row = table.insertRow();
        row.innerHTML = `<td>Day ${i}</td>
                         <td><input type='checkbox'></td>
                         <td><input type='checkbox'></td>
                         <td><input type='checkbox'></td>
                         <td><input type='checkbox'></td>
                         <td><input type='checkbox'></td>
                         <td><input type='checkbox'></td>`;
    }

    document.getElementById("submit-dashboard").addEventListener("click", function() {
        window.location.href = "schedule.html";
    });
});
