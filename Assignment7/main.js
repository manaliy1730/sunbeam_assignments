const mysql = require('mysql2/promise')
const dotenv = require('dotenv')
dotenv.config()

const db = mysql.createPool({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT || 3306,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    connectionLimit: 21,
    waitForConnections: true
})

// 1. USERS TABLE 

async function getAllUsers() {
    try {
        const [rows] = await db.execute("SELECT * FROM users");
        return rows;
    } catch (err) {
        console.log('ERROR !!!', err.message);
        return [];
    }
}

async function getUserById(user_id) {
    try {
        const sql = "SELECT * FROM users WHERE user_id = ?";
        const [rows] = await db.execute(sql, [user_id]);
        return rows[0] || null;
    } catch (err) {
        console.log('ERROR !!!', err.message);
        return null;
    }
}

async function getUserByEmail(email) {
    try {
        const sql = "SELECT * FROM users WHERE email = ?";
        const [rows] = await db.execute(sql, [email]);
        return rows[0] || null;
    } catch (err) {
        console.log('ERROR !!!', err.message);
        return null;
    }
}

async function createUser(name, email, password, phone, designation, role) {
    try {
        const sql = "INSERT INTO users (name, email, password, phone, designation, role) VALUES (?, ?, ?, ?, ?, ?)";
        const [result] = await db.execute(sql, [name, email, password, phone, designation, role]);
        return result.insertId;
    } catch (err) {
        console.log('ERROR !!!', err.message);
        return null;
    }
}

async function updateUser(user_id, NEWname, NEWphone, NEWdesignation) {
    try {
        const sql = "UPDATE users SET name = ?, phone = ?, designation = ? WHERE user_id = ?";
        const [result] = await db.execute(sql, [NEWname, NEWphone, NEWdesignation, user_id]);
        return result.affectedRows;
    } catch (err) {
        console.log("ERROR:", err.message);
        return 0;
    }
}

async function updateUserStatus(user_id, status) {
    try {
        const sql = "UPDATE users SET status = ? WHERE user_id = ?";
        const [result] = await db.execute(sql, [status, user_id]);
        return result.affectedRows;
    } catch (err) {
        console.log("ERROR:", err.message);
        return 0;
    }
}

async function deleteUser(user_id) {
    try {
        const sql = "DELETE FROM users WHERE user_id = ?";
        const [result] = await db.execute(sql, [user_id]);
        return result.affectedRows;
    } catch (err) {
        console.log("ERROR!!", err.message);
        return 0;
    }
}

//2.COURSES TABLE

async function getAllCourses() {
    try {
        const [rows] = await db.execute("SELECT * FROM courses");
        return rows;
    } catch (err) {
        console.log("ERROR (getAllCourses):", err.message);
        return [];
    }
}

async function getCourseById(courseId) {
    try {
        const sql = "SELECT * FROM courses WHERE course_id = ?";
        const [rows] = await db.execute(sql, [courseId]);
        return rows[0] || null;
    } catch (err) {
        console.log("ERROR (getCourseById):", err.message);
        return null;
    }
}

async function createCourse(courseName, description, startDate, endDate, totalPlannedHours) {
    try {
        const sql = "INSERT INTO courses (course_name, description, start_date, end_date, total_planned_hours) VALUES (?, ?, ?, ?, ?)";
        const [result] = await db.execute(sql, [courseName, description, startDate, endDate, totalPlannedHours]);
        return result.insertId;
    } catch (err) {
        console.log("ERROR (createCourse):", err.message);
        return null;
    }
}

async function updateCourse(courseId, courseName, description, startDate, endDate, totalPlannedHours) {
    try {
        const sql = "UPDATE courses SET course_name = ?, description = ?, start_date = ?, end_date = ?, total_planned_hours = ? WHERE course_id = ?";
        const [result] = await db.execute(sql, [courseName, description, startDate, endDate, totalPlannedHours, courseId]);
        return result.affectedRows;
    } catch (err) {
        console.log("ERROR (updateCourse):", err.message);
        return 0;
    }
}

async function updateCourseStatus(courseId, status) {
    try {
        const sql = "UPDATE courses SET status = ? WHERE course_id = ?";
        const [result] = await db.execute(sql, [status, courseId]);
        return result.affectedRows;
    } catch (err) {
        console.log("ERROR (updateCourseStatus):", err.message);
        return 0;
    }
}

async function deleteCourse(courseId) {
    try {
        const sql = "DELETE FROM courses WHERE course_id = ?";
        const [result] = await db.execute(sql, [courseId]);
        return result.affectedRows;
    } catch (err) {
        console.log("ERROR (deleteCourse):", err.message);
        return 0;
    }
}

async function getCoursesByStatus(status) {
    try {
        const sql = "SELECT * FROM courses WHERE status = ?";
        const [rows] = await db.execute(sql, [status]);
        return rows;
    } catch (err) {
        console.log("ERROR (getCoursesByStatus):", err.message);
        return [];
    }
}


//3.MODULES
async function getAllModules() {
    try {
        const [rows] = await db.execute("SELECT * FROM modules");
        return rows;
    } catch (err) {
        console.log("ERROR (getAllModules):", err.message);
        return [];
    }
}

