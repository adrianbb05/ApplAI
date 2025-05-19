# ApplAI Dashboard Developer Guide

## Index

- [Running Ollama with Docker](#running-ollama-with-docker)
    - [Step 1: Start Ollama Container](#step-1-start-ollama-container)
- [Installing Ollama and an Ollama Model](#installing-ollama-and-an-ollama-model)
    - [Step 1: Download and Install Ollama](#step-1-download-and-install-ollama)
    - [Step 2: Install an Ollama Model](#step-2-install-an-ollama-model)
    - [Step 3: Verify Installation](#step-3-verify-installation)
- [Environment Variables](#environment-variables)
- [Running Project](#running-project)
- [Links](#links)
    - [Additional Resources](#additional-resources)
  
## Running Ollama with Docker

You can run Ollama easily using Docker. Make sure Docker is installed on your system.

### Step 1: Start Ollama Container

Run the following command to start the Ollama server:

```bash
  docker run -d --name ollama -p 11434:11434 ollama/ollama
```

## Installing Ollama and an Ollama Model

If Docker does not work for you, follow these steps to install Ollama and an Ollama model directly on your PC:

### Step 1: Download and Install Ollama

1. Visit the [Ollama official website](https://ollama.com/download) to download the installer for your operating system.
2. Run the installer and follow the on-screen instructions to complete the installation.

### Step 2: Install an Ollama Model

1. Open a terminal or command prompt.
2. Navigate to the Ollama installation directory.
3. Use the following command to install the llama3.2 model:

> **Tip:** If pulling the model from the code editor's terminal doesn't work, try restarting the code editor after installing Ollama. 
> <br/>
> This ensures that the updated environment variables are applied to the terminal.

```bash
  ollama pull llama3.2:1b
```

### Step 3: Verify Installation

1. To verify that Ollama and the model are installed correctly, run:

```bash
  ollama list
```

This command should display the list of installed models.

## Environment Variables

Before running the project, copy the example environment file into a .env.local file:

```bash
  cd applai-dashboard
```

```bash
  cp .env.example .env.local
```

## Running Project

In order to install all required dependencies run the following command:

```bash
  pnpm install
```

To run the development server:

```bash
  pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser.

## Links

- [GitHub](https://github.com/SZUT-ApplAI/ApplAI)
- [Jira](https://szut-applai.atlassian.net/jira/software/projects/AAI/boards/1)
- [Database](https://supabase.com/dashboard/project/wduxtwtsjnnlmdvkfbff)

### Additional Resources

- [Ollama Documentation](https://ollama.com/docs)
- [Ollama GitHub Repository](https://github.com/ollama/ollama)
