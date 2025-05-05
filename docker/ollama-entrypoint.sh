#!/bin/bash
set -e

# Start Ollama server in the background
ollama serve &

# Wait for Ollama to start
echo "Waiting for Ollama server to start..."
until curl -s -f http://localhost:11434/api/tags > /dev/null 2>&1; do
  echo "Waiting for Ollama API to become available..."
  sleep 2
done

# Use environment variable with default fallback if not set
MODEL=${OLLAMA_MODEL:-llama3.2:1b}
echo "Pulling model: $MODEL..."
curl -X POST http://localhost:11434/api/pull -d "{\"model\": \"$MODEL\"}"
echo "Model $MODEL pulled successfully!"

# Keep the container running by waiting for the ollama process
wait