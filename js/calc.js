// Pure calculation functions

function percent(obtained, total) {
    return total > 0 ? (obtained / total) * 100 : 0;
}

function letterGrade(pct) {
    if (pct >= 85) return "A";
    if (pct >= 70) return "B";
    if (pct >= 60) return "C";
    if (pct >= 50) return "D";
    return "F";
}

function summarise(records) {
    if (records.length === 0) {
        return { count: 0, average: 0, best: 0, passed: 0 };
    }

    const percentages = records.map(r =>
        percent(r.obtained, r.total)
    );

    return {
        count: records.length,
        average: percentages.reduce((sum, p) => sum + p, 0) / percentages.length,
        best: Math.max(...percentages),
        passed: percentages.filter(p => p >= 50).length
    };
}