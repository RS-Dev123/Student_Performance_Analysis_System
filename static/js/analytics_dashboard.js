document
.getElementById("analyzeButton")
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
            "/analytics-data",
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

        const data =
        await response.json();

        if(!data.success){

            alert(
            "No Analytics Data Found"
            );

            return;
        }

        document
        .getElementById(
        "highestSgpa"
        ).innerText =
        "Highest SGPA : " +
        data.highest.toFixed(2);

        document
        .getElementById(
        "lowestSgpa"
        ).innerText =
        "Lowest SGPA : " +
        data.lowest.toFixed(2);

        document
        .getElementById(
        "averageSgpa"
        ).innerText =
        "Average SGPA : " +
        data.average.toFixed(2);

        document
        .getElementById(
        "medianSgpa"
        ).innerText =
        "Median SGPA : " +
        data.median.toFixed(2);

        document
        .getElementById(
        "stdDeviation"
        ).innerText =
        "Standard Deviation : " +
        data.std.toFixed(2);

        document
        .getElementById(
        "cgpa"
        ).innerText =
        "CGPA : " +
        data.cgpa.toFixed(2);

        /* MATPLOTLIB GRAPH */

        const chartResponse =
        await fetch(
            "/generate-analytics-chart/" +
            enrollmentNumber
        );

        const chartData =
        await chartResponse.json();

        document
        .getElementById(
        "analyticsChart"
        ).src =
        chartData.chart +
        "?t=" +
        new Date().getTime();

    }
    catch(error){

        console.error(error);

        alert(
        "Analytics Error"
        );
    }

});

document
.getElementById("backButton")
.addEventListener("click", function(){

    window.location.href =
    "/teacher-dashboard";

});