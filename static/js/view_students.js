const tableBody =
document.getElementById("studentTableBody");

fetch("/get-students")

.then(function(response){

    return response.json();

})

.then(function(students){

    students.forEach(function(student){

        tableBody.innerHTML +=
        `
        <tr>
            <td>${student.name}</td>
            <td>${student.enrollment_no}</td>
            <td>${student.department}</td>
            <td>${student.semester}</td>
        </tr>
        `;

    });

});

document
.getElementById("backButton")
.addEventListener("click", function(){

    window.location.href =
    "/teacher-dashboard";

});