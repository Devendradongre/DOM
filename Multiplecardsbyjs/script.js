let main = document.querySelector(".main");
let card = document.querySelector(".card");

let people = [
  {
    name: "Alex Rivera",
    age: 28,
    education: "B.S. Computer Science",
    role: "Frontend Developer",
    skills: ["React", "TypeScript", "Tailwind"],
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Alex"
  },
  {
    name: "Samantha Chen",
    age: 32,
    education: "M.A. Visual Design",
    role: "UI/UX Designer",
    skills: ["Figma", "Adobe XD", "Prototyping"],
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Samantha"
  },
  {
    name: "Jordan Smith",
    age: 24,
    education: "Self-Taught / Bootcamp",
    role: "Backend Engineer",
    skills: ["Node.js", "PostgreSQL", "Docker"],
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Jordan"
  },
  {
    name: "Elena Rodriguez",
    age: 29,
    education: "B.A. Marketing",
    role: "SEO Specialist",
    skills: ["Analytics", "Copywriting", "Trends"],
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Elena"
  },
  {
    name: "Marcus Thorne",
    age: 35,
    education: "M.S. Cybersecurity",
    role: "Security Analyst",
    skills: ["Pentesting", "Python", "Encryption"],
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Marcus"
  },
  {
    name: "Ivy Sterling",
    age: 27,
    education: "B.S. Software Engineering",
    role: "Mobile App Dev",
    skills: ["Flutter", "Dart", "Firebase"],
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Ivy"
  },
  {
    name: "Leo Hashimoto",
    age: 31,
    education: "Ph.D. Mathematics",
    role: "Data Scientist",
    skills: ["PyTorch", "R", "Machine Learning"],
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Leo"
  },
  {
    name: "Grace Miller",
    age: 26,
    education: "B.F.A. Digital Arts",
    role: "Motion Designer",
    skills: ["After Effects", "Cinema 4D", "Lottie"],
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Grace"
  },
  {
    name: "Oscar Vance",
    age: 40,
    education: "B.S. Information Systems",
    role: "Project Manager",
    skills: ["Agile", "Scrum", "Jira"],
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Oscar"
  },
  {
     name: "Zoe Kaufmann",
    age: 23,
    education: "A.S. Web Development",
    role: "Junior Developer",
    skills: ["HTML", "CSS", "JavaScript"],
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Zoe"
  },

  {
    name: "Alex Rivera",
    age: 28,
    education: "B.S. Computer Science",
    role: "Frontend Developer",
    skills: ["React", "TypeScript", "Tailwind"],
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Alex"
  },
  {
    name: "Samantha Chen",
    age: 32,
    education: "M.A. Visual Design",
    role: "UI/UX Designer",
    skills: ["Figma", "Adobe XD", "Prototyping"],
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Samantha"
  },
  {
    name: "Jordan Smith",
    age: 24,
    education: "Self-Taught / Bootcamp",
    role: "Backend Engineer",
    skills: ["Node.js", "PostgreSQL", "Docker"],
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Jordan"
  },
  {
    name: "Elena Rodriguez",
    age: 29,
    education: "B.A. Marketing",
    role: "SEO Specialist",
    skills: ["Analytics", "Copywriting", "Trends"],
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Elena"
  },
  {
    name: "Marcus Thorne",
    age: 35,
    education: "M.S. Cybersecurity",
    role: "Security Analyst",
    skills: ["Pentesting", "Python", "Encryption"],
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Marcus"
  }

];
    var sum = "";
people.forEach((person,idx) => {
           sum += `<div class="card">
            <img src="${person.image}" alt="Not found" class="avatar">
            <h1>${person.name} <h2>${person.age}</h2></h1>
            <h2>${person.role}</h2>
            <h4>${person.education}</h4>
            <h4>Skills: ${person.skills}</h4>
            <button class="btn">View Profile</button>

        </div>`
        main.innerHTML = sum;
});
console.log(sum);