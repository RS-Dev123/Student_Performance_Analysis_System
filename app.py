from flask import Flask
from flask import render_template
from flask import request
from flask import jsonify
import numpy as np
import pandas as pd
import matplotlib.pyplot as plt

from database import get_database_connection

app = Flask(__name__)


# HOME PAGE

@app.route("/")
def home():

    return render_template("index.html")


# STUDENT LOGIN

@app.route("/student-login")
def student_login():

    return render_template(
        "student_login.html"
    )


# TEACHER LOGIN

@app.route("/teacher-login")
def teacher_login():

    return render_template(
        "teacher_login.html"
    )


# STUDENT DASHBOARD

@app.route("/student-dashboard")
def student_dashboard():

    return render_template(
        "student_dashboard.html"
    )


# SEMESTER REPORT

@app.route("/semester-report")
def semester_report():

    return render_template(
        "semester_report.html"
    )


# OVERALL REPORT

@app.route("/overall-report")
def overall_report():

    return render_template(
        "overall_report.html"
    )


# TEACHER DASHBOARD

@app.route("/teacher-dashboard")
def teacher_dashboard():

    return render_template(
        "teacher_dashboard.html"
    )


# ADD STUDENT

@app.route("/add-student")
def add_student():

    return render_template(
        "add_student.html"
    )


# EDIT STUDENT

@app.route("/edit-student")
def edit_student():

    return render_template(
        "edit_student.html"
    )


# DELETE STUDENT

@app.route("/delete-student")
def delete_student():

    return render_template(
        "delete_student.html"
    )


# VIEW STUDENTS

@app.route("/view-students")
def view_students():

    return render_template(
        "view_students.html"
    )


# ENTER MARKS

@app.route("/enter-marks")
def enter_marks():

    return render_template(
        "enter_marks.html"
    )

# ANALYTICS DASHBOARD

@app.route("/analytics-dashboard")
def analytics_dashboard():

    return render_template(
        "analytics_dashboard.html"
    )

# SAVE STUDENT

@app.route("/save-student", methods=["POST"])
def save_student():

    data = request.get_json()

    student_name = data["studentName"]
    enrollment_no = data["enrollmentNumber"]
    department = data["department"]
    semester = data["semester"]
    password = data["studentPassword"]

    connection = get_database_connection()

    cursor = connection.cursor()

    cursor.execute(
        """
        SELECT *
        FROM students
        WHERE enrollment_no=%s
        """,
        (enrollment_no,)
    )

    existing_student = cursor.fetchone()

    if existing_student:

        cursor.close()
        connection.close()

        return jsonify({
            "message":
            "Enrollment Number Already Exists"
        })

    cursor.execute(
        """
        INSERT INTO students
        (
            enrollment_no,
            name,
            semester,
            department,
            password
        )
        VALUES
        (
            %s,
            %s,
            %s,
            %s,
            %s
        )
        """,
        (
            enrollment_no,
            student_name,
            semester,
            department,
            password
        )
    )

    connection.commit()

    cursor.close()
    connection.close()

    return jsonify({
        "message":
        "Student Added Successfully"
    })

# GET ALL STUDENTS

@app.route("/get-students")
def get_students():

    connection = get_database_connection()

    cursor = connection.cursor(
        dictionary=True
    )

    cursor.execute(
        """
        SELECT *
        FROM students
        ORDER BY enrollment_no
        """
    )

    students = cursor.fetchall()

    cursor.close()
    connection.close()

    return jsonify(students)

# SEARCH STUDENT

@app.route("/search-student/<enrollment_no>")
def search_student(enrollment_no):

    connection = get_database_connection()

    cursor = connection.cursor(
        dictionary=True
    )

    cursor.execute(
        """
        SELECT *
        FROM students
        WHERE enrollment_no=%s
        """,
        (enrollment_no,)
    )

    student = cursor.fetchone()

    cursor.close()
    connection.close()

    if student:

        return jsonify(student)

    return jsonify({
        "message":
        "Student Not Found"
    })

# DELETE STUDENT

