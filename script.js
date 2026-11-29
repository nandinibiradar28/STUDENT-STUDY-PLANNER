
let subjects = [];
let tasks = [];
let schedules = [];

function addSubject() {
    let input = document.getElementById("subjectInput");
    let name = input.value.trim();

    if (name === "") {
        alert("Please enter a subject!");
        return;
    }

    subjects.push(name);
    input.value = "";
    displaySubjects();
}

function displaySubjects() {
    let list = document.getElementById("subjectList");
    list.innerHTML = "";

    subjects.forEach((subject, index) => {
        let li = document.createElement("li");
        li.textContent = subject;

        let btn = document.createElement("button");
        btn.textContent = "Delete";
        btn.onclick = function() {
            subjects.splice(index, 1);
            displaySubjects();
        };

        li.appendChild(btn);
        list.appendChild(li);
    });

    document.getElementById("subjectCount").textContent =
        subjects.length;
}

function addTask() {
    let input = document.getElementById("taskInput");
    let date = document.getElementById("taskDate");

    if (input.value.trim() === "") {
        alert("Please enter a task!");
        return;
    }

    tasks.push({
        name: input.value.trim(),
        date: date.value,
        completed: false
    });

    input.value = "";
    date.value = "";

    displayTasks();
}

function displayTasks() {
    let list = document.getElementById("taskList");
    list.innerHTML = "";

    tasks.forEach((task, index) => {
        let li = document.createElement("li");

        let text = document.createElement("span");
        text.textContent = task.name +
            (task.date ? " - " + task.date : "");

        if (task.completed) {
            text.style.textDecoration = "line-through";
        }

        let complete = document.createElement("button");
        complete.textContent = task.completed ?
            "Undo" : "Complete";

        complete.onclick = function() {
            task.completed = !task.completed;
            displayTasks();
        };

        let remove = document.createElement("button");
        remove.textContent = "Delete";

        remove.onclick = function() {
            tasks.splice(index, 1);
            displayTasks();
        };

        li.append(text, complete, remove);
        list.appendChild(li);
    });

    document.getElementById("taskCount").textContent =
        tasks.length;

    let completed = tasks.filter(t => t.completed).length;

    document.getElementById("completedCount").textContent =
        completed;

    let percentage = tasks.length === 0 ? 0 :
        Math.round((completed / tasks.length) * 100);

    document.getElementById("progressText").textContent =
        percentage + "% Completed";

    document.getElementById("progressBar").style.width =
        percentage + "%";
}

function addSchedule() {
    let time = document.getElementById("studyTime");
    let subject = document.getElementById("studySubject");

    if (time.value === "" || subject.value.trim() === "") {
        alert("Enter both study time and subject!");
        return;
    }

    schedules.push({
        time: time.value,
        subject: subject.value.trim()
    });

    time.value = "";
    subject.value = "";

    displaySchedules();
}

function displaySchedules() {
    let list = document.getElementById("scheduleList");
    list.innerHTML = "";

    schedules.forEach((schedule, index) => {
        let li = document.createElement("li");

        li.textContent = schedule.time + " - " +
            schedule.subject;

        let btn = document.createElement("button");
        btn.textContent = "Delete";

        btn.onclick = function() {
            schedules.splice(index, 1);
            displaySchedules();
        };

        li.appendChild(btn);
        list.appendChild(li);
    });
}

function addExam() {
    let name = document.getElementById("examName").value.trim();
    let dateValue = document.getElementById("examDate").value;
    let result = document.getElementById("examResult");

    if (name === "" || dateValue === "") {
        alert("Enter exam name and date!");
        return;
    }

    let today = new Date();
    today.setHours(0, 0, 0, 0);

    let examDate = new Date(dateValue + "T00:00:00");
    let days = Math.ceil(
        (examDate - today) / (1000 * 60 * 60 * 24)
    );

    if (days < 0) {
        result.textContent = name + " date has passed.";
    } else if (days === 0) {
        result.textContent = "Today is your " + name + "!";
    } else {
        result.textContent =
            name + " is in " + days + " days!";
    }
}
