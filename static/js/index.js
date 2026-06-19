let selectedRole = "";

const studentCard =
document.getElementById("studentCard");

const teacherCard =
document.getElementById("teacherCard");

const continueButton =
document.getElementById("continueButton");

studentCard.addEventListener("click", function(){

    selectedRole = "student";

    studentCard.classList.add("selected");

    teacherCard.classList.remove("selected");

});

teacherCard.addEventListener("click", function(){

    selectedRole = "teacher";

    teacherCard.classList.add("selected");

    studentCard.classList.remove("selected");

});

continueButton.addEventListener("click", function(){

    if(selectedRole === ""){

        alert("Please select a role");

        return;
    }

    if(selectedRole === "student"){

        window.location.href = "/student-login";
    }

    if(selectedRole === "teacher"){

        window.location.href = "/teacher-login";
    }

});