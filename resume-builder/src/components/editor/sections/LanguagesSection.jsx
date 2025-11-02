import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus, X } from 'lucide-react';
import React from 'react';

export default function LanguagesSection({ data, updateData, darkMode }) {
  const languages = data.languages || [];
  const [newLanguage, setNewLanguage] = React.useState('');
  const [newProficiency, setNewProficiency] = React.useState('intermediate');

  const addLanguage = () => {
    if (!newLanguage.trim()) return;
    updateData({
      ...data,
      languages: [...languages, { name: newLanguage, proficiency: newProficiency }]
    });
    setNewLanguage('');
  };

  const removeLanguage = (index) => {
    updateData({ ...data, languages: languages.filter((_, i) => i !== index) });
  };

  const proficiencyColors = {
    basic: 'bg-blue-100 text-blue-800 border-blue-200',
    intermediate: 'bg-green-100 text-green-800 border-green-200',
    fluent: 'bg-purple-100 text-purple-800 border-purple-200',
    native: 'bg-orange-100 text-orange-800 border-orange-200'
  };

  return (
    <div className="space-y-4">
      <Label className="text-lg font-semibold">Languages</Label>

      <div className="flex gap-2">
        <Input
          value={newLanguage}
          onChange={(e) => setNewLanguage(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && addLanguage()}
          placeholder="Add a language..."
          className={`flex-1 ${darkMode ? 'bg-gray-800 border-gray-700' : ''}`}
        />
        <Select value={newProficiency} onValueChange={setNewProficiency}>
          <SelectTrigger className={`w-32 ${darkMode ? 'bg-gray-800 border-gray-700' : ''}`}>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="basic">Basic</SelectItem>
            <SelectItem value="intermediate">Intermediate</SelectItem>
            <SelectItem value="fluent">Fluent</SelectItem>
            <SelectItem value="native">Native</SelectItem>
          </SelectContent>
        </Select>
        <Button onClick={addLanguage}>
          <Plus className="w-4 h-4" />
        </Button>
      </div>

      <div className="flex flex-wrap gap-2">
        {languages.map((lang, index) => (
          <Badge
            key={index}
            variant="outline"
            className={`${proficiencyColors[lang.proficiency]} pl-3 pr-1 py-1 text-sm font-medium`}
          >
            {lang.name}
            <Button
              variant="ghost"
              size="icon"
              className="h-4 w-4 ml-2 hover:bg-transparent"
              onClick={() => removeLanguage(index)}
            >
              <X className="w-3 h-3" />
            </Button>
          </Badge>
        ))}
      </div>
    </div>
  );
}