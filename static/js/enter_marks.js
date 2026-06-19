const semesterSubjects = {

    1: [
        "Engineering Mathematics-I",
        "Programming for Problem Solving",
        "Engineering Physics",
        "Basic Electrical Engineering",
        "English",
        "Engineering Graphics",
        "Physics Lab",
        "Programming Lab"
    ],

    2: [
        "Engineering Mathematics-II",
        "Engineering Chemistry",
        "Basic Electronics Engineering",
        "Workshop Practice",
        "Environmental Science",
        "Programming Lab",
        "Electronics Lab"
    ],

    3: [
        "Data Structures",
        "Discrete Mathematics",
        "Digital Logic Design",
        "OOP",
        "Computer Organization",
        "Data Structures Lab",
        "OOP Lab"
    ],

    4: [
        "DAA",
        "Operating Systems",
        "DBMS",
        "Probability & Statistics",
        "Software Engineering",
        "DBMS Lab",
        "OS Lab"
    ],

    5: [
        "Computer Networks",
        "Theory of Computation",
        "Compiler Design",
        "Artificial Intelligence",
        "Professional Elective-I",
        "Networks Lab",
        "AI Lab"
    ],

    6: [
        "Machine Learning",
        "Web Technologies",
        "Cryptography",
        "Distributed Systems",
        "Professional Elective-II",
        "Mini Project",
        "Web Development Lab"
    ],

    7: [
        "Cloud Computing",
        "Big Data Analytics",
        "Professional Elective-III",
        "Professional Elective-IV",
        "Industrial Training",
        "Major Project-I"
    ],

    8: [
        "Major Project-II",
        "Internship",
        "Seminar",
        "Comprehensive Viva",
        "Open Elective"
    ]
};

const subjectContainer =
document.getElementById("subjectContainer");

document
.getElementById("generateSubjectsButton")
.addEventListener("click", function () {

    const semester =
    document.getElementById("semester").value;

    subjectContainer.innerHTML = "";

    if (semester === "") {

        alert("Select Semester");
        return;
    }

    const subjects =
    semesterSubjects[semester];

    subjects.forEach(function (subject) {

        const label =
        document.createElement("p");

        label.innerText =
        subject;

        const input =
        document.createElement("input");

        input.type = "number";

        input.min = "0";

        input.max = "100";

        input.placeholder =
        "Enter Marks";

        input.dataset.subject =
        subject;

        input.classList.add(
        "subject-input"
        );

        subjectContainer.appendChild(
        label
        );

        subjectContainer.appendChild(
        input
        );

    });

});

document
.getElementById("calculateButton")
.addEventListener("click", function () {

    const inputs =
    document.querySelectorAll(
    ".subject-input"
    );

    if (inputs.length === 0) {

        alert(
        "Load subjects first"
        );

        return;
    }

    let total = 0;

    inputs.forEach(function (input) {

        total += Number(
            input.value || 0
        );

    });

    const average =
    total / inputs.length;

    const percentage =
    average;

    const sgpa =
    (percentage / 10).toFixed(2);

    document.getElementById(
    "totalMarks"
    ).innerText =
    "Total Marks : " + total;

    document.getElementById(
    "averageMarks"
    ).innerText =
    "Average Marks : " +
    average.toFixed(2);

    document.getElementById(
    "percentage"
    ).innerText =
    "Percentage : " +
    percentage.toFixed(2) + "%";

    document.getElementById(
    "sgpa"
    ).innerText =
    "SGPA : " + sgpa;

});

document
.getElementById("saveButton")
.addEventListener("click", async function(){

    const enrollmentNumber =
    document.getElementById(
    "enrollmentNumber"
    ).value;

    const semester =
    document.getElementById(
    "semester"
    ).value;

    if(
        enrollmentNumber === "" ||
        semester === ""
    ){

        alert(
        "Enter Enrollment Number and Semester"
        );

        return;
    }

    const inputs =
    document.querySelectorAll(
    ".subject-input"
    );

    const subjects = [];

    inputs.forEach(function(input){

        subjects.push({

            subject:
            input.dataset.subject,

            marks:
            Number(
                input.value || 0
            )

        });

    });

    const response =
    await fetch(
        "/save-marks",
        {
            method:"POST",

            headers:{
                "Content-Type":
                "application/json"
            },

            body:JSON.stringify({

                enrollmentNumber:
                enrollmentNumber,

                semester:
                semester,

                subjects:
                subjects

            })
        }
    );

    const result =
    await response.json();

    alert(
        result.message
    );

});

document
.getElementById("backButton")
.addEventListener("click", function () {

    window.location.href =
    "/teacher-dashboard";

});