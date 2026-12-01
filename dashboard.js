// const api = "/DAYORA/Backened/";
const api = "/dayora/Backened/";

let water = 0;

function updateProgress(type, progressId, textId) {
    let boxes = document.querySelectorAll("." + type);
    let count = 0;

    for (let i = 0; i < boxes.length; i++) {
        if (boxes[i].checked) {
            count++;
        }
    }

    document.getElementById(progressId).value = count;
    document.getElementById(textId).innerText =
        count + " / " + boxes.length + " completed";
}

function saveProgress() {
    let data = new URLSearchParams();

    data.append("prayers",
        document.querySelectorAll(".prayer:checked").length);

    data.append("study_goals",
        document.querySelectorAll(".study:checked").length);

    data.append("daily_habits",
        document.querySelectorAll(".habit:checked").length);

    data.append("water_intake", water);

    fetch(api + "save_progress.php", {
        method: "POST",
        body: data
    })
    .then(response => response.json())
    .then(result => console.log("Saved:", result))
    .catch(error => console.log("Save error:", error));
}

function restoreCheckboxes(type, savedCount) {
    let boxes = document.querySelectorAll("." + type);
    let count = Number(savedCount) || 0;

    for (let i = 0; i < boxes.length; i++) {
        boxes[i].checked = i < count;
    }
}

let boxes = document.querySelectorAll("input[type='checkbox']");

for (let i = 0; i < boxes.length; i++) {
    boxes[i].addEventListener("change", function () {
        updateProgress("prayer", "prayerProgress", "prayerText");
        updateProgress("study", "studyProgress", "studyText");
        updateProgress("habit", "habitProgress", "habitText");
        saveProgress();
    });
}

function addWater() {
    if (water < 8) {
        water++;
        showWater();
        saveProgress();
    }
}

function removeWater() {
    if (water > 0) {
        water--;
        showWater();
        saveProgress();
    }
}

function showWater() {
    document.getElementById("waterProgress").value = water;
    document.getElementById("waterText").innerText =
        water + " / 8 glasses";
}

function loadProgress() {
    fetch(api + "get_progress.php")
        .then(response => response.json())
        .then(data => {
            restoreCheckboxes("prayer", data.prayers);
            restoreCheckboxes("study", data.study_goals);
            restoreCheckboxes("habit", data.daily_habits);

            updateProgress("prayer", "prayerProgress", "prayerText");
            updateProgress("study", "studyProgress", "studyText");
            updateProgress("habit", "habitProgress", "habitText");

            water = Number(data.water_intake) || 0;
            showWater();

            console.log("Progress loaded:", data);
        })
        .catch(error => console.log("Load error:", error));
}
function restoreTicks(data) {
    let prayers = ["fajr", "zuhr", "asr", "maghrib", "isha"];
    let studies = ["assignment", "coding"];
    let habits = ["reading", "exercise"];

    restoreGroup(prayers, data.prayer_ticks);
    restoreGroup(studies, data.study_ticks);
    restoreGroup(habits, data.habit_ticks);

    updateProgress("prayer", "prayerProgress", "prayerText");
    updateProgress("study", "studyProgress", "studyText");
    updateProgress("habit", "habitProgress", "habitText");
}

function restoreGroup(ids, saved) {
    if (!saved) return;

    ids.forEach(function(id) {
        let box = document.getElementById(id);
        if (box) {
            box.checked = saved.includes(id);
        }
    });
}
loadProgress();

async function applyTheme() {
    try {
        const response = await fetch(
            "/DAYORA/Backened/get_theme.php"
        );

        const data = await response.json();
        const color = data.theme_color;

        document.documentElement.style.setProperty(
            "--theme-color", color
        );

        document.documentElement.style.setProperty(
            "--hover-color",
            "color-mix(in srgb, " + color + ", white 45%)"
        );

    } catch (error) {
        console.log("Theme error:", error);
    }
}

applyTheme();

// fetch("Backened/get_theme.php")
// .then(response => response.json())
// .then(data => {
//     document.body.style.background =
//         `linear-gradient(to right, #190019, ${data.theme_color})`;

//     document.querySelectorAll("button").forEach(button => {
//         button.style.backgroundColor = data.theme_color;
//     });
// })
// .catch(error => console.log("Theme error:", error));


function showTodayDate() {
    const today = new Date();

    const options = {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric"
    };

    document.getElementById("todayDate").textContent =
        today.toLocaleDateString("en-US", options);
}

showTodayDate();
