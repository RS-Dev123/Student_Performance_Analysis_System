let performanceChart = null;

const tableBody =
document.getElementById(
"sgpaTableBody"
);

document
.getElementById("loadReportButton")
.addEventListener("click", async function(){

    const enrollmentNumber =
    document.getElementById(
    "enrollmentNumber"
    ).value;

    if(enrollmentNumber === ""){

        alert(
        "Enter Enrollment Number"
        );

        return;
    }

    try{

        const response =
        await fetch(
            "/overall-report-data",
            {
                method:"POST",

                headers:{
                    "Content-Type":
                    "application/json"
                },

                body:JSON.stringify({

                    enrollmentNumber:
                    enrollmentNumber

                })
            }
        );

        const sgpaData =
        await response.json();

        tableBody.innerHTML = "";

        if(
            !sgpaData ||
            sgpaData.length === 0
        ){

            alert(
            "No Academic Data Found"
            );

            document
            .getElementById(
            "highestSgpa"
            ).innerText =
            "Highest SGPA : 0";

            document
            .getElementById(
            "averageSgpa"
            ).innerText =
            "Average SGPA : 0";

            document
            .getElementById(
            "cgpa"
            ).innerText =
            "CGPA : 0";

            if(performanceChart){

                performanceChart.destroy();
            }

            return;
        }

        let totalSgpa = 0;

        let highestSgpa = 0;

        const semesters = [];

        const sgpas = [];

        sgpaData.forEach(function(item){

            totalSgpa += item.sgpa;

            if(
                item.sgpa >
                highestSgpa
            ){

                highestSgpa =
                item.sgpa;
            }

            semesters.push(
                "Semester " +
                item.semester
            );

            sgpas.push(
                item.sgpa
            );

            tableBody.innerHTML +=
            `
            <tr>
                <td>${item.semester}</td>
                <td>${item.sgpa}</td>
            </tr>
            `;
        });

        const averageSgpa =
        (
            totalSgpa /
            sgpaData.length
        ).toFixed(2);

        document
        .getElementById(
        "highestSgpa"
        ).innerText =
        "Highest SGPA : " +
        highestSgpa;

        document
        .getElementById(
        "averageSgpa"
        ).innerText =
        "Average SGPA : " +
        averageSgpa;

        document
        .getElementById(
        "cgpa"
        ).innerText =
        "CGPA : " +
        averageSgpa;

        const ctx =
        document
        .getElementById(
        "performanceChart"
        )
        .getContext("2d");

        if(performanceChart){

            performanceChart.destroy();
        }

        performanceChart =
        new Chart(ctx, {

            type:"line",

            data:{

                labels:semesters,

                datasets:[{

                    label:
                    "SGPA Progress",

                    data:sgpas,

                    borderWidth:3,

                    tension:0.3,

                    fill:false

                }]
            },

            options:{

                responsive:true,

                maintainAspectRatio:false,

                plugins:{

                    legend:{

                        display:true

                    }
                },

                scales:{

                    y:{

                        min:0,

                        max:10

                    }
                }
            }
        });

    }
    catch(error){

        console.error(
        error
        );

        alert(
        "Error Loading Report"
        );
    }

});

document
.getElementById("backButton")
.addEventListener("click", function(){

    window.location.href =
    "/student-dashboard";

});