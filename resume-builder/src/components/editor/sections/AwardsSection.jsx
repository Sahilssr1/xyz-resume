import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Plus, Trash2 } from 'lucide-react';

export default function AwardsSection({ data, updateData, darkMode }) {
  const awards = data.awards || [];

  const addAward = () => {
    updateData({
      ...data,
      awards: [...awards, { title: '', date: '', issuer: '', description: '' }]
    });
  };

  const updateAward = (index, field, value) => {
    const updated = [...awards];
    updated[index] = { ...updated[index], [field]: value };
    updateData({ ...data, awards: updated });
  };

  const removeAward = (index) => {
    updateData({ ...data, awards: awards.filter((_, i) => i !== index) });
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <Label className="text-lg font-semibold">Awards & Honors</Label>
        <Button variant="outline" size="sm" onClick={addAward}>
          <Plus className="w-4 h-4 mr-1" /> Add Award
        </Button>
      </div>

      <div className="space-y-4">
        {awards.map((award, index) => (
          <Card key={index} className={`p-4 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-gray-50'}`}>
            <div className="flex gap-2">
              <div className="flex-1 space-y-3">
                <div>
                  <Label>Award Title</Label>
                  <Input
                    value={award.title}
                    onChange={(e) => updateAward(index, 'title', e.target.value)}
                    placeholder="Employee of the Year"
                    className={darkMode ? 'bg-gray-900 border-gray-700' : ''}
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <Label>Date</Label>
                    <Input
                      type="month"
                      value={award.date}
                      onChange={(e) => updateAward(index, 'date', e.target.value)}
                      className={darkMode ? 'bg-gray-900 border-gray-700' : ''}
                    />
                  </div>
                  <div>
                    <Label>Issuer</Label>
                    <Input
                      value={award.issuer}
                      onChange={(e) => updateAward(index, 'issuer', e.target.value)}
                      placeholder="Company Name"
                      className={darkMode ? 'bg-gray-900 border-gray-700' : ''}
                    />
                  </div>
                </div>
                <div>
                  <Label>Description</Label>
                  <Textarea
                    value={award.description}
                    onChange={(e) => updateAward(index, 'description', e.target.value)}
                    placeholder="Brief description..."
                    className={darkMode ? 'bg-gray-900 border-gray-700' : ''}
                  />
                </div>
              </div>
              <Button variant="ghost" size="icon" onClick={() => removeAward(index)}>
                <Trash2 className="w-4 h-4 text-red-500" />
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}