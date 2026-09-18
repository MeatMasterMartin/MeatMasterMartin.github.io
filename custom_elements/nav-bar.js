// from https://www.reddit.com/r/Frontend/comments/v2lqvv/begginer_question_how_to_write_reusable_part_of_a/

const template = document.createElement("template");
template.innerHTML = `
    <style>

      nav {
        display: flex-grow;
        background-color: rgb(126, 167, 255);
        color: white;
        padding: 10px;
      }
        
      a:link {
        color: white;
        background-color: transparent;
        text-decoration: none;
      }

      a:visited {
        color: white;
        background-color: transparent;
        text-decoration: none;
      }

      a:hover {
        color: white;
        background-color: transparent;
        text-decoration: underline;
      }

      a:active {
        color: white;
        background-color: transparent;
        text-decoration: underline;
      }
    </style>

    <nav>

    <a href="./index.html">home</a> |
    <a href="./projects.html">projects</a> |
    <a href="./philosophy.html">philosophy</a>

    </nav>
`;

class NavBar extends HTMLElement {
  constructor() {
    super();

    const shadow = this.attachShadow({ mode: "open" });
    shadow.append(template.content.cloneNode(true));
  }
}

customElements.define("nav-bar", NavBar);
