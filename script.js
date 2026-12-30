
/* 響應式導覽列 */
function navFunction() {
    var nav = document.getElementById("myTopnav");

    if (nav.className === "") {
        nav.className = "responsive";
    } else {
        nav.className = "";
    }
}

/* 網頁計時器 */
function showTime() {
    var now = new Date();

    var time = now.toLocaleTimeString("zh-TW", {
        hour12: false
    });

    document.getElementById("clock").innerHTML = time;
}

/* 每秒更新時間 */
showTime();
setInterval(showTime, 1000);
