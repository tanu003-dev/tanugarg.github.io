

done
Great! Let's move to Step 2 – Build your actual professional portfolio website.

We'll create the first working version of your corporate portfolio using HTML, CSS and JavaScript directly on GitHub. No installation required.

Your website will include:

Professional introduction

MBA Finance and IT background

Technical skills

Existing AIOps GitHub project

AI/ML projects

Java business applications

Resume and contact sections

2.1 Create your homepage
Open your GitHub repository: Open your portfolio repository.

Click Add file → Create new file.

Name the file index.html.

Paste the following complete code.

2.2 Your first website code

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Tanu Garg | IT & AI Portfolio</title>

    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
            font-family: Arial, sans-serif;
            scroll-behavior: smooth;
        }

        body {
            background: #f5f7fb;
            color: #1e293b;
            line-height: 1.6;
        }

        header {
            background: #10243e;
            color: white;
            padding: 18px 8%;
            display: flex;
            justify-content: space-between;
            align-items: center;
            flex-wrap: wrap;
        }

        header h2 {
            color: #60a5fa;
        }

        nav a {
            color: white;
            text-decoration: none;
            margin: 0 10px;
            font-size: 14px;
        }

        nav a:hover {
            color: #60a5fa;
        }

        .hero {
            background: linear-gradient(120deg, #10243e, #174a75);
            color: white;
            padding: 100px 8%;
            text-align: center;
        }

        .hero h1 {
            font-size: 42px;
            margin-bottom: 15px;
        }

        .hero p {
            max-width: 700px;
            margin: auto;
            color: #dbeafe;
        }

        .btn {
            display: inline-block;
            background: #2563eb;
            color: white;
            padding: 12px 25px;
            margin-top: 25px;
            border-radius: 6px;
            text-decoration: none;
        }

        section {
            padding: 65px 8%;
        }

        section h2 {
            text-align: center;
            color: #10243e;
            margin-bottom: 30px;
            font-size: 30px;
        }

        .about {
            max-width: 850px;
            margin: auto;
            text-align: center;
        }

        .skills, .projects {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
            gap: 20px;
        }

        .card {
            background: white;
            padding: 25px;
            border-radius: 10px;
            box-shadow: 0 3px 15px rgba(0,0,0,0.07);
        }

        .card h3 {
            color: #174a75;
            margin-bottom: 12px;
        }

        .card a {
            color: #2563eb;
            text-decoration: none;
            font-weight: bold;
        }

        .tag {
            display: inline-block;
            background: #e0ecff;
            color: #174a75;
            padding: 5px 10px;
            margin: 4px;
            border-radius: 5px;
            font-size: 13px;
        }

        .contact {
            text-align: center;
            background: #eaf0f8;
        }

        footer {
            background: #10243e;
            color: white;
            text-align: center;
            padding: 20px;
        }

        @media(max-width: 650px) {
            header {
                flex-direction: column;
                gap: 12px;
            }

            nav {
                text-align: center;
            }

            nav a {
                display: inline-block;
                margin: 5px;
            }

            .hero h1 {
                font-size: 30px;
            }
        }
    </style>
</head>

<body>

<header>
    <h2>Tanu Garg</h2>

    <nav>
        <a href="#home">Home</a>
        <a href="#about">About</a>
        <a href="#skills">Skills</a>
        <a href="#projects">Projects</a>
        <a href="#resume">Resume</a>
        <a href="#contact">Contact</a>
    </nav>
</header>

<section class="hero" id="home">
    <h1>IT & AI/ML Developer</h1>

    <p>
        MBA Finance professional developing practical technology
        solutions using Python, Java, Artificial Intelligence,
        Machine Learning and IT Infrastructure Automation.
    </p>

    <a href="#projects" class="btn">Explore My Projects</a>
</section>

<section id="about">
    <h2>About Me</h2>

    <div class="about">
        <p>
            I have an MBA specialization in Finance and am developing
            technical expertise in software development, Artificial
            Intelligence, Machine Learning and IT infrastructure.

            My focus is on building practical applications that solve
            real-world business and technology problems.

            I enjoy combining business knowledge with technology
            to develop useful software solutions.
        </p>
    </div>
</section>

<section id="skills">
    <h2>Technical Skills</h2>

    <div class="skills">

        <div class="card">
            <h3>Programming</h3>
            <span class="tag">Python</span>
            <span class="tag">Java</span>
            <span class="tag">JavaScript</span>
        </div>

        <div class="card">
            <h3>AI & Machine Learning</h3>
            <span class="tag">Scikit-learn</span>
            <span class="tag">PyTorch</span>
            <span class="tag">NLP</span>
            <span class="tag">Deep Learning</span>
        </div>

        <div class="card">
            <h3>Web Development</h3>
            <span class="tag">HTML</span>
            <span class="tag">CSS</span>
            <span class="tag">Spring Boot</span>
            <span class="tag">Angular</span>
        </div>

        <div class="card">
            <h3>IT Infrastructure</h3>
            <span class="tag">Linux</span>
            <span class="tag">Prometheus</span>
            <span class="tag">Grafana</span>
            <span class="tag">Ansible</span>
        </div>

        <div class="card">
            <h3>Database & Tools</h3>
            <span class="tag">MySQL</span>
            <span class="tag">Git</span>
            <span class="tag">GitHub</span>
            <span class="tag">Jupyter</span>
        </div>

    </div>
</section>

<section id="projects">
    <h2>Featured Projects</h2>

    <div class="projects">

        <div class="card">
            <h3>AI-Powered Linux Infrastructure Monitoring</h3>

            <p>
                Linux server health monitoring, anomaly detection,
                incident classification and automated recovery
                verification using Python and monitoring tools.
            </p>

            <p>
                <span class="tag">Python</span>
                <span class="tag">Linux</span>
                <span class="tag">AI/ML</span>
            </p>

            <a href="https://github.com/tanu003-dev/linux-aiops-monitoring-automation"
               target="_blank">
                View GitHub Project →
            </a>
        </div>

        <div class="card">
            <h3>AI Product Recommendation System</h3>

            <p>
                A machine learning project that analyses product
                descriptions and recommends similar products using NLP.
            </p>

            <span class="tag">Python</span>
            <span class="tag">TF-IDF</span>
            <span class="tag">Machine Learning</span>

            <p>Project development in progress.</p>
        </div>

        <div class="card">
            <h3>Image Classification</h3>

            <p>
                An image classification application using deep
                learning to identify image categories.
            </p>

            <span class="tag">PyTorch</span>
            <span class="tag">CNN</span>
            <span class="tag">Deep Learning</span>

            <p>Project development in progress.</p>
        </div>

        <div class="card">
            <h3>Smart Inventory Management</h3>

            <p>
                A planned business application for inventory,
                product management, stock tracking and reporting.
            </p>

            <span class="tag">Java</span>
            <span class="tag">Spring Boot</span>
            <span class="tag">MySQL</span>

            <p>Project planned.</p>
        </div>

        <div class="card">
            <h3>AI Financial Fraud Detection</h3>

            <p>
                A planned machine learning solution to identify
                suspicious financial transactions.
            </p>

            <span class="tag">Python</span>
            <span class="tag">Machine Learning</span>

            <p>Project planned.</p>
        </div>

    </div>
</section>

<section id="resume">
    <h2>My Resume</h2>

    <div class="about">
        <p>
            View my professional education, technical skills,
            projects and career experience.
        </p>

        <p>
            My downloadable resume will be added here.
        </p>
    </div>
</section>

<section class="contact" id="contact">
    <h2>Connect With Me</h2>

    <p>GitHub: tanu003-dev</p>

    <p>
        <a href="https://github.com/tanu003-dev" target="_blank">
            Visit My GitHub Profile
        </a>
    </p>
</section>

<footer>
    <p>© 2026 Tanu Garg | IT & AI Portfolio</p>
</footer>

</body>
</html>

2.3 Save your website
After pasting the code:

Scroll to the bottom.

Click Commit changes.

Keep the commit message: Create professional portfolio homepage.

Confirm by clicking Commit changes.

2.4 Publish and view your website
Open:

GitHub Pages settings
Check that:

Source: Deploy from a branch

Branch: main

Folder: / (root)

Your expected website address:

Your portfolio website

https://tanu003-dev.github.io/

It will become available after GitHub Pages finishes deployment.
Step 2 completion checklist

Created index.html and committed the code.


Enabled GitHub Pages.

Opened and checked my website.
Your progress: 0/3

Next: We'll make the website look like a professional IT company portfolio, add individual project detail pages, screenshots, your GitHub repositories and your downloadable Word resume.

For hosting a portfolio website, a simple domain setup can help.



next
Great! Let's move to Step 3 – Upgrade your portfolio to a professional corporate website.

In this step, we'll separate HTML, CSS and JavaScript into individual files. This makes your website easier to maintain and looks more like a professionally developed software project.

Step 3. Create your website folders
Open your GitHub repository:

Open portfolio repository
Create these three files and folders:

css/

css/style.css

js/

js/script.js

index.html

3.1 Create CSS file
On GitHub:

Click Add file → Create new file.

Enter css/style.css.

Paste this code.


/* CORPORATE PORTFOLIO DESIGN */

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

html {
    scroll-behavior: smooth;
}

body {
    font-family: Arial, sans-serif;
    background: #f4f7fb;
    color: #263449;
    line-height: 1.7;
}

header {
    background: #10243e;
    padding: 18px 8%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
}

header h2 {
    color: #60a5fa;
}

nav a {
    color: white;
    text-decoration: none;
    margin-left: 18px;
    font-size: 14px;
}

nav a:hover {
    color: #60a5fa;
}

.hero {
    background: linear-gradient(120deg, #10243e, #1e5485);
    color: white;
    padding: 100px 8%;
    text-align: center;
}

.hero h1 {
    font-size: 44px;
    margin-bottom: 15px;
}

.hero p {
    max-width: 750px;
    margin: auto;
    color: #dbeafe;
}

.btn {
    display: inline-block;
    background: #2563eb;
    color: white;
    text-decoration: none;
    padding: 12px 25px;
    border-radius: 6px;
    margin-top: 25px;
}

.btn:hover {
    background: #1d4ed8;
}

section {
    padding: 70px 8%;
}

section h2 {
    text-align: center;
    font-size: 30px;
    color: #10243e;
    margin-bottom: 35px;
}

.about {
    max-width: 850px;
    margin: auto;
    text-align: center;
}

.skills,
.projects {
    display: grid;
    grid-template-columns:
        repeat(auto-fit, minmax(230px, 1fr));
    gap: 22px;
}

.card {
    background: white;
    padding: 25px;
    border-radius: 10px;
    box-shadow: 0 4px 15px rgba(0,0,0,0.06);
    transition: transform 0.3s;
}

.card:hover {
    transform: translateY(-5px);
}

.card h3 {
    color: #174a75;
    margin-bottom: 12px;
}

.card a {
    color: #2563eb;
    text-decoration: none;
    font-weight: bold;
}

.tag {
    display: inline-block;
    background: #e0ecff;
    color: #174a75;
    padding: 4px 10px;
    border-radius: 5px;
    margin: 4px;
    font-size: 13px;
}

.contact {
    background: #eaf0f8;
    text-align: center;
}

footer {
    background: #10243e;
    color: white;
    text-align: center;
    padding: 22px;
}

@media(max-width: 650px) {
    header {
        flex-direction: column;
        gap: 15px;
    }

    nav a {
        display: inline-block;
        margin: 5px;
    }

    .hero h1 {
        font-size: 30px;
    }
}

Click Commit changes.

3.2 Create JavaScript file
Create another file:

js/script.js

Paste:


// Portfolio website JavaScript

console.log("Tanu Garg Portfolio Loaded Successfully!");

// Current year in footer
const footer = document.querySelector("footer");

if (footer) {
    footer.innerHTML =
        `© ${new Date().getFullYear()} Tanu Garg | IT & AI Portfolio`;
}

// Navigation click message
const navigationLinks =
    document.querySelectorAll("nav a");

navigationLinks.forEach(link => {
    link.addEventListener("click", () => {
        console.log("Navigating to:", link.textContent);
    });
});

Click Commit changes.

3.3 Update your index.html
Now open index.html.

Inside the <head> section, add this line:

<link rel="stylesheet" href="css/style.css">

Remove the old <style> ... </style> section because its CSS is now in the separate file.

Before the closing </body> tag, add:

<script src="js/script.js"></script>

Save and commit your changes.

3.4 Expected folder structure
 tanu003-dev.github.io/

 index.html

 about.html Next

 projects.html Next

 resume.html Next

 css/

style.css

 js/

script.js

 assets/

 projects/

Step 3 completion

Created and committed css/style.css.


Created and committed js/script.js.


Connected both files to index.html.

Completed: 0/3

Our next milestone: Create a dedicated AIOps project page with architecture, technology stack, Grafana screenshots, implementation details, GitHub source code and project results. This will be one of the strongest sections of your portfolio.

For upgrading a portfolio site, here’s an AI app builder option.








  