@app.route(
    "/delete-student-data",
    methods=["POST"]
)
def delete_student_data():

    data = request.get_json()

    enrollment_no = data[
        "enrollmentNumber"
    ]

    connection = get_database_connection()

    cursor = connection.cursor()

    cursor.execute(
        """
        DELETE FROM students
        WHERE enrollment_no=%s
        """,
        (enrollment_no,)
    )

    connection.commit()

    cursor.close()
    connection.close()

    return jsonify({
        "message":
        "Student Deleted Successfully"
    })

# UPDATE STUDENT

@app.route(
    "/update-student",
    methods=["POST"]
)
def update_student():

    data = request.get_json()

    enrollment_no = data["enrollmentNumber"]

    student_name = data["studentName"]

    department = data["department"]

    semester = data["semester"]

    connection = get_database_connection()

    cursor = connection.cursor()

    cursor.execute(
        """
        UPDATE students
        SET
        name=%s,
        department=%s,
        semester=%s
        WHERE enrollment_no=%s
        """,
        (
            student_name,
            department,
            semester,
            enrollment_no
        )
    )

    connection.commit()

    cursor.close()
    connection.close()

    return jsonify({
        "message":
        "Student Updated Successfully"
    })

# TEACHER LOGIN CHECK

@app.route(
    "/teacher-login-check",
    methods=["POST"]
)
def teacher_login_check():

    data = request.get_json()

    email = data["email"]

    password = data["password"]

    connection = get_database_connection()

    cursor = connection.cursor(
        dictionary=True
    )

    cursor.execute(
        """
        SELECT *
        FROM teachers
        WHERE email=%s
        AND password=%s
        """,
        (
            email,
            password
        )
    )

    teacher = cursor.fetchone()

    cursor.close()
    connection.close()

    if teacher:

        return jsonify({
            "success":True
        })

    return jsonify({
        "success":False,
        "message":
        "Invalid Email or Password"
    })
# STUDENT LOGIN CHECK

@app.route(
    "/student-login-check",
    methods=["POST"]
)
def student_login_check():

    data = request.get_json()

    enrollment_no = data["enrollmentNumber"]

    password = data["password"]

    connection = get_database_connection()

    cursor = connection.cursor(
        dictionary=True
    )

    cursor.execute(
        """
        SELECT *
        FROM students
        WHERE enrollment_no=%s
        AND password=%s
        """,
        (
            enrollment_no,
            password
        )
    )

    student = cursor.fetchone()

    cursor.close()
    connection.close()

    if student:

        return jsonify({
            "success":True
        })

    return jsonify({
        "success":False,
        "message":
        "Invalid Enrollment Number or Password"
    })
@app.route(
    "/save-marks",
    methods=["POST"]
)
def save_marks():

    connection = None
    cursor = None

    try:

        data = request.get_json()

        enrollment_no = data["enrollmentNumber"]
        semester = data["semester"]
        subjects = data["subjects"]

        connection = get_database_connection()

        cursor = connection.cursor()

        cursor.execute(
            """
            DELETE FROM marks
            WHERE enrollment_no=%s
            AND semester=%s
            """,
            (
                enrollment_no,
                semester
            )
        )

        total = 0

        for subject in subjects:

            subject_name = subject["subject"]
            obtained_marks = int(subject["marks"])

            total += obtained_marks

            cursor.execute(
                """
                INSERT INTO marks
                (
                    enrollment_no,
                    semester,
                    subject_name,
                    obtained_marks
                )
                VALUES
                (
                    %s,
                    %s,
                    %s,
                    %s
                )
                """,
                (
                    enrollment_no,
                    semester,
                    subject_name,
                    obtained_marks
                )
            )

        average = total / len(subjects)

        percentage = average

        sgpa = round(
            percentage / 10,
            2
        )

        cursor.execute(
            """
            DELETE FROM semester_result
            WHERE enrollment_no=%s
            AND semester=%s
            """,
            (
                enrollment_no,
                semester
            )
        )

        cursor.execute(
            """
            INSERT INTO semester_result
            (
                enrollment_no,
                semester,
                total_marks,
                average_marks,
                percentage,
                sgpa
            )
            VALUES
            (
                %s,
                %s,
                %s,
                %s,
                %s,
                %s
            )
            """,
            (
                enrollment_no,
                semester,
                total,
                average,
                percentage,
                sgpa
            )
        )

        connection.commit()

        return jsonify({
            "message":
            "Marks Saved Successfully"
        })

    except Exception as e:

        if connection:
            connection.rollback()

        print("SAVE MARKS ERROR:", e)

        return jsonify({
            "message": str(e)
        }), 500

    finally:

        if cursor:
            cursor.close()

        if connection:
            connection.close()

