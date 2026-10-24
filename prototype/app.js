
const starterAssignments = [
  {
    course: "COMP 425",
    title: "Milestone 2 Requirements",
    due: "Oct 2",
    time: "2 hours",
    difficulty: "Medium",
    priority: "High"
  },
  {
    course: "MATH 325",
    title: "Graph Theory Problems",
    due: "Oct 8",
    time: "3 hours",
    difficulty: "Hard",
    priority: "High"
  },
  {
    course: "DATA 468",
    title: "Project Progress Check",
    due: "Oct 9",
    time: "1 hour",
    difficulty: "Easy",
    priority: "Medium"
  },
  {
    course: "CSCI 410",
    title: "Reading Response",
    due: "Oct 12",
    time: "1 hour",
    difficulty: "Medium",
    priority: "Low"
  }
];

const STORAGE_KEY = "studytrack.assignments.v1";

function loadAssignments() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === null) return [...starterAssignments];
    const parsed = JSON.parse(saved);
    if (!Array.isArray(parsed)) throw new Error("Invalid saved assignments");
    return parsed;
  } catch (error) {
    console.warn("Could not read saved assignments; using sample data.", error);
    return [...starterAssignments];
  }
}

function saveAssignments() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(assignments));
    return true;
  } catch (error) {
    console.warn("Browser storage unavailable; assignments will be session-only.", error);
    return false;
  }
}

const assignments = loadAssignments();

function getPriority(difficulty) {
  if (difficulty === "Hard") return "High";
  if (difficulty === "Medium") return "Medium";
  return "Low";
}

function renderAssignments() {
  const list = document.getElementById("assignmentList");

  list.innerHTML = assignments.map((assignment) => `
    <article class="assignment">
      <div>
        <h4>${assignment.title}</h4>
        <p>${assignment.course} • Due ${assignment.due}</p>
        <div class="tags">
          <span class="tag">${assignment.time}</span>
          <span class="tag">${assignment.difficulty}</span>
          <span class="tag">Not completed</span>
        </div>
      </div>
      <span class="priority ${assignment.priority.toLowerCase()}">
        ${assignment.priority}
      </span>
    </article>
  `).join("");

  document.getElementById("upcomingCount").textContent = assignments.length;
}

document.getElementById("openForm").addEventListener("click", () => {
  document.getElementById("course").focus();
  document.querySelector(".right-panel").scrollIntoView({
    behavior: "smooth",
    block: "center"
  });
});

document.getElementById("assignmentForm").addEventListener("submit", (event) => {
  event.preventDefault();

  const course = document.getElementById("course").value.trim();
  const title = document.getElementById("title").value.trim();
  const dueDate = document.getElementById("dueDate").value;
  const time = document.getElementById("time").value;
  const difficulty = document.getElementById("difficulty").value;

  if (!course || !title || !dueDate) {
    return;
  }

  const formattedDate = new Date(dueDate + "T00:00:00").toLocaleDateString(
    undefined,
    {
      month: "short",
      day: "numeric"
    }
  );

  const newAssignment = {
    course,
    title,
    due: formattedDate,
    time,
    difficulty,
    priority: getPriority(difficulty)
  };

  assignments.unshift(newAssignment);

  const saved = saveAssignments();
  renderAssignments();

  const successMessage = document.getElementById("successMessage");
  successMessage.textContent = saved ? "Assignment added and saved in this browser." : "Assignment added for this session (storage unavailable).";
  successMessage.classList.remove("hidden");

  event.target.reset();

  setTimeout(() => {
    successMessage.classList.add("hidden");
  }, 2500);
});

renderAssignments();
