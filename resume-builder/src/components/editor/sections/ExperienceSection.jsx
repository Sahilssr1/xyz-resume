import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { GripVertical, Plus, Trash2 } from 'lucide-react';
import RichTextEditor from '../../common/RichTextEditor';

export default function ExperienceSection({ data, updateData, darkMode }) {
  const experience = data.experience || [];

  const addExperience = () => {
    updateData({
      ...data,
      experience: [...experience, { company: '', position: '', start_date: '', end_date: '', current: false, description: '' }]
    });
  };

  const updateExperience = (index, field, value) => {
    const updated = [...experience];
    updated[index] = { ...updated[index], [field]: value };
    updateData({ ...data, experience: updated });
  };

  const removeExperience = (index) => {
    updateData({ ...data, experience: experience.filter((_, i) => i !== index) });
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <Label className="text-lg font-semibold">Work Experience</Label>
        <Button variant="outline" size="sm" onClick={addExperience}>
          <Plus className="w-4 h-4 mr-1" /> Add Experience
        </Button>
      </div>

      <div className="space-y-4">
        {experience.map((exp, index) => (
          <Card key={index} className={`p-4 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-gray-50'}`}>
            <div className="flex items-start gap-2 mb-4">
              <GripVertical className={`w-5 h-5 mt-2 ${darkMode ? 'text-gray-600' : 'text-gray-400'}`} />
              <div className="flex-1 space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <Label>Position</Label>
                    <Input
                      value={exp.position}
                      onChange={(e) => updateExperience(index, 'position', e.target.value)}
                      placeholder="Senior Developer"
                      className={darkMode ? 'bg-gray-900 border-gray-700' : ''}
                    />
                  </div>
                  <div>
                    <Label>Company</Label>
                    <Input
                      value={exp.company}
                      onChange={(e) => updateExperience(index, 'company', e.target.value)}
                      placeholder="Tech Corp"
                      className={darkMode ? 'bg-gray-900 border-gray-700' : ''}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <Label>Start Date</Label>
                    <Input
                      type="month"
                      value={exp.start_date}
                      onChange={(e) => updateExperience(index, 'start_date', e.target.value)}
                      className={darkMode ? 'bg-gray-900 border-gray-700' : ''}
                    />
                  </div>
                  <div>
                    <Label>End Date</Label>
                    <Input
                      type="month"
                      value={exp.end_date}
                      onChange={(e) => updateExperience(index, 'end_date', e.target.value)}
                      disabled={exp.current}
                      className={darkMode ? 'bg-gray-900 border-gray-700' : ''}
                    />
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    checked={exp.current}
                    onCheckedChange={(checked) => updateExperience(index, 'current', checked)}
                  />
                  <Label className="text-sm">I currently work here</Label>
                </div>

                <div>
                  <Label>Description</Label>
                  <RichTextEditor
                    value={exp.description}
                    onChange={(value) => updateExperience(index, 'description', value)}
                    placeholder="Describe your responsibilities and achievements..."
                  />
                </div>
              </div>
              <Button variant="ghost" size="icon" onClick={() => removeExperience(index)}>
                <Trash2 className="w-4 h-4 text-red-500" />
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}