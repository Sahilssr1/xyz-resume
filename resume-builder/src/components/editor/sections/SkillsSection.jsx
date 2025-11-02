import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus, X } from 'lucide-react';
import React from 'react';

export default function SkillsSection({ data, updateData, darkMode }) {
  const skills = data.skills || [];
  const [newSkill, setNewSkill] = React.useState('');
  const [newLevel, setNewLevel] = React.useState('intermediate');

  const addSkill = () => {
    if (!newSkill.trim()) return;
    updateData({
      ...data,
      skills: [...skills, { name: newSkill, level: newLevel }]
    });
    setNewSkill('');
  };

  const removeSkill = (index) => {
    updateData({ ...data, skills: skills.filter((_, i) => i !== index) });
  };

//   const updateSkillLevel = (index, level) => {
//     const updated = [...skills];
//     updated[index] = { ...updated[index], level };
//     updateData({ ...data, skills: updated });
//   };

  const levelColors = {
    beginner: 'bg-blue-100 text-blue-800 border-blue-200',
    intermediate: 'bg-green-100 text-green-800 border-green-200',
    advanced: 'bg-purple-100 text-purple-800 border-purple-200',
    expert: 'bg-orange-100 text-orange-800 border-orange-200'
  };

  return (
    <div className="space-y-4">
      <Label className="text-lg font-semibold">Skills</Label>

      <div className="flex gap-2">
        <Input
          value={newSkill}
          onChange={(e) => setNewSkill(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && addSkill()}
          placeholder="Add a skill..."
          className={`flex-1 ${darkMode ? 'bg-gray-800 border-gray-700' : ''}`}
        />
        <Select value={newLevel} onValueChange={setNewLevel}>
          <SelectTrigger className={`w-32 ${darkMode ? 'bg-gray-800 border-gray-700' : ''}`}>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="beginner">Beginner</SelectItem>
            <SelectItem value="intermediate">Intermediate</SelectItem>
            <SelectItem value="advanced">Advanced</SelectItem>
            <SelectItem value="expert">Expert</SelectItem>
          </SelectContent>
        </Select>
        <Button onClick={addSkill}>
          <Plus className="w-4 h-4" />
        </Button>
      </div>

      <div className="flex flex-wrap gap-2">
        {skills.map((skill, index) => (
          <Badge
            key={index}
            variant="outline"
            className={`${levelColors[skill.level]} pl-3 pr-1 py-1 text-sm font-medium`}
          >
            {skill.name}
            <Button
              variant="ghost"
              size="icon"
              className="h-4 w-4 ml-2 hover:bg-transparent"
              onClick={() => removeSkill(index)}
            >
              <X className="w-3 h-3" />
            </Button>
          </Badge>
        ))}
      </div>
    </div>
  );
}