window.onload = function() {
    let showPw = document.getElementById("show-pw");
    let pw = document.getElementById("password");
    let pwIcon = document.querySelector("#show-pw > i");
    showPw.onclick = function() {
        if (pw.getAttribute("type") == "password") {
            pw.setAttribute("type", "text")
            pwIcon.setAttribute("class", "fa-solid fa-eye-slash")
            document.querySelector("#show-pw > div").innerText = "Ẩn mật khẩu"
        }
        else {
            pw.setAttribute("type", "password");
            pwIcon.setAttribute("class", "fa-solid fa-eye")
            document.querySelector("#show-pw > div").innerText = "Hiện mật khẩu"
        }
    }

    let infors = document.querySelectorAll(".form input")
    let btn = document.getElementById("login-btn")
    for (let infor of infors) {
        infor.onfocus = function() {
            this.style.cssText = "border-color: black;"
        }

        pw.onfocus = function() {
            this.style.cssText = "border-color: black;"
            showPw.style.cssText = "color: black;"
        }

        infor.onblur = function() {
            if (this.value == "") {
                this.style.cssText = "border-color: rgba(0, 0, 0, 0.5);"
            }
            else {
                this.style.cssText = "border-color: black;"
            }

            if (pw.value != "") {
                showPw.style.cssText = "border-color: black; color: black;"
            }
            else {
                showPw.style.cssText = "color: rgba(0, 0, 0, 0.5);"
            }
        }

        function pwIncorrect() {
            pw.style.cssText = "border-color: red; color: red;";
            showPw.style.cssText = "color: red;"
        }

        btn.onclick = function() {
            if (infors[0].value == "") {
                alert("Bạn chưa nhập thông tin đăng nhập!");

            }
            else if (document.getElementById("login-name").value != "" && pw.value == "") {
                alert("Bạn chưa nhập mật khẩu!")
                pwIncorrect();
            }   
            else if (pw.value != "abc123") {
                alert("Sai mật khẩu hoặc thông tin đăng nhập!");
                pwIncorrect();
            }
            else {
                btn.setAttribute("href", "index.html")
            }
        }
    }


}