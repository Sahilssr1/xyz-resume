import { Card } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import ClassicTemplate from './templates/ClassicTemplate';
import CreativeTemplate from './templates/CreativeTemplate';
import MinimalTemplate from './templates/MinimalTemplate';
import ModernTemplate from './templates/ModernTemplate';

export default function PreviewPanel({ data, darkMode }) {
  const templates = {
    modern: ModernTemplate,
    classic: ClassicTemplate,
    minimal: MinimalTemplate,
    creative: CreativeTemplate
  };

  const SelectedTemplate = templates[data.template || 'modern'];

  return (
    <Card className={`h-full border-0 shadow-2xl ${darkMode ? 'bg-gray-900' : 'bg-white'}`}>
      <div className={`border-b px-6 py-4 ${darkMode ? 'border-gray-800' : 'border-gray-100'}`}>
        <h2 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>Live Preview</h2>
        <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>See your resume in real-time</p>
      </div>
      <ScrollArea className="h-[calc(100%-80px)]">
        <div className="p-8 flex justify-center">
          <div className="w-full max-w-4xl bg-white shadow-2xl" style={{ aspectRatio: '8.5/11' }}>
            <SelectedTemplate data={data} />
          </div>
        </div>
      </ScrollArea>
    </Card>
  );
}