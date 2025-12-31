function go(page){
    window.location.href = page;
}

const modal = document.getElementById("modal");
const grid = document.getElementById("projectGrid");

function openModal(){
    modal.style.display = "flex";
}

modal?.addEventListener("click", e=>{
    if(e.target === modal) modal.style.display = "none";
});

function saveProject(){
    const title = document.getElementById("title").value.trim();
    const desc = document.getElementById("desc").value.trim();
    if(!title || !desc) return;

    const projects = JSON.parse(localStorage.getItem("projects")) || [];
    projects.unshift({
        title,
        desc,
        time: new Date().toLocaleString()
    });

    localStorage.setItem("projects", JSON.stringify(projects));
    modal.style.display = "none";
    render();
}

function render(){
    if(!grid) return;
    const q = document.getElementById("search").value.toLowerCase();
    const projects = JSON.parse(localStorage.getItem("projects")) || [];

    grid.innerHTML = "";
    projects
        .filter(p => p.title.toLowerCase().includes(q))
        .forEach(p=>{
            grid.innerHTML += `
            <div class="card">
                <h3>${p.title}</h3>
                <p>${p.desc}</p>
                <small>Added: ${p.time}</small>
            </div>`;
        });
}

render();
