import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Plus, Trash2 } from 'lucide-react';

export default function ReferencesSection({ data, updateData, darkMode }) {
  const references = data.references || [];

  const addReference = () => {
    updateData({
      ...data,
      references: [...references, { name: '', position: '', company: '', email: '', phone: '' }]
    });
  };

  const updateReference = (index, field, value) => {
    const updated = [...references];
    updated[index] = { ...updated[index], [field]: value };
    updateData({ ...data, references: updated });
  };

  const removeReference = (index) => {
    updateData({ ...data, references: references.filter((_, i) => i !== index) });
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <Label className="text-lg font-semibold">References</Label>
        <Button variant="outline" size="sm" onClick={addReference}>
          <Plus className="w-4 h-4 mr-1" /> Add Reference
        </Button>
      </div>

      <div className="space-y-4">
        {references.map((ref, index) => (
          <Card key={index} className={`p-4 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-gray-50'}`}>
            <div className="flex gap-2">
              <div className="flex-1 space-y-3">
                <div>
                  <Label>Name</Label>
                  <Input
                    value={ref.name}
                    onChange={(e) => updateReference(index, 'name', e.target.value)}
                    placeholder="Reference Name"
                    className={darkMode ? 'bg-gray-900 border-gray-700' : ''}
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <Label>Position</Label>
                    <Input
                      value={ref.position}
                      onChange={(e) => updateReference(index, 'position', e.target.value)}
                      placeholder="Manager"
                      className={darkMode ? 'bg-gray-900 border-gray-700' : ''}
                    />
                  </div>
                  <div>
                    <Label>Company</Label>
                    <Input
                      value={ref.company}
                      onChange={(e) => updateReference(index, 'company', e.target.value)}
                      placeholder="Company Name"
                      className={darkMode ? 'bg-gray-900 border-gray-700' : ''}
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <Label>Email</Label>
                    <Input
                      type="email"
                      value={ref.email}
                      onChange={(e) => updateReference(index, 'email', e.target.value)}
                      placeholder="email@example.com"
                      className={darkMode ? 'bg-gray-900 border-gray-700' : ''}
                    />
                  </div>
                  <div>
                    <Label>Phone</Label>
                    <Input
                      value={ref.phone}
                      onChange={(e) => updateReference(index, 'phone', e.target.value)}
                      placeholder="+1 (555) 123-4567"
                      className={darkMode ? 'bg-gray-900 border-gray-700' : ''}
                    />
                  </div>
                </div>
              </div>
              <Button variant="ghost" size="icon" onClick={() => removeReference(index)}>
                <Trash2 className="w-4 h-4 text-red-500" />
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}