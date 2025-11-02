import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Plus, Trash2 } from 'lucide-react';
import RichTextEditor from '../../common/RichTextEditor';

export default function VolunteeringSection({ data, updateData, darkMode }) {
  const volunteering = data.volunteering || [];

  const addVolunteering = () => {
    updateData({
      ...data,
      volunteering: [...volunteering, { organization: '', role: '', start_date: '', end_date: '', current: false, description: '' }]
    });
  };

  const updateVolunteering = (index, field, value) => {
    const updated = [...volunteering];
    updated[index] = { ...updated[index], [field]: value };
    updateData({ ...data, volunteering: updated });
  };

  const removeVolunteering = (index) => {
    updateData({ ...data, volunteering: volunteering.filter((_, i) => i !== index) });
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <Label className="text-lg font-semibold">Volunteering</Label>
        <Button variant="outline" size="sm" onClick={addVolunteering}>
          <Plus className="w-4 h-4 mr-1" /> Add Volunteering
        </Button>
      </div>

      <div className="space-y-4">
        {volunteering.map((vol, index) => (
          <Card key={index} className={`p-4 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-gray-50'}`}>
            <div className="flex gap-2">
              <div className="flex-1 space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <Label>Organization</Label>
                    <Input
                      value={vol.organization}
                      onChange={(e) => updateVolunteering(index, 'organization', e.target.value)}
                      placeholder="Organization Name"
                      className={darkMode ? 'bg-gray-900 border-gray-700' : ''}
                    />
                  </div>
                  <div>
                    <Label>Role</Label>
                    <Input
                      value={vol.role}
                      onChange={(e) => updateVolunteering(index, 'role', e.target.value)}
                      placeholder="Volunteer"
                      className={darkMode ? 'bg-gray-900 border-gray-700' : ''}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <Label>Start Date</Label>
                    <Input
                      type="month"
                      value={vol.start_date}
                      onChange={(e) => updateVolunteering(index, 'start_date', e.target.value)}
                      className={darkMode ? 'bg-gray-900 border-gray-700' : ''}
                    />
                  </div>
                  <div>
                    <Label>End Date</Label>
                    <Input
                      type="month"
                      value={vol.end_date}
                      onChange={(e) => updateVolunteering(index, 'end_date', e.target.value)}
                      disabled={vol.current}
                      className={darkMode ? 'bg-gray-900 border-gray-700' : ''}
                    />
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    checked={vol.current}
                    onCheckedChange={(checked) => updateVolunteering(index, 'current', checked)}
                  />
                  <Label className="text-sm">Currently volunteering</Label>
                </div>

                <div>
                  <Label>Description</Label>
                  <RichTextEditor
                    value={vol.description}
                    onChange={(value) => updateVolunteering(index, 'description', value)}
                    placeholder="Describe your contributions..."
                  />
                </div>
              </div>
              <Button variant="ghost" size="icon" onClick={() => removeVolunteering(index)}>
                <Trash2 className="w-4 h-4 text-red-500" />
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}