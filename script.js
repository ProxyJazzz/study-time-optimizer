let subjects = [];

function addSubject() {
    const name = document.getElementById("subjectName").value.trim();
    const difficulty = Number(document.getElementById("difficulty").value);

    if (!name) return;

    subjects.push({ name, difficulty });
    document.getElementById("subjectName").value = "";

    renderSubjectList();
}

function renderSubjectList() {
    const list = document.getElementById("subjectList");
    list.innerHTML = "";

    subjects.forEach(sub => {
        const li = document.createElement("li");
        li.textContent = `${sub.name} (Difficulty: ${sub.difficulty})`;
        list.appendChild(li);
    });
}

function generatePlan() {
    const totalHours = Number(document.getElementById("totalHours").value);
    const output = document.getElementById("output");

    if (subjects.length === 0 || totalHours <= 0) return;

    let totalDifficulty = subjects.reduce((sum, s) => sum + s.difficulty, 0);

    subjects.sort((a, b) => b.difficulty - a.difficulty);

    output.innerHTML = `<h3>📅 Study Plan (${totalHours} hrs/day)</h3>`;

    subjects.forEach(sub => {
        const time = (sub.difficulty / totalDifficulty) * totalHours;
        const percent = (time / totalHours) * 100;

        output.innerHTML += `
            <p><strong>${sub.name}</strong> — ${time.toFixed(1)} hrs</p>
            <div class="progress">
                <div class="progress-bar" style="width:${percent}%"></div>
            </div>
        `;
    });
}