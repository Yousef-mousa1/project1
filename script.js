function toggleMode() {
    document.body.classList.toggle('dark-mode');
}

const style = document.createElement('style');
style.innerHTML = `
    .dark-mode {
        background-color: black ;
        color: white;
    }
    .dark-mode section {
        background-color: rgba(49, 63, 71, 0.33);
        color: white;
    }

    .dark-mode .skills,
    .dark-mode .contact {
        background-color:rgba(49, 63, 71, 0.33);
        color: white;
    }

    .dark-mode button {
        background-color: #3498db;
        color: white;
    }

    .dark-mode button:hover {
        background-color: #2980b9;
    }

    .dark-mode img {
        border-color:rgb(75, 99, 114);
    } 

`;
document.head.appendChild(style);