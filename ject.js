const successNotification = () =>{
    const errors = document.querySelectorAll(".error");
    const success = document.querySelector(".success")

    const all_errors = [...errors]
     
  if(all_errors.every((error) => error.textContent == "")){

    success.style.opacity = "1";
    // success.scrollIntoView({
    //   behavior: "smooth"
    // })

   setTimeout(() =>{
    success.style.opacity = "0";
   }, 2000);
   
}else{
    success.style.opacity = "0";
}
}

const validateForm = () => {
    const inputs = document.querySelectorAll("input")
    inputs.forEach((input)=> input.classList.remove("invalid"))

    const textareas = document.querySelectorAll("textarea");
  textareas.forEach((value) => {
    value.classList.remove("invalid");
  });

  const firstName = document.querySelector("#first-name");
  const firstError = document.querySelector(".firsterror")

  if(firstName.value ==""){
    firstName.classList.add("invalid")
    firstError.textContent = "This field is required"
  }

  firstName.addEventListener("input", ()=>{
    firstName.classList.remove("invalid");
    firstError.textContent =""
  })

  const lastName = document.querySelector("#email")
  const lastError =  document.querySelector(".lasterror")

  if(lastName.value ==""){
    lastName.classList.add("invalid")
    lastError.textContent = "This field is required"
  }

  lastName.addEventListener("input", ()=>{
    lastName.classList.remove("invalid");
    lastError.textContent = ""
  })

  const message = document.querySelector("#textarea")
  const messError = document.querySelector(".texterror")

  if(message.value ==""){
    message.classList.add("invalid");
    messError.textContent = "This field is required"
  }

  message.addEventListener("input", ()=>{
    message.classList.remove("invalid");
    messError.textContent = ""
  })

}

document.querySelector("#form").addEventListener("submit", (event) => {
  event.preventDefault();
  validateForm();
  successNotification()
});

const toggler = document.querySelector(".navbar-toggler")
const icon = toggler .querySelector("i");

toggler.addEventListener("click", () =>{
    if(icon.classList.contains("bi-list")){

        icon.classList.remove("bi-list");
        icon.classList.add("bi-x");
    }else{
        icon.classList.remove("bi-x");
        icon.classList.add("bi-list");
    }
    
})

