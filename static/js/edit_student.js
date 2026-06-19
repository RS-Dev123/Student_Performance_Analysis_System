document
.getElementById("searchButton")
.addEventListener("click", async function(){

    const enrollment =
    document.getElementById(
    "enrollmentNumber"
    ).value;

    if(enrollment === ""){

        alert(
        "Enter Enrollment Number"
        );

        return;
    }

    const response =
    await fetch(
    "/search-student/" + enrollment
    );

    const student =
    await response.json();

    if(student.message){

        alert(
        "Student Not Found"
        );

        return;
    }

    document.getElementById(
    "studentName"
    ).value =
    student.name;

    document.getElementById(
    "department"
    ).value =
    student.department;

    document.getElementById(
    "semester"
    ).value =
    student.semester;

});


document
.getElementById("updateButton")
.addEventListener("click", async function(){

    const enrollment =
    document.getElementById(
    "enrollmentNumber"
    ).value;

    const studentName =
    document.getElementById(
    "studentName"
    ).value;

    const department =
    document.getElementById(
    "department"
    ).value;

    const semester =
    document.getElementById(
    "semester"
    ).value;

    const response =
    await fetch(
    "/update-student",
    {
        method:"POST",

        headers:{
            "Content-Type":
            "application/json"
        },

        body:JSON.stringify({

            enrollmentNumber:
            enrollment,

            studentName:
            studentName,

            department:
            department,

            semester:
            semester

        })
    });

    const result =
    await response.json();

    document.getElementById(
    "message"
    ).innerText =
    result.message;

});


document
.getElementById("backButton")
.addEventListener("click", function(){

    window.location.href =
    "/teacher-dashboard";

});