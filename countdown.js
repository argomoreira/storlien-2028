const target = new Date("2028-04-13T00:00:00+02:00").getTime();

function updateCountdown() {
    const remaining = target - Date.now();

    if (remaining <= 0) {
        document.getElementById("timer").textContent =
            "🎉 A aventura começou!";
        return;
    }

    const days = Math.floor(remaining / 86400000);
    const hours = Math.floor((remaining / 3600000) % 24);
    const minutes = Math.floor((remaining / 60000) % 60);
    const seconds = Math.floor((remaining / 1000) % 60);

    document.getElementById("timer").textContent =
        `${days} dias · ${hours}h · ${minutes}min · ${seconds}s`;
}

updateCountdown();
if (Date.now() < target) {
    const tick = setInterval(() => {
        updateCountdown();
        if (Date.now() >= target) clearInterval(tick);
    }, 1000);
}
