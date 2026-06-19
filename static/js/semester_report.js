let semesterChart = null;

document
.getElementById("loadReportButton")
.addEventListener("click", async function(){

    const enrollmentNumber =
    document.getElementById(
    "enrollmentNumber"
    ).value;

    const semester =
    document.getElementById(
    "semesterSelect"
    ).value;

    if(
        enrollmentNumber === "" ||
        semester === ""
    ){

        alert(
        "Enter Enrollment Number and Select Semester"
        );

        return;
    }

    const response =
    await fetch(
        "/semester-report-data",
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
                semester

            })
        }
    );

    const data =
    await response.json();

    const tableBody =
    document.getElementById(
    "marksTableBody"
    );

    tableBody.innerHTML = "";

    if(
        !data.marks ||
        data.marks.length === 0
    ){

        alert(
        "No Semester Data Found"
        );

        document
        .getElementById(
        "totalMarks"
        ).innerText =
        "Total Marks : 0";

        document
        .getElementById(
        "percentage"
        ).innerText =
        "Percentage : 0%";

        document
        .getElementById(
        "sgpa"
        ).innerText =
        "SGPA : 0";

        if(semesterChart){

            semesterChart.destroy();
        }

        return;
    }

    const subjects = [];

    const marks = [];

    data.marks.forEach(function(item){

        subjects.push(
            item.subject_name
        );

        marks.push(
            item.obtained_marks
        );

        tableBody.innerHTML +=
        `
        <tr>
            <td>${item.subject_name}</td>
            <td>${item.obtained_marks}</td>
        </tr>
        `;

    });

    if(data.result){

        document
        .getElementById(
        "totalMarks"
        ).innerText =
        "Total Marks : " +
        data.result.total_marks;

        document
        .getElementById(
        "percentage"
        ).innerText =
        "Percentage : " +
        data.result.percentage +
        "%";

        document
        .getElementById(
        "sgpa"
        ).innerText =
        "SGPA : " +
        data.result.sgpa;

    }

    const ctx =
    document
    .getElementById(
    "semesterPieChart"
    )
    .getContext("2d");

    if(semesterChart){

        semesterChart.destroy();

    }

    semesterChart =
    new Chart(ctx, {

        type:"pie",

        data:{

            labels:subjects,

            datasets:[{

                label:"Marks",

                data:marks

            }]

        },

        options:{

            responsive:true,

            plugins:{

                legend:{

                    position:"bottom"

                }

            }

        }

    });

});

document
.getElementById("backButton")
.addEventListener("click", function(){

    window.location.href =
    "/student-dashboard";

});