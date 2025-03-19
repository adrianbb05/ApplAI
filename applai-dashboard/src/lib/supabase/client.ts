import { createBrowserClient } from "@supabase/ssr"

export function createClient() {
  return createBrowserClient(
    "https://wduxtwtsjnnlmdvkfbff.supabase.co",
    "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6IndkdXh0d3Rzam5ubG1kdmtmYmZmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3MzkzNTgwODEsImV4cCI6MjA1NDkzNDA4MX0.5AIg2wXgXf-rOBiVs4lvKRvu8QSSmPUQSektd27bVKg"
  )
}