async function getModuleById(moduleId) {
    try {
        const sql = "SELECT * FROM modules WHERE module_id = ?";
        const [rows] = await db.execute(sql, [moduleId]);
        return rows[0] || null;
    } catch (err) {
        console.log("ERROR (getModuleById):", err.message);
        return null;
    }
}

async function getModulesByCourse(courseId) {
    try {
        const sql = "SELECT * FROM modules WHERE course_id = ?";
        const [rows] = await db.execute(sql, [courseId]);
        return rows;
    } catch (err) {
        console.log("ERROR (getModulesByCourse):", err.message);
        return [];
    }
}

async function createModule(courseId, moduleName, description, plannedHours) {
    try {
        const sql = "INSERT INTO modules (course_id, module_name, description, planned_hours) VALUES (?, ?, ?, ?)";
        const [result] = await db.execute(sql, [courseId, moduleName, description, plannedHours]);
        return result.insertId;
    } catch (err) {
        console.log("ERROR (createModule):", err.message);
        return null;
    }
}

async function updateModule(moduleId, moduleName, description, plannedHours) {
    try {
        const sql = "UPDATE modules SET module_name = ?, description = ?, planned_hours = ? WHERE module_id = ?";
        const [result] = await db.execute(sql, [moduleName, description, plannedHours, moduleId]);
        return result.affectedRows;
    } catch (err) {
        console.log("ERROR (updateModule):", err.message);
        return 0;
    }
}

async function updateModuleStatus(moduleId, status) {
    try {
        const sql = "UPDATE modules SET status = ? WHERE module_id = ?";
        const [result] = await db.execute(sql, [status, moduleId]);
        return result.affectedRows;
    } catch (err) {
        console.log("ERROR (updateModuleStatus):", err.message);
        return 0;
    }
}

async function deleteModule(moduleId) {
    try {
        const sql = "DELETE FROM modules WHERE module_id = ?";
        const [result] = await db.execute(sql, [moduleId]);
        return result.affectedRows;
    } catch (err) {
        console.log("ERROR (deleteModule):", err.message);
        return 0;
    }
}
// MAIN TEST RUNNER

async function main() {
    try {
        //  Test Users 
        const user1 = await getAllUsers();
        console.log("All Users Count:", user1.length);

        const user2 = await getUserById(1);
        console.log("Found by ID:", user2 ? user2.name : "User Not Found");

        const user3 = await getUserByEmail("priya@gmail.com");
        console.log("Found by Email:", user3 ? user3.name : "User Not Found");

        const newUserId = await createUser("onkar", "onkar@gmail.com", "onkar123", "9023415698", "HRO", "staff");
        console.log("Created User ID:", newUserId);

        if (newUserId) {
            const updatedRows = await updateUser(newUserId, "arth", "8912345670", "CFO");
            console.log("User updated rows:", updatedRows);

            const statusRows = await updateUserStatus(newUserId, "active");
            console.log("User status updated rows:", statusRows);

            const deletedRows = await deleteUser(newUserId);
            console.log("User deleted rows:", deletedRows);
        }

        // --- Test Courses ---
        const allCourses = await getAllCourses();
        console.log("All Courses Count:", allCourses.length);

        const course = await getCourseById(1);
        console.log("Course 1:", course ? course.course_name : "Not Found");

        const activeCourses = await getCoursesByStatus("active");
        console.log("Active Courses:", activeCourses.length);

        const newCourseId = await createCourse("DevOps Bootcamp", "Docker, Kubernetes & CI/CD", "2027-03-01", "2027-05-31", 150.00);
        console.log("Created Course ID:", newCourseId);

        if (newCourseId) {
            const updatedCourseRows = await updateCourse(newCourseId, "Cloud & DevOps", "AWS, Docker, K8s", "2027-03-05", "2027-06-05", 160.00);
            console.log("Updated Course Rows:", updatedCourseRows);

            const statusRows = await updateCourseStatus(newCourseId, "active");
            console.log("Updated Course Status Rows:", statusRows);

            const deletedCourseRows = await deleteCourse(newCourseId);
            console.log("Deleted Course Rows:", deletedCourseRows);
        }

        // --- Test Modules ---
        const allModules = await getAllModules();
        console.log("All Modules Count:", allModules.length);

        const module1 = await getModuleById(1);
        console.log("Module 1:", module1 ? module1.module_name : "Not Found");

        const course1Modules = await getModulesByCourse(1);
        console.log("Modules in Course 1:", course1Modules.length);

        const newModuleId = await createModule(1, "React.js", "Components, Hooks, State Management", 40.00);
        console.log("Created Module ID:", newModuleId);

        if (newModuleId) {
            const updatedModRows = await updateModule(newModuleId, "React & Redux", "Advanced React with Redux Toolkit", 45.00);
            console.log("Updated Module Rows:", updatedModRows);

            const modStatusRows = await updateModuleStatus(newModuleId, "in_progress");
            console.log("Updated Module Status Rows:", modStatusRows);

            const deletedModRows = await deleteModule(newModuleId);
            console.log("Deleted Module Rows:", deletedModRows);
        }

    } catch (err) {
        console.log("ERROR:", err.message);
    } finally {
        await db.end();
    }
}

main();
