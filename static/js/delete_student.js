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

    const result =
    await response.json();

    const studentInfo =
    document.getElementById(
    "studentInfo"
    );

    if(result.message){

        studentInfo.innerHTML =
        "<p>Student Not Found</p>";

        return;
    }

    studentInfo.innerHTML =
    `
    <p><strong>Name:</strong>
    ${result.name}</p>

    <p><strong>Department:</strong>
    ${result.department}</p>

    <p><strong>Semester:</strong>
    ${result.semester}</p>
    `;
});


document
.getElementById("deleteButton")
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

    const confirmDelete =
    confirm(
    "Are you sure you want to delete this student?"
    );

    if(!confirmDelete){

        return;
    }

    const response =
    await fetch(
    "/delete-student-data",
    {
        method: "POST",

        headers:{
            "Content-Type":
            "application/json"
        },

        body: JSON.stringify({

            enrollmentNumber:
            enrollment

        })
    });

    const result =
    await response.json();

    document
    .getElementById("message")
    .innerText =
    result.message;

});


document
.getElementById("backButton")
.addEventListener("click", function(){

    window.location.href =
    "/teacher-dashboard";

});