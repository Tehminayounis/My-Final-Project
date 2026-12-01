let p = 0, w = 0, s = 0, m = 0;

function prayer() {
    if (p < 2) p++;
    document.getElementById("p").innerText = "Completed " + p + " of 2";
}

function water() {
    if (w < 8) w++;
    document.getElementById("w").innerText = w + " of 8 glasses";
}

function study() {
    if (s < 8) s++;
    document.getElementById("s").innerText = (s * 30) + " minutes of 4 hours";
}

function mood() {
    m = 1;
    document.getElementById("m").innerText = "Mood logged ✓";
}
async function loadTheme() {
    try {
        // const response = await fetch(api + "get_theme.php");
        const response = await fetch("/dayora/Backened/get_theme.php");
        const data = await response.json();

        document.querySelector(".header").style.backgroundColor = data.theme_color;
        document.querySelector(".hero").style.backgroundColor = data.theme_color;
        document.querySelector(".footer").style.backgroundColor = data.theme_color;

    } catch (error) {
        console.log("Theme load error:", error);
    }
}

loadTheme();