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

## Installing Ollama and an Ollama Model

If Docker does not work for you, follow these steps to install Ollama and an Ollama model directly on your PC:

### Step 1: Download and Install Ollama

1. Visit the [Ollama official website](https://ollama.com/download) to download the installer for your operating system.
2. Run the installer and follow the on-screen instructions to complete the installation.

### Step 2: Install an Ollama Model

1. Open a terminal or command prompt.
2. Use the following command to install the llama3.2 model:

    ```bash
    ollama install llama3.2:1b
    ```

### Step 3: Verify Installation

1. To verify that Ollama and the model are installed correctly, run:

    ```bash
    ollama list
    ```

    This command should display the list of installed models.

### Additional Resources

- [Ollama Documentation](https://ollama.com/docs)
- [Ollama GitHub Repository](https://github.com/ollama/ollama)