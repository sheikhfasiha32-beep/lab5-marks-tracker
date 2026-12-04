
// Marks Tracker Application

const body = document.querySelector("#records-body");
const emptyMessage = document.querySelector("#empty-message");
const courseSelect = document.querySelector("#filter-course");
const sortSelect = document.querySelector("#sort-by");
const form = document.querySelector("#record-form");

let records = [...sampleData];

const view = {
    course: "all",
    sort: "newest"
};

const sorters = {
    newest: (a, b) => b.date.localeCompare(a.date),
    highest: (a, b) => percent(b.obtained, b.total) - percent(a.obtained, a.total),
    lowest: (a, b) => percent(a.obtained, a.total) - percent(b.obtained, b.total),
    course: (a, b) => a.course.localeCompare(b.course) || b.date.localeCompare(a.date)
};

function visibleRecords() {
    const list = view.course === "all"
        ? [...records]
        : records.filter(r => r.course === view.course);

    return list.sort(sorters[view.sort]);
}

function makeCell(text) {
    const td = document.createElement("td");
    td.textContent = text;
    return td;
}

function renderRow(record) {
    const pct = percent(record.obtained, record.total);

    const gradeCell = document.createElement("td");
    const badge = document.createElement("span");

    badge.className = "badge";
    badge.dataset.grade = letterGrade(pct);
    badge.textContent = letterGrade(pct);
    gradeCell.append(badge);

    const actionCell = document.createElement("td");
    const button = document.createElement("button");

    button.type = "button";
    button.className = "remove";
    button.dataset.id = record.id;
    button.textContent = "Remove";

    actionCell.append(button);

    const tr = document.createElement("tr");

    tr.append(
        makeCell(record.course),
        makeCell(record.type),
        makeCell(`${record.obtained}/${record.total}`),
        makeCell(pct.toFixed(1) + "%"),
        gradeCell,
        makeCell(record.date),
        actionCell
    );

    return tr;
}

function renderStats(list) {
    const s = summarise(list);

    document.querySelector("#stat-count").textContent = s.count;
    document.querySelector("#stat-average").textContent = s.average.toFixed(1) + "%";
    document.querySelector("#stat-best").textContent = s.best.toFixed(1) + "%";
    document.querySelector("#stat-passed").textContent = s.passed;
}

function renderCourseOptions() {
    const courses = [...new Set(records.map(r => r.course))].sort();

    if (view.course !== "all" && !courses.includes(view.course)) {
        view.course = "all";
    }

    courseSelect.innerHTML = '<option value="all">All courses</option>';

    courses.forEach(code => {
        const option = document.createElement("option");
        option.value = code;
        option.textContent = code;
        courseSelect.append(option);
    });

    courseSelect.value = view.course;
}

function render() {
    renderCourseOptions();

    const list = visibleRecords();

    body.innerHTML = "";
    list.forEach(record => body.append(renderRow(record)));

    emptyMessage.hidden = list.length > 0;

    renderStats(list);
}

// Filter records
courseSelect.addEventListener("change", () => {
    view.course = courseSelect.value;
    render();
});

// Sort records
sortSelect.addEventListener("change", () => {
    view.sort = sortSelect.value;
    render();
});

// Remove records
body.addEventListener("click", event => {
    if (event.target.classList.contains("remove")) {
        const id = Number(event.target.dataset.id);
        records = records.filter(record => record.id !== id);
        render();
    }
});

// Task 5: Add and validate records
form.addEventListener("submit", event => {
    event.preventDefault();

    const record = {
        course: document.querySelector("#course").value.trim().toUpperCase(),
        type: document.querySelector("#type").value,
        obtained: document.querySelector("#obtained").value,
        total: document.querySelector("#total").value,
        date: document.querySelector("#date").value
    };

    const result = validateRecord(record);

    document.querySelectorAll(".error").forEach(error => {
        error.textContent = "";
    });

    Object.entries(result.errors).forEach(([field, message]) => {
        const errorElement = document.querySelector(`#${field}-error`);
        if (errorElement) errorElement.textContent = message;
    });

    const formMessage = document.querySelector("#form-message");

    if (!result.valid) {
        formMessage.textContent = "Please correct the errors above.";
        return;
    }

    records.push({
        ...record,
        id: Date.now(),
        obtained: Number(record.obtained),
        total: Number(record.total)
    });

    form.reset();
    formMessage.textContent = "Record added successfully!";
    view.course = "all";
    render();
});

// Initial display
render();
