import { PersonalInfo } from "@lib/store"

export const getCoverLetterPrompt = (
  interests: string[],
  skills: string[],
  information: PersonalInfo,
  jobDescription: string
) => {
  return ` Create a personalized cover letter for the user based on the following information:
  
Here is the information provided by the user:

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
