document.getElementById("y").textContent=new Date().getFullYear();
const form=document.querySelector(".join-form");
form.addEventListener("submit",e=>{e.preventDefault();const email=new FormData(form).get("email");form.reset();alert("Thanks, we got you on the list: "+email)});
