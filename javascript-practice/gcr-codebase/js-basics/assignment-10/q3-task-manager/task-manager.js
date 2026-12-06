// Q3 - Task Manager With Filters using jQuery AJAX
// Run JSON Server on port 3003: json-server --watch db.json --port 3003

const API_URL = "http://localhost:3003/tasks";

$(document).ready(function () {
    function loadTasks(filterValue) {
        let query = "";

        if (filterValue === "low" || filterValue === "medium" || filterValue === "high") {
            query = "?priority=" + filterValue;
        } else if (filterValue === "completed") {
            query = "?completed=true";
        }

        // fetch tasks with query parameters
        $.ajax({
            url: API_URL + query,
            method: "GET",
            success: function (tasks) {
                renderTasks(tasks);
            },
            error: function () {
                $("#taskList").html("<li>Failed to load tasks. Check JSON Server on port 3003.</li>");
            }
        });
    }

    function renderTasks(tasks) {
        let list = $("#taskList");
        list.empty();

        if (tasks.length === 0) {
            list.html("<li>No tasks found for this filter.</li>");
            return;
        }

        tasks.forEach(function (task) {
            let checked = task.completed ? "checked" : "";
            let textClass = task.completed ? "done-text" : "";

            let li = $(
                "<li class='task-item'>" +
                    "<div class='task-left'>" +
                        "<input type='checkbox' class='task-check' data-id='" + task.id + "' " + checked + ">" +
                        "<span class='" + textClass + "'>" + task.title + "</span>" +
                    "</div>" +
                    "<span class='priority " + task.priority + "'>" + task.priority + "</span>" +
                "</li>"
            );
            list.append(li);
        });
    }

    // reload tasks when dropdown changes
    $("#filterSelect").change(function () {
        loadTasks($(this).val());
    });

    // send PATCH request when checkbox is clicked
    $("#taskList").on("change", ".task-check", function () {
        let id = $(this).attr("data-id");
        let isCompleted = $(this).is(":checked");
        let label = $(this).next("span");

        $.ajax({
            url: API_URL + "/" + id,
            method: "PATCH",
            contentType: "application/json",
            data: JSON.stringify({ completed: isCompleted }),
            success: function () {
                label.toggleClass("done-text", isCompleted);
            },
            error: function () {
                alert("Failed to update task!");
            }
        });
    });

    // initial load
    loadTasks("all");
});
