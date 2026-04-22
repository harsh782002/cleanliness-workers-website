// 🔥 SLIDESHOW
let index = 0;

function showSlides() {
  let slides = document.getElementsByClassName("slide");

  if (slides.length > 0) {
    for (let i = 0; i < slides.length; i++) {
      slides[i].style.display = "none";
    }

    index++;
    if (index > slides.length) index = 1;

    slides[index - 1].style.display = "block";
  }


  setTimeout(showSlides, 2000);
}

window.onload = showSlides;


// 🔐 LOGIN OTP
let generatedOTP;

function sendOTP() {
  let phone = document.getElementById("phone");

  if (!phone) return;

  let value = phone.value;

  if (value.length !== 10) {
    alert("Enter valid phone number");
    return;
  }

  generatedOTP = Math.floor(1000 + Math.random() * 9000);
  alert("OTP: " + generatedOTP);
}

function verifyOTP() {
  let otpInput = document.getElementById("otp");

  if (!otpInput) return;

  if (otpInput.value == generatedOTP) {
    alert("Login Successful ✅");
    window.location.href = "index.html";
  } else {
    alert("Invalid OTP ❌");
  }
}

function showDocuments() {
  let form = document.getElementById("docForm");

  if (form.style.display === "none") {
    form.style.display = "block";
  } else {
    form.style.display = "none";
  }
}



  function toggleFeedback() {
  let form = document.getElementById("feedbackForm");

  if (form.style.display === "none") {
    form.style.display = "block";
  } else {
    form.style.display = "none";
  }
}
