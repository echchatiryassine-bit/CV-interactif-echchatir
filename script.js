let btnProject = document.getElementById("showProject")
let boxProject = document.getElementById("projectBox")
let darkBtn = document.getElementById("darkModeBtn")

btnProject.onclick = function () {
boxProject.classList.toggle("d-none")
}

darkBtn.onclick = function () {
document.body.classList.toggle("dark-mode")
}
