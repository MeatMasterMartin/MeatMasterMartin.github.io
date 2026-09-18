// from https://www.reddit.com/r/Frontend/comments/v2lqvv/begginer_question_how_to_write_reusable_part_of_a/

const template = document.createElement("template");
template.innerHTML = `
<p>
    Male
    28 y.o.
    Göteborg
    VÄSTRA GÖTALAND
    Sverige
</p>
`;

class InfoCard extends HTMLElement {
  constructor() {
    super();

    const clone = template.content.cloneNode(true);
    this.appendChild(clone);
  }
}

customElements.define("info-card", InfoCard);
