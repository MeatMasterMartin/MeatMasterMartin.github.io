// from https://www.reddit.com/r/Frontend/comments/v2lqvv/begginer_question_how_to_write_reusable_part_of_a/

const template = document.createElement("template");
template.innerHTML = `
    <nav>

    <a href="./index.html">home</a> |
    <a href="./projects.html">projects</a> |
    <a href="./philosophy.html">philosophy</a>

    </nav>
`;

class CustomFooter extends HTMLElement {
  constructor() {
    super();

    const clone = template.content.cloneNode(true);
    this.appendChild(clone);
  }
}

customElements.define("custom-footer", CustomFooter);
