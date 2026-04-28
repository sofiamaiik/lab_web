function saveBrowserInfo() {
    localStorage.setItem("userAgent", navigator.userAgent);
    localStorage.setItem("platform", navigator.platform);
    localStorage.setItem("language", navigator.language);
}

function showStorage() {
    let footer = document.getElementById("storageData");
    footer.innerHTML = "";

    for (let i = 0; i < localStorage.length; i++) {
        let key = localStorage.key(i);
        let value = localStorage.getItem(key);
        footer.innerHTML += `<p>${key}: ${value}</p>`;
    }
}

saveBrowserInfo();
showStorage();

fetch("https://jsonplaceholder.typicode.com/posts/17/comments")
    .then(res => res.json())
    .then(data => {
        let div = document.getElementById("comments");

        data.forEach(comment => {
            div.innerHTML += `
                <div>
                    <h4>${comment.name}</h4>
                    <p>${comment.body}</p>
                </div>
            `;
        });
    });

setTimeout(() => {
    document.getElementById("modal").style.display = "block";
}, 60000);

let body = document.body;

function setThemeByTime() {
    let hour = new Date().getHours();

    if (hour >= 7 && hour < 21) {
        body.classList.add("light");
    } else {
        body.classList.add("dark");
    }
}

setThemeByTime();

document.getElementById("themeToggle").onclick = () => {
    body.classList.toggle("dark");
    body.classList.toggle("light");
};