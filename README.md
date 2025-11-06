# AI for Developers

This repository contains code examples, projects, and exercises from the book **AI for Developers**. It demonstrates practical implementations of AI concepts using modern tools and frameworks.

## Prerequisites

Before running this project, ensure you have the following installed:

- [Node.js](https://nodejs.org/) (version 16 or higher)
- [Ollama](https://ollama.ai/) installed and running
- The `llama3.2` model pulled in Ollama: `ollama pull llama3.2`

## Installation

1. Clone this repository:

   ```bash
   git clone <repository-url>
   cd ai-for-devs
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

## Running the Server

Start the Express server:

```bash
node server.mjs
```

The server will run on `http://localhost:8000`.

## Usage

- Open your browser and navigate to `http://localhost:8000`
- The endpoint responds with an AI-generated greeting

## Project Structure

- `server.mjs` - Main Express server with AI integration using LangChain and Ollama
- `package.json` - Project dependencies and scripts

## Technologies Used

- **Express.js** - Web framework for Node.js
- **LangChain** - Framework for building AI applications
- **Ollama** - Local AI model server
- **Llama 3.2** - AI model for text generation

## Contributing

Feel free to contribute by adding more examples from the book or improving existing code.

## License

This project is licensed under the ISC License.
