
CREATE DATABASE IF NOT EXISTS student_analytics;

USE student_analytics;

CREATE TABLE teachers (
    teacher_id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL
);

CREATE TABLE students (
    enrollment_no VARCHAR(30) PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    semester INT NOT NULL,
    department VARCHAR(100),
    password VARCHAR(255) NOT NULL
);
CREATE TABLE subjects (
    subject_id INT AUTO_INCREMENT PRIMARY KEY,
    semester INT NOT NULL,
    subject_name VARCHAR(255) NOT NULL
);

CREATE TABLE marks (
    id INT AUTO_INCREMENT PRIMARY KEY,
    enrollment_no VARCHAR(30) NOT NULL,
    semester INT NOT NULL,
    subject_name VARCHAR(255) NOT NULL,
    obtained_marks INT NOT NULL,
    total_marks INT DEFAULT 100,

    FOREIGN KEY (enrollment_no)
    REFERENCES students(enrollment_no)
    ON DELETE CASCADE
);

CREATE TABLE semester_result (
    id INT AUTO_INCREMENT PRIMARY KEY,
    enrollment_no VARCHAR(30) NOT NULL,
    semester INT NOT NULL,

    total_marks FLOAT,
    average_marks FLOAT,
    percentage FLOAT,
    sgpa FLOAT,

    FOREIGN KEY (enrollment_no)
    REFERENCES students(enrollment_no)
    ON DELETE CASCADE
);

INSERT INTO subjects (semester, subject_name) VALUES
(1,'Engineering Mathematics-I'),
(1,'Programming for Problem Solving (C/Python)'),
(1,'Engineering Physics'),
(1,'Basic Electrical Engineering'),
(1,'English / Communication Skills'),
(1,'Engineering Graphics'),
(1,'Physics Lab'),
(1,'Programming Lab');

INSERT INTO subjects (semester, subject_name) VALUES
(2,'Engineering Mathematics-II'),
(2,'Engineering Chemistry'),
(2,'Basic Electronics Engineering'),
(2,'Workshop Practice'),
(2,'Environmental Science'),
(2,'Python/C Programming Lab'),
(2,'Electronics Lab');

INSERT INTO subjects (semester, subject_name) VALUES
(3,'Data Structures & Algorithms'),
(3,'Discrete Mathematics'),
(3,'Digital Logic Design'),
(3,'Object-Oriented Programming (Java/C++)'),
(3,'Computer Organization & Architecture'),
(3,'Data Structures Lab'),
(3,'OOP Lab');

INSERT INTO subjects (semester, subject_name) VALUES
(4,'Design & Analysis of Algorithms'),
(4,'Operating Systems'),
(4,'Database Management Systems (DBMS)'),
(4,'Probability & Statistics'),
(4,'Software Engineering'),
(4,'DBMS Lab'),
(4,'OS Lab');


INSERT INTO subjects (semester, subject_name) VALUES
(5,'Computer Networks'),
(5,'Theory of Computation'),
(5,'Compiler Design'),
(5,'Artificial Intelligence'),
(5,'Professional Elective-I'),
(5,'Networks Lab'),
(5,'AI Lab');


INSERT INTO subjects (semester, subject_name) VALUES
(6,'Machine Learning'),
(6,'Web Technologies'),
(6,'Cryptography & Network Security'),
(6,'Distributed Systems'),
(6,'Professional Elective-II'),
(6,'Mini Project'),
(6,'Web Development Lab');


INSERT INTO subjects (semester, subject_name) VALUES
(7,'Cloud Computing'),
(7,'Big Data Analytics'),
(7,'Professional Elective-III'),
(7,'Professional Elective-IV'),
(7,'Internship / Industrial Training'),
(7,'Major Project-I');


INSERT INTO subjects (semester, subject_name) VALUES
(8,'Major Project-II'),
(8,'Internship'),
(8,'Seminar'),
(8,'Comprehensive Viva'),
(8,'Open Elective');


INSERT INTO teachers(name,email,password)
VALUES(
'Admin Teacher',
'admin@uem.edu',
'admin123'
);