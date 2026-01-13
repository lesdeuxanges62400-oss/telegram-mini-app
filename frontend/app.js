const tg = Telegram.WebApp;
tg.ready();

fetch("http://127.0.0.1:8000/api/init", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
        user: tg.initDataUnsafe.user
    })
})
.then(res => res.json())
.then(data => {
    document.getElementById("user").innerText =
        "Bienvenue " + data.data.user.first_name;
});
