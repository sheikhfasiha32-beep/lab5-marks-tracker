
// Task 6: Local Storage Functions

const STORAGE_KEY = "marksTrackerRecords";

function saveRecords(records) {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
        return true;
    } catch (error) {
        console.error("Unable to save records:", error);
        return false;
    }
}

function loadRecords() {
    try {
        const savedData = localStorage.getItem(STORAGE_KEY);

        if (!savedData) {
            return null;
        }

        const records = JSON.parse(savedData);

        if (!Array.isArray(records)) {
            throw new Error("Invalid records data.");
        }

        return records;
    } catch (error) {
        console.error("Unable to load records:", error);
        return null;
    }
}

function exportRecords(records) {
    const json = JSON.stringify(records, null, 2);
    const blob = new Blob([json], { type: "application/json" });
    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = "marks-tracker-backup.json";
    link.click();

    URL.revokeObjectURL(url);
}

function importRecords(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();

        reader.onload = () => {
            try {
                const records = JSON.parse(reader.result);

                if (!Array.isArray(records)) {
                    throw new Error("Backup must contain an array.");
                }

                const valid = records.every(record =>
                    record &&
                    typeof record.course === "string" &&
                    typeof record.type === "string" &&
                    Number.isFinite(Number(record.obtained)) &&
                    Number.isFinite(Number(record.total)) &&
                    Number(record.total) > 0 &&
                    Number(record.obtained) >= 0 &&
                    Number(record.obtained) <= Number(record.total) &&
                    typeof record.date === "string"
                );

                if (!valid) {
                    throw new Error("Backup contains invalid records.");
                }

                resolve(records);
            } catch (error) {
                reject(error);
            }
        };

        reader.onerror = () => reject(new Error("Could not read the file."));
        reader.readAsText(file);
    });
}
