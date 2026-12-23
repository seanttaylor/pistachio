import { IAggregateRoot } from "../../interfaces/root.interface.js";
import { BookCollection } from "../domain/book-collection.js";

export class Publisher extends IAggregateRoot {
  #created_at;
  #last_modified;
  #id;
  #name;
  #books;

  constructor({
    created_at = new Date().toISOString(),
    last_modified = null,
    id = crypto.randomUUID(),
    name,
    books = [],
  }) {
    super();

    this.#created_at = created_at;
    this.#last_modified = last_modified;
    this.#id = id;
    this.#name = name;
    this.#books = new BookCollection({
      owner: this,
      items: books,
    });
  }

  static HTTP = {
    allowedMethods: ['GET', 'POST', 'PUT', 'DELETE'],

    rel: {
      books: {
        accessor: 'books',
        hasInstances: true,
        id: 'bookId',

        resolve(books, id) {
          return books.find((book) => book.id === id);
        },

        proc: {
          add: { method: 'PUT' },
          remove: { method: 'DELETE' },
        },
      },
    },
  };

  get id() {
    return this.#id;
  }

  get name() {
    return this.#name;
  }

  get books() {
    return this.#books;
  }

  toJSON() {
    return {
      id: this.#id,
      created_at: this.#created_at,
      last_modified: this.#last_modified,
      name: this.#name,
      books: this.#books.toJSON(),
    };
  }

  async archive() {
    // Deliberately simple test operation.
    return { archived: true };
  }

  static backend(storageProvider) {
    if (!Publisher.storageProvider) {
      Publisher.storageProvider = storageProvider;
    }
  }

  /**
   * 
   * @param {*} options 
   * @returns {Publisher}
   */
  static async of(options) {
    const publisher = new Publisher(options);
    await Publisher.storageProvider.create(publisher.toJSON());
    return publisher;
  }

  /**
   * 
   * @param {*} record 
   * @returns {Publisher}
   */
  static from(record) {
    return new Publisher(record);
  }

  /**
   * 
   * @param {string} id 
   * @returns {Publisher}
   */
  static async findOne({ id }) {
    const [record] = await Publisher.storageProvider.read({ id });
    return record ? Publisher.from(record) : undefined;
  }

  static async findAll(options) {
    return Publisher.storageProvider.read(options);
  }

  static async updateOne({ id, instance }) {
    return Publisher.storageProvider.update(id, instance.toJSON());
  }

  static async deleteOne({ id }) {
    return Publisher.storageProvider.delete({ id });
  }
}