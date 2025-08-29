function showPage(pageId){
    let pages = document.querySelectorAll("section");
    pages.forEach(page => page.style.display = "none")

    document.getElementById(pageId).style.display = "block";
    
}

    
   // Function to switch pages
function showPage(pageId) {
    const pages = document.querySelectorAll(".hero-section > section");
    pages.forEach(page => {
        page.style.display = "none";
    });

    const page = document.getElementById(pageId);
    if (page) {
        page.style.display = "block";
    }
}


// Default load home page
document.addEventListener("DOMContentLoaded", () => {
    showPage("homePage");

    // Signup form
    const signupForm = document.getElementById("signupForm");
    if (signupForm) {
        signupForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const name = document.getElementById("signupName").value;
            const email = document.getElementById("signupEmail").value;
            const password = document.getElementById("signupPassword").value;
            const confirmPassword = document.getElementById("signupConfirmPassword").value;

            if (password !== confirmPassword) {
                alert("Passwords do not match!");
                return;
            }

            localStorage.setItem("user", JSON.stringify({ name, email, password }));
            alert("Account created successfully!");
            showPage("loginPage");
        });
    }

    // Login form
    const loginForm = document.getElementById("loginForm");
    if (loginForm) {
        loginForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const email = document.getElementById("loginEmail").value;
            const password = document.getElementById("loginPassword").value;

            const user = JSON.parse(localStorage.getItem("user"));

            if (user && user.email === email && user.password === password) {
                alert("Login successful!");
                showPage("resumePage");
            } else {
                alert("Invalid email or password.");
            }
        });
    }

    // Resume form
    const resumeForm = document.querySelector("#resumePage form");
    if (resumeForm) {
        resumeForm.addEventListener("submit", (e) => {
            e.preventDefault();

            const resumeData = {
                fullName: document.getElementById("fullName").value,
                email: document.getElementById("email").value,
                phone: document.getElementById("phone").value,
                education: document.getElementById("education").value,
                experience: document.getElementById("experience").value,
                skills: document.getElementById("skills").value
            };

            localStorage.setItem("resume", JSON.stringify(resumeData));
            alert("Resume saved!");
            showPage("savedPage");
            displayResume();
        });
    }

    // Contact form
    const contactForm = document.getElementById("contactForm");
    if (contactForm) {
        contactForm.addEventListener("submit", (e) => {
            e.preventDefault();
            alert("Thank you for contacting us. We'll reply soon!");
            contactForm.reset();
        });
    }

    // Display resume if saved
    displayResume();
});

// Function to display saved resume
function displayResume() {
    const resumeOutput = document.querySelector(".resumeOutput");
    if (!resumeOutput) return;

    const resume = JSON.parse(localStorage.getItem("resume"));
    if (resume) {
        resumeOutput.innerHTML = `
            <h3>${resume.fullName}</h3>
            <p><strong>Email:</strong> ${resume.email}</p>
            <p><strong>Phone:</strong> ${resume.phone}</p>
            <p><strong>Education:</strong> ${resume.education}</p>
            <p><strong>Experience:</strong> ${resume.experience}</p>
            <p><strong>Skills:</strong> ${resume.skills}</p>
        `;
    } else {
        resumeOutput.innerHTML = "<p>No resume saved yet.</p>";
    }
}

