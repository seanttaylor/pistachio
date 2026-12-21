export class Book {
  #id;
  #title;
  #author;

  constructor({
    id = crypto.randomUUID(),
    title,
    author,
  }) {
    this.#id = id;
    this.#title = title;
    this.#author = author;
  }

  get id() {
    return this.#id;
  }

  get title() {
    return this.#title;
  }

  get author() {
    return this.#author;
  }

  update({ title, author }) {
    if (title !== undefined) this.#title = title;
    if (author !== undefined) this.#author = author;
  }

  toJSON() {
    return {
      id: this.#id,
      title: this.#title,
      author: this.#author,
    };
  }
}