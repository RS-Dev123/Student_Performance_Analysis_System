const saveButton =
document.getElementById("saveButton");

const backButton =
document.getElementById("backButton");

const message =
document.getElementById("message");

saveButton.addEventListener("click", async function(){

    const studentName =
    document.getElementById("studentName").value;

    const enrollmentNumber =
    document.getElementById("enrollmentNumber").value;

    const department =
    document.getElementById("department").value;

    const semester =
    document.getElementById("semester").value;

    const studentPassword =
    document.getElementById("studentPassword").value;

    if(
        studentName === "" ||
        enrollmentNumber === "" ||
        department === "" ||
        semester === "" ||
        studentPassword === ""
    ){

        message.style.color = "red";

        message.innerText =
        "Please fill all fields";

        return;
    }

    const response = await fetch("/save-student", {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({

            studentName: studentName,
            enrollmentNumber: enrollmentNumber,
            department: department,
            semester: semester,
            studentPassword: studentPassword

        })

    });

    const result = await response.json();

    message.style.color = "green";

    message.innerText = result.message;

});

backButton.addEventListener("click", function(){

    window.location.href =
    "/teacher-dashboard";

});