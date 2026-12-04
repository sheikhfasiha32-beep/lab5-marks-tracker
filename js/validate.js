// Form validation functions

function validateRecord(record) {
    const errors = {};

    if (!record.course.trim()) {
        errors.course = "Course code is required.";
    } else if (!/^[A-Za-z0-9-]+$/.test(record.course)) {
        errors.course = "Use letters and numbers only.";
    }

    if (!record.type) {
        errors.type = "Please select an assessment type.";
    }

    if (record.obtained === "" || !Number.isFinite(Number(record.obtained))) {
        errors.obtained = "Enter obtained marks.";
    } else if (Number(record.obtained) < 0) {
        errors.obtained = "Marks cannot be negative.";
    }

    if (record.total === "" || !Number.isFinite(Number(record.total))) {
        errors.total = "Enter total marks.";
    } else if (Number(record.total) <= 0) {
        errors.total = "Total marks must be greater than zero.";
    } else if (Number(record.obtained) > Number(record.total)) {
        errors.obtained = "Obtained marks cannot exceed total marks.";
    }

    if (!record.date) {
        errors.date = "Please select a date.";
    }

    return {
        valid: Object.keys(errors).length === 0,
        errors
    };
}