import { base44 } from '@/api/base44Client';
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Sparkles } from 'lucide-react';
import React from 'react';
import RichTextEditor from '../../common/RichTextEditor';

export default function SummarySection({ data, updateData }) {
  const [generating, setGenerating] = React.useState(false);

  const handleSummaryChange = (value) => {
    updateData({ ...data, summary: value });
  };

  const generateAISummary = async () => {
    setGenerating(true);
    try {
      const prompt = `Generate a professional resume summary based on this information:
Name: ${data.basics?.full_name || 'Professional'}
Headline: ${data.basics?.headline || 'Experienced professional'}
Experience: ${(data.experience || []).map(exp => `${exp.position} at ${exp.company}`).join(', ')}
Education: ${(data.education || []).map(edu => `${edu.degree} in ${edu.field} from ${edu.institution}`).join(', ')}
Skills: ${(data.skills || []).map(skill => skill.name).join(', ')}

Create a compelling 3-4 sentence professional summary that highlights key achievements and expertise.`;

      const response = await base44.integrations.Core.InvokeLLM({ prompt });
      handleSummaryChange(response);
    } catch (error) {
      console.error('Failed to generate summary:', error);
    }
    setGenerating(false);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <Label className="text-lg font-semibold">Professional Summary</Label>
        <Button
          variant="outline"
          size="sm"
          onClick={generateAISummary}
          disabled={generating}
          className="flex items-center gap-2"
        >
          <Sparkles className="w-4 h-4" />
          {generating ? 'Generating...' : 'AI Generate'}
        </Button>
      </div>
      <RichTextEditor
        value={data.summary || ''}
        onChange={handleSummaryChange}
        placeholder="Write a compelling summary about yourself..."
      />
    </div>
  );
}