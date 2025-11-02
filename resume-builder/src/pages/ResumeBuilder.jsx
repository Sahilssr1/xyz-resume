import { base44 } from '@/api/base44Client';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Loader2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import RightPanel from '../components/customization/RightPanel';
import LeftPanel from '../components/editor/sections/LeftPanel';
import PreviewPanel from '../components/preview/PreviewPanel';

export default function ResumeBuilder() {
  const queryClient = useQueryClient();
  const [darkMode, setDarkMode] = useState(false);
  const [resumeData, setResumeData] = useState({
    basics: {},
    summary: '',
    experience: [],
    education: [],
    skills: [],
    languages: [],
    awards: [],
    references: [],
    volunteering: [],
    template: 'modern',
    theme: { primary_color: '#4f46e5', accent_color: '#0ea5e9' }
  });

  const { data: resumes, isLoading } = useQuery({
    queryKey: ['resumes'],
    queryFn: () => base44.entities.Resume.list('-updated_date'),
    initialData: [],
  });

  useEffect(() => {
    if (resumes && resumes.length > 0) {
      setResumeData(resumes[0]);
    }
  }, [resumes]);

  const saveResumeMutation = useMutation({
    mutationFn: async (data) => {
      if (resumes && resumes.length > 0) {
        return base44.entities.Resume.update(resumes[0].id, data);
      } else {
        return base44.entities.Resume.create(data);
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['resumes'] });
    },
  });

  const handleSave = async () => {
    await saveResumeMutation.mutateAsync(resumeData);
  };

  const handleExport = async (format) => {
    const resumeElement = document.querySelector('.resume-preview');
    if (!resumeElement) return;

    const prompt = `Convert this resume data to ${format.toUpperCase()} format:
${JSON.stringify(resumeData, null, 2)}

Create a professional formatted document suitable for ${format} export.`;

    const response = await base44.integrations.Core.InvokeLLM({ prompt });
    
    const blob = new Blob([response], { type: format === 'pdf' ? 'application/pdf' : format === 'docx' ? 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' : 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `resume.${format}`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const toggleDarkMode = () => setDarkMode(!darkMode);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-50 to-blue-50">
        <Loader2 className="w-8 h-8 animate-spin text-indigo-600" />
      </div>
    );
  }

  return (
    <div className={`min-h-screen ${darkMode ? 'bg-gray-950' : 'bg-gradient-to-br from-indigo-50 via-blue-50 to-purple-50'}`}>
      <div className="h-screen flex gap-6 p-6">
        {/* Left Editor Panel - 25% */}
        <div className="w-1/4 min-w-[320px]">
          <LeftPanel data={resumeData} updateData={setResumeData} darkMode={darkMode} />
        </div>

        {/* Center Preview Panel - 50% */}
        <div className="flex-1">
          <div className="resume-preview">
            <PreviewPanel data={resumeData} darkMode={darkMode} />
          </div>
        </div>

        {/* Right Customization Panel - 25% */}
        <div className="w-1/4 min-w-[280px]">
          <RightPanel
            data={resumeData}
            updateData={setResumeData}
            darkMode={darkMode}
            toggleDarkMode={toggleDarkMode}
            onSave={handleSave}
            onExport={handleExport}
          />
        </div>
      </div>
    </div>
  );
}