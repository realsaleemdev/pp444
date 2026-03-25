$(document).ready(function () {
  function addTask(text) {
    const safeText = $("<div>").text(text).html(); // basic XSS-safe output

    $("#task-list").append(
      `
      <li class="task">
        <input class="task__check" type="checkbox" aria-label="Mark task completed" />
        <span class="task__text">${safeText}</span>
        <button class="delete" type="button" aria-label="Delete task">×</button>
      </li>
      `.trim()
    );
  }

  function readInput() {
    return $("#task-input").val().trim();
  }

  function clearInput() {
    $("#task-input").val("").focus();
  }

  // Add on button click
  $("#add-btn").on("click", function () {
    const task = readInput();
    if (!task) return;

    addTask(task);
    clearInput();
  });

  // Add on Enter key
  $("#task-input").on("keydown", function (e) {
    if (e.key === "Enter") {
      e.preventDefault();
      $("#add-btn").click();
    }
  });

  // Delete task (event delegation)
  $(document).on("click", ".delete", function () {
    $(this).closest(".task").remove();
  });

  // Toggle completion (event delegation)
  $(document).on("change", ".task__check", function () {
    $(this).closest(".task").toggleClass("completed", this.checked);
  });
});
