
// MARKS TRACKER APPLICATION

const body = document.querySelector("#records-body");
const emptyMessage = document.querySelector("#empty-message");
const courseSelect = document.querySelector("#filter-course");
const sortSelect = document.querySelector("#sort-by");
const form = document.querySelector("#record-form");

const exportBtn = document.querySelector("#export-btn");
const importBtn = document.querySelector("#import-btn");
const importFile = document.querySelector("#import-file");
const resetBtn = document.querySelector("#reset-btn");
const clearBtn = document.querySelector("#clear-btn");

let records = loadRecords() ?? [...sampleData];

const view = {
    course: "all",
    sort: "newest"
};

const sorters = {
    newest: (a, b) => b.date.localeCompare(a.date),
    highest: (a, b) => percent(b.obtained, b.total) - percent(a.obtained, a.total),
    lowest: (a, b) => percent(a.obtained, a.total) - percent(b.obtained, b.total),
    course: (a, b) => a.course.localeCompare(b.course)
};

function showDataMessage(message) {
    document.querySelector("#data-message").textContent = message;
}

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

    courseSelect.innerHTML = '<option value="all">All Courses</option>';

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

    list.forEach(record => {
        body.append(renderRow(record));
    });

    emptyMessage.hidden = list.length > 0;

    renderStats(list);
}

// SAVE DATA
function updateRecords() {
    const saved = saveRecords(records);

    if (!saved) {
        showDataMessage("Warning: Records could not be saved.");
    }

    render();
}

// FILTER
courseSelect.addEventListener("change", () => {
    view.course = courseSelect.value;
    render();
});

// SORT
sortSelect.addEventListener("change", () => {
    view.sort = sortSelect.value;
    render();
});

// REMOVE RECORD
body.addEventListener("click", event => {
    if (event.target.classList.contains("remove")) {
        const id = Number(event.target.dataset.id);

        records = records.filter(record => record.id !== id);

        updateRecords();
        showDataMessage("Record removed successfully.");
    }
});

// ADD AND VALIDATE RECORD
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

        if (errorElement) {
            errorElement.textContent = message;
        }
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

    updateRecords();
});

// EXPORT JSON
exportBtn.addEventListener("click", () => {
    exportRecords(records);
    showDataMessage("Your JSON backup has been downloaded.");
});

// OPEN IMPORT FILE
importBtn.addEventListener("click", () => {
    importFile.click();
});

// IMPORT JSON
importFile.addEventListener("change", async () => {
    const file = importFile.files[0];

    if (!file) return;

    try {
        const importedRecords = await importRecords(file);

        records = importedRecords.map((record, index) => ({
            ...record,
            id: record.id ?? Date.now() + index,
            obtained: Number(record.obtained),
            total: Number(record.total)
        }));

        view.course = "all";

        updateRecords();
        showDataMessage("Backup imported successfully!");
    } catch (error) {
        showDataMessage("Import failed: " + error.message);
    }

    importFile.value = "";
});

// RESET SAMPLE DATA
resetBtn.addEventListener("click", () => {
    records = [...sampleData];
    view.course = "all";

    updateRecords();
    showDataMessage("Sample records restored successfully.");
});

// CLEAR ALL RECORDS
clearBtn.addEventListener("click", () => {
    if (confirm("Are you sure you want to delete all records?")) {
        records = [];
        view.course = "all";

        updateRecords();
        showDataMessage("All records have been cleared.");
    }
});

// INITIAL DISPLAY
render();
