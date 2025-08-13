// Existing users array
const users = [
    { username: "student1", password: "1234", name: "John Doe", role: "student" },
    { username: "student2", password: "abcd", name: "Jane Smith", role: "student" },
    { username: "teacher1", password: "teach", name: "Mr. Adams", role: "teacher" }
];

// Show the correct form (Login/Signup)
function showForm(form) {
    document.getElementById('login-form').style.display = (form === 'login') ? 'block' : 'none';
    document.getElementById('signup-form').style.display = (form === 'signup') ? 'block' : 'none';

    document.getElementById('login-tab').classList.toggle('active', form === 'login');
    document.getElementById('signup-tab').classList.toggle('active', form === 'signup');
}

// LOGIN FUNCTION
function login() {
    let username = document.getElementById("login-username").value.trim();
    let password = document.getElementById("login-password").value.trim();
    let role = document.getElementById("login-role").value;
    let message = document.getElementById("login-message");

    let user = users.find(u => u.username === username && u.password === password && u.role === role);

    if (user) {
        localStorage.setItem("loggedInUser", JSON.stringify(user));
        window.location.href = "dashboard.html";
    } else {
        message.innerText = "Invalid credentials!";
        message.style.color = "red";
    }
}

// SIGNUP FUNCTION
function signup() {
    let username = document.getElementById("signup-username").value.trim();
    let password = document.getElementById("signup-password").value.trim();
    let confirmPassword = document.getElementById("signup-confirm-password").value.trim();
    let role = document.getElementById("signup-role").value;
    let message = document.getElementById("signup-message");

    // Check for empty fields
    if (!username || !password || !confirmPassword) {
        message.innerText = "Please fill all fields!";
        return;
    }

    // Check if passwords match
    if (password !== confirmPassword) {
        message.innerText = "Passwords do not match!";
        return;
    }

    // Check if username already exists
    let exists = users.find(u => u.username === username);
    if (exists) {
        message.innerText = "Username already taken!";
        return;
    }

    // Add new user
    let name = username; // You can ask for full name later if needed
    let newUser = { username, password, name, role };
    users.push(newUser);
    localStorage.setItem("loggedInUser", JSON.stringify(newUser));

    message.style.color = "green";
    message.innerText = "Sign Up successful! Redirecting...";

    // Redirect to dashboard
    setTimeout(() => {
        window.location.href = "dashboard.html";
    }, 1000);
}

// DASHBOARD LOGIC
if (window.location.pathname.includes("dashboard.html")) {
    let loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));
    if (!loggedInUser) {
        window.location.href = "index.html";
    } else {
        document.getElementById("studentName").innerText = loggedInUser.name;

        let announcements = [];
        let assignments = [];

        fetch("data.json")
            .then(res => res.json())
            .then(data => {
                announcements = data.announcements;
                assignments = data.assignments;
                displayData(announcements, assignments);
            });

        document.getElementById("searchBar").addEventListener("input", (e) => {
            let query = e.target.value.toLowerCase();
            let filteredAnnouncements = announcements.filter(a => a.toLowerCase().includes(query));
            let filteredAssignments = assignments.filter(a => a.toLowerCase().includes(query));
            displayData(filteredAnnouncements, filteredAssignments);
        });

        if (loggedInUser.role === "teacher") {
            document.getElementById("addAnnouncementSection").style.display = "block";
        }

        document.getElementById("darkModeToggle").addEventListener("click", () => {
            document.body.classList.toggle("dark");
            localStorage.setItem("darkMode", document.body.classList.contains("dark"));
        });

        if (localStorage.getItem("darkMode") === "true") {
            document.body.classList.add("dark");
        }

        new Chart(document.getElementById("performanceChart"), {
            type: 'bar',
            data: {
                labels: ["Math", "Science", "English", "History"],
                datasets: [{
                    label: "Grades (%)",
                    data: [85, 90, 78, 88],
                    backgroundColor: "#4CAF50"
                }]
            }
        });
    }
}

function displayData(announcements, assignments) {
    let annList = document.getElementById("announcementsList");
    annList.innerHTML = "";
    announcements.forEach(a => {
        let li = document.createElement("li");
        li.innerText = a;
        annList.appendChild(li);
    });

    let assignList = document.getElementById("assignmentsList");
    assignList.innerHTML = "";
    assignments.forEach(a => {
        let li = document.createElement("li");
        li.innerText = a;
        assignList.appendChild(li);
    });
}

function addAnnouncement() {
    let newAnn = document.getElementById("newAnnouncement").value.trim();
    if (newAnn) {
        let annList = document.getElementById("announcementsList");
        let li = document.createElement("li");
        li.innerText = newAnn;
        annList.appendChild(li);
        document.getElementById("newAnnouncement").value = "";
    }
}

function logout() {
    localStorage.removeItem("loggedInUser");
    window.location.href = "index.html";
}
const toggleBtn = document.getElementById('darkToggle');

toggleBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
});
