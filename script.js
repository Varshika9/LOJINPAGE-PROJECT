document.addEventListener("DOMContentLoaded", ()=>{

  const title = document.getElementById("title");
  const nameField = document.getElementById("namefield");
  const signupBtn = document.getElementById("signupbtn");
  const signinBtn = document.getElementById("signinbtn");

  // SIGN IN button click
  signinBtn.addEventListener("click", ()=>{
    nameField.style.display = "none";
    title.textContent = "Sign In";

    signinBtn.classList.add("active");
    signupBtn.classList.remove("active");
  });

  // SIGN UP button click
  signupBtn.addEventListener("click", ()=>{
    nameField.style.display = "block";
    title.textContent = "Sign Up";

    signupBtn.classList.add("active");
    signinBtn.classList.remove("active");
  });

});


