function sayHello() {
    alert("أهلاً وسهلاً بك في صفحة البحث!");
    document.getElementById("welcomeText").innerText = "أهلاً بك يا دكتور، يسعدنا تصفحك للبحث 🌟";
}

function changeBgColor() {
    let colors = ["#f0f8ff", "#fff0f5", "#f5fffa", "#fffacd", "#e6e6fa"];
    let randomColor = colors[Math.floor(Math.random() * colors.length)];
    document.body.style.backgroundColor = randomColor;
}