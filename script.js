let btn = document.getElementById("generatorbtn");
let marksInput = document.getElementById("marks");
let marksValue = document.getElementById("marksvalue");

// marksvalue show function
marksInput.addEventListener("input", function () {
   marksValue.innerText = marksInput.value;
});

btn.addEventListener("click", function () {
   let name = document.getElementById("name").value;
   let roll = document.getElementById("roll").value;
   let email = document.getElementById("email").value;
   let age = document.getElementById("age").value;

   // gender
   let gender = document.querySelector('input[name="gender"]:checked');
   gender = gender ? gender.value : "--";

   //courses
   let selectedcourses = document.querySelectorAll('input[type="checkbox"]:checked');
   let courses = [];
   selectedcourses.forEach(c => courses.push(c.value));

   //marks
   let marks = marksInput.value;

   //show card
   document.getElementById("cardName").innerText = name || "student name";
   document.getElementById("cardRoll").innerText = roll ? "Roll No:" + roll : "Roll No:--"

   document.getElementById("cardEmail").innerText = email ? "Email:" + email : "Email:--"

   document.getElementById("cardAge").innerText = age ? "Age:" + age : "Age:--"

   document.getElementById("cardGender").innerText = gender ? "Gender:" + gender : "Gender:--"

   document.getElementById("cardCourse").innerText = courses.length ? "courses:" + courses.join(",") : "Courses:--";

   document.getElementById("cardMarks").innerText = "marks:" + marks + "/100";



});