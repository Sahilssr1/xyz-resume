
export const base44 = {
  entities: {
    Resume: {
      list: async () => {
        // Mock data for development
        return [
          {
            id: '1',
            basics: {
              full_name: 'John Doe',
              headline: 'Software Developer',
              email: 'john.doe@example.com',
              phone: '+1 (555) 123-4567',
              location: 'San Francisco, CA'
            },
            summary: 'Experienced software developer with a passion for creating innovative solutions.',
            experience: [
              {
                company: 'Tech Corp',
                position: 'Senior Developer',
                start_date: '2020-01-01',
                end_date: '2023-12-31',
                description: 'Led development of web applications using React and Node.js.'
              }
            ],
            education: [
              {
                institution: 'University of Technology',
                degree: 'Bachelor of Science',
                field: 'Computer Science',
                start_date: '2016-09-01',
                end_date: '2020-05-31'
              }
            ],
            skills: [
              { name: 'JavaScript', level: 'Expert' },
              { name: 'React', level: 'Expert' },
              { name: 'Node.js', level: 'Advanced' }
            ],
            languages: [
              { name: 'English', proficiency: 'Native' },
              { name: 'Spanish', proficiency: 'Intermediate' }
            ],
            awards: [],
            references: [],
            volunteering: [],
            template: 'modern',
            theme: { primary_color: '#4f46e5', accent_color: '#0ea5e9' }
          }
        ];
      },
      create: async (data) => {
        console.log('Creating resume:', data);
        return { id: Date.now().toString(), ...data };
      },
      update: async (id, data) => {
        console.log('Updating resume:', id, data);
        return { id, ...data };
      }
    }
  },
  integrations: {
    Core: {
      InvokeLLM: async ({ prompt }) => {
        console.log('Invoking LLM with prompt:', prompt);
        // Mock response for export functionality
        return 'Mock PDF content or DOCX content';
      }
    }
  }
};
