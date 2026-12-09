
const API_URL = "http://localhost:2016/api/courses";

document.addEventListener("DOMContentLoaded", getAllCourses);

document.getElementById("courseForm").addEventListener("submit", async function(e) {
    e.preventDefault();

    const id = document.getElementById("courseId").value;

    const course = {
        courseName: document.getElementById("courseName").value,
        courseDescription: document.getElementById("courseDescription").value,
        duration: document.getElementById("duration").value,
        fee: parseFloat(document.getElementById("fee").value),
        trainerName: document.getElementById("trainerName").value,
        courseMode: document.getElementById("courseMode").value
    };

    try {
        const response = await fetch(id ? `${API_URL}/${id}` : API_URL, {
            method: id ? "PUT" : "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(course)
        });

        if (!response.ok) {
            throw new Error("Unable to save course");
        }

        alert(id ? "Course Updated Successfully" : "Course Added Successfully");

        clearForm();
        getAllCourses();

    } catch (error) {
        alert("Error: " + error.message);
    }
});

async function getAllCourses() {
    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Unable to fetch courses");
        }

        const courses = await response.json();
        displayCourses(courses);

    } catch (error) {
        document.getElementById("courseTable").innerHTML =
            `<tr><td colspan="8">Unable to connect to server. Start your Spring Boot application.</td></tr>`;

        console.error(error);
    }
}

function displayCourses(courses) {
    const table = document.getElementById("courseTable");
    table.innerHTML = "";

    if (courses.length === 0) {
        table.innerHTML = `<tr><td colspan="8">No Courses Found</td></tr>`;
        return;
    }

    courses.forEach(course => {
        const row = document.createElement("tr");

        const values = [
            course.courseId,
            course.courseName,
            course.courseDescription,
            course.duration,
            course.fee,
            course.trainerName,
            course.courseMode
        ];

        values.forEach(value => {
            const cell = document.createElement("td");
            cell.textContent = value ?? "";
            row.appendChild(cell);
        });

        const actionCell = document.createElement("td");

        const editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.className = "edit-btn";
        editButton.addEventListener("click", () => editCourse(course));

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";
        deleteButton.addEventListener("click", () => deleteCourse(course.courseId));

        actionCell.appendChild(editButton);
        actionCell.appendChild(deleteButton);

        row.appendChild(actionCell);
        table.appendChild(row);
    });
}

async function searchCourse() {
    const id = document.getElementById("searchId").value;

    if (!id) {
        alert("Please Enter Course ID");
        return;
    }

    try {
        const response = await fetch(`${API_URL}/${id}`);

        if (!response.ok) {
            throw new Error("Course Not Found");
        }

        const course = await response.json();
        displayCourses([course]);

    } catch (error) {
        alert(error.message);
    }
}

async function filterByTrainer() {
    const trainer = document.getElementById("trainerSearch").value.trim();

    if (!trainer) {
        alert("Please Enter Trainer Name");
        return;
    }

    try {
        const response = await fetch(`${API_URL}/trainer/${encodeURIComponent(trainer)}`);

        if (!response.ok) {
            throw new Error("Unable to filter courses");
        }

        displayCourses(await response.json());

    } catch (error) {
        alert(error.message);
    }
}

async function filterByMode() {
    const mode = document.getElementById("modeSearch").value;

    if (!mode) {
        alert("Please Select Course Mode");
        return;
    }

    try {
        const response = await fetch(`${API_URL}/mode/${mode}`);

        if (!response.ok) {
            throw new Error("Unable to filter courses");
        }

        displayCourses(await response.json());

    } catch (error) {
        alert(error.message);
    }
}

async function filterByFee() {
    const fee = document.getElementById("feeSearch").value;

    if (fee === "" || Number(fee) <= 0) {
        alert("Please Enter a Valid Fee");
        return;
    }

    try {
        const response = await fetch(`${API_URL}/fee/below/${fee}`);

        if (!response.ok) {
            throw new Error("Unable to filter courses");
        }

        displayCourses(await response.json());

    } catch (error) {
        alert(error.message);
    }
}

function editCourse(course) {
    document.getElementById("courseId").value = course.courseId;
    document.getElementById("courseName").value = course.courseName;
    document.getElementById("courseDescription").value = course.courseDescription;
    document.getElementById("duration").value = course.duration;
    document.getElementById("fee").value = course.fee;
    document.getElementById("trainerName").value = course.trainerName;
    document.getElementById("courseMode").value = course.courseMode;

    document.getElementById("formTitle").textContent = "Update Course";
    document.getElementById("submitBtn").textContent = "Update Course";

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

async function deleteCourse(id) {
    if (!confirm("Are you sure you want to delete this course?")) {
        return;
    }

    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        });

        if (!response.ok) {
            throw new Error("Unable to delete course");
        }

        alert("Course Deleted Successfully");
        getAllCourses();

    } catch (error) {
        alert("Error: " + error.message);
    }
}

function clearForm() {
    document.getElementById("courseForm").reset();
    document.getElementById("courseId").value = "";

    document.getElementById("formTitle").textContent = "Add Course";
    document.getElementById("submitBtn").textContent = "Add Course";
}