# GET SEMESTER REPORT

@app.route(
    "/semester-report-data",
    methods=["POST"]
)
def semester_report_data():

    data = request.get_json()

    enrollment_no =data["enrollmentNumber"]

    semester =data["semester"]

    connection = get_database_connection()

    cursor = connection.cursor(
        dictionary=True
    )

    cursor.execute(
        """
        SELECT
        subject_name,
        obtained_marks
        FROM marks
        WHERE enrollment_no=%s
        AND semester=%s
        """,
        (
            enrollment_no,
            semester
        )
    )

    marks = cursor.fetchall()

    cursor.execute(
        """
        SELECT
        total_marks,
        percentage,
        sgpa
        FROM semester_result
        WHERE enrollment_no=%s
        AND semester=%s
        """,
        (
            enrollment_no,
            semester
        )
    )

    result = cursor.fetchone()

    cursor.close()
    connection.close()

    return jsonify({
        "marks": marks,
        "result": result
    })
# OVERALL REPORT DATA

@app.route(
    "/overall-report-data",
    methods=["POST"]
)
def overall_report_data():

    data = request.get_json()

    enrollment_no = data["enrollmentNumber"]

    connection = get_database_connection()

    cursor = connection.cursor(
        dictionary=True
    )

    cursor.execute(
        """
        SELECT
        semester,
        sgpa
        FROM semester_result
        WHERE enrollment_no=%s
        ORDER BY semester
        """,
        (enrollment_no,)
    )

    results = cursor.fetchall()

    cursor.close()
    connection.close()

    return jsonify(results)

# GENERATE ANALYTICS GRAPH

@app.route(
    "/generate-analytics-chart/<enrollment_no>"
)
def generate_analytics_chart(
    enrollment_no
):

    connection = get_database_connection()

    query = """
    SELECT
    semester,
    sgpa
    FROM semester_result
    WHERE enrollment_no=%s
    ORDER BY semester
    """

    df = pd.read_sql(
        query,
        connection,
        params=[enrollment_no]
    )

    connection.close()

    if len(df) == 0:

        return jsonify({
            "chart":""
        })

    plt.figure(
        figsize=(8,5)
    )

    plt.plot(
        df["semester"],
        df["sgpa"],
        marker="o"
    )

    plt.title(
        "Student Performance Trend"
    )

    plt.xlabel(
        "Semester"
    )

    plt.ylabel(
        "SGPA"
    )

    plt.grid(True)

    chart_path = (
        "static/charts/analytics_" +
        enrollment_no +
        ".png"
    )

    plt.savefig(
        chart_path
    )

    plt.close()

    return jsonify({

        "chart":
        "/" + chart_path

    })

# ANALYTICS DATA

@app.route(
    "/analytics-data",
    methods=["POST"]
)
def analytics_data():

    data = request.get_json()

    enrollment_no = data[
        "enrollmentNumber"
    ]

    connection = get_database_connection()

    query = """
    SELECT
    semester,
    sgpa
    FROM semester_result
    WHERE enrollment_no=%s
    ORDER BY semester
    """

    df = pd.read_sql(
        query,
        connection,
        params=[enrollment_no]
    )

    connection.close()

    if len(df) == 0:

        return jsonify({
            "success":False
        })

    sgpas = df["sgpa"].values

    analytics = {

        "success":True,

        "highest":
        float(np.max(sgpas)),

        "lowest":
        float(np.min(sgpas)),

        "average":
        float(np.mean(sgpas)),

        "median":
        float(np.median(sgpas)),

        "std":
        float(np.std(sgpas)),

        "cgpa":
        float(np.mean(sgpas))

    }

    return jsonify(
        analytics
    )

if __name__ == "__main__":

    app.run(
        debug=True
    )


  