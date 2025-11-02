import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { GripVertical, Plus, Trash2 } from 'lucide-react';
import RichTextEditor from '../../common/RichTextEditor';

export default function EducationSection({ data, updateData, darkMode }) {
  const education = data.education || [];

  const addEducation = () => {
    updateData({
      ...data,
      education: [...education, { institution: '', degree: '', field: '', start_date: '', end_date: '', description: '' }]
    });
  };

  const updateEducation = (index, field, value) => {
    const updated = [...education];
    updated[index] = { ...updated[index], [field]: value };
    updateData({ ...data, education: updated });
  };

  const removeEducation = (index) => {
    updateData({ ...data, education: education.filter((_, i) => i !== index) });
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <Label className="text-lg font-semibold">Education</Label>
        <Button variant="outline" size="sm" onClick={addEducation}>
          <Plus className="w-4 h-4 mr-1" /> Add Education
        </Button>
      </div>

      <div className="space-y-4">
        {education.map((edu, index) => (
          <Card key={index} className={`p-4 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-gray-50'}`}>
            <div className="flex items-start gap-2">
              <GripVertical className={`w-5 h-5 mt-2 ${darkMode ? 'text-gray-600' : 'text-gray-400'}`} />
              <div className="flex-1 space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <Label>Institution</Label>
                    <Input
                      value={edu.institution}
                      onChange={(e) => updateEducation(index, 'institution', e.target.value)}
                      placeholder="University Name"
                      className={darkMode ? 'bg-gray-900 border-gray-700' : ''}
                    />
                  </div>
                  <div>
                    <Label>Degree</Label>
                    <Input
                      value={edu.degree}
                      onChange={(e) => updateEducation(index, 'degree', e.target.value)}
                      placeholder="Bachelor's"
                      className={darkMode ? 'bg-gray-900 border-gray-700' : ''}
                    />
                  </div>
                </div>

                <div>
                  <Label>Field of Study</Label>
                  <Input
                    value={edu.field}
                    onChange={(e) => updateEducation(index, 'field', e.target.value)}
                    placeholder="Computer Science"
                    className={darkMode ? 'bg-gray-900 border-gray-700' : ''}
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <Label>Start Date</Label>
                    <Input
                      type="month"
                      value={edu.start_date}
                      onChange={(e) => updateEducation(index, 'start_date', e.target.value)}
                      className={darkMode ? 'bg-gray-900 border-gray-700' : ''}
                    />
                  </div>
                  <div>
                    <Label>End Date</Label>
                    <Input
                      type="month"
                      value={edu.end_date}
                      onChange={(e) => updateEducation(index, 'end_date', e.target.value)}
                      className={darkMode ? 'bg-gray-900 border-gray-700' : ''}
                    />
                  </div>
                </div>

                <div>
                  <Label>Description (Optional)</Label>
                  <RichTextEditor
                    value={edu.description}
                    onChange={(value) => updateEducation(index, 'description', value)}
                    placeholder="Achievements, honors, relevant coursework..."
                  />
                </div>
              </div>
              <Button variant="ghost" size="icon" onClick={() => removeEducation(index)}>
                <Trash2 className="w-4 h-4 text-red-500" />
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}