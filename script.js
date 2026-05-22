window.addEventListener("scroll", () => {

  const navbar = document.querySelector(".navbar");

  if(window.scrollY > 50){
    navbar.style.background = "rgba(2,6,23,0.85)";
  } else {
    navbar.style.background = "rgba(255,255,255,0.05)";
  }

});

console.log("Website berhasil dijalankan!");

alert("Selamat datang di website profil siswa!");

function showMessage(){
  alert("Project sedang dibuka!");
}