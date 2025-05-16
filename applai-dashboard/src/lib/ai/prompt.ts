import { PersonalInfo } from "@lib/store"
import { SampleResponse } from "@/app/(dashboard)/settings/samples/components/SamplesGrid"

export const getCoverLetterPrompt = (
  interests: string[],
  skills: string[],
  information: PersonalInfo,
  jobDescription: string,
  samples: SampleResponse[]
) => {
  const sampleSection =
    samples && samples.length
      ? `Below are previous cover letter samples written by the user. Each sample is provided in the "Sample" field. Analyze ONLY the writing style, tone, and structure from these samples:\n${samples
          .map((s, i) => `---\nSample ${i + 1} (Sample field):\n${s.sample}`)
          .join("\n")}\n---\n`
      : ""

  return `
${sampleSection}
Create a personalized cover letter based on the following information:

- **Interests**: ${interests.join(", ")}
- **Skills**: ${skills.join(", ")}
- **Personal Information**:
  -- Name: ${information.firstName} ${information.lastName}
  -- Email: ${information.email}
  -- Phone: ${information.phone}
  -- Address: ${information.street}, ${information.city}, ${information.zipCode}, ${information.country}
- **Job Description**: ${jobDescription}

1. **Introduction**: Start with a polite greeting and a brief introduction of the applicant, mentioning their interest in the job position.
2. **Body**: Highlight the applicant's relevant skills and experiences, aligning them with the job requirements. Emphasize how their interests and skills make them a suitable candidate for the position.
3. **Conclusion**: Conclude with a strong closing statement, expressing enthusiasm for the opportunity and a willingness to discuss further in an interview.
`
}
