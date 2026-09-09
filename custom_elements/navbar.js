// from https://www.reddit.com/r/Frontend/comments/v2lqvv/begginer_question_how_to_write_reusable_part_of_a/

const navbar = document.createElement("nav-bar");
navbar.innerHTML = `
    <nav>

    <a href="./index.html">home</a> |
    <a href="./projects.html">projects</a> |
    <a href="./philosophy.html">philosophy</a>

    </nav>
`;

class NavBar extends HTMLElement {
    constructor() {
        super();

        const clone = navbar.content.cloneNode(true);
        this.appendChild(clone);
    }

}

window.customElements.define("nav-bar", NavBar);