import { base44 } from '@/api/base44Client';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Camera, Plus, X } from 'lucide-react';
import React, { useRef } from 'react';

export default function BasicsSection({ data, updateData, darkMode }) {
  const fileInputRef = useRef(null);
  const [uploading, setUploading] = React.useState(false);

  const basics = data.basics || {};

  const handleBasicChange = (field, value) => {
    updateData({
      ...data,
      basics: { ...basics, [field]: value }
    });
  };

  const handlePictureUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setUploading(true);
    try {
      const { file_url } = await base44.integrations.Core.UploadFile({ file });
      handleBasicChange('picture_url', file_url);
    } catch (error) {
      console.error('Upload failed:', error);
    }
    setUploading(false);
  };

  const addCustomField = () => {
    const customFields = basics.custom_fields || [];
    handleBasicChange('custom_fields', [...customFields, { label: '', value: '' }]);
  };

  const updateCustomField = (index, field, value) => {
    const customFields = [...(basics.custom_fields || [])];
    customFields[index] = { ...customFields[index], [field]: value };
    handleBasicChange('custom_fields', customFields);
  };

  const removeCustomField = (index) => {
    const customFields = basics.custom_fields.filter((_, i) => i !== index);
    handleBasicChange('custom_fields', customFields);
  };

  return (
    <div className="space-y-6">
      {/* Picture Upload */}
      <div className="flex flex-col items-center">
        <div className={`relative w-32 h-32 rounded-full border-4 ${darkMode ? 'border-gray-700' : 'border-gray-200'} overflow-hidden mb-4`}>
          {basics.picture_url ? (
            <img src={basics.picture_url} alt="Profile" className="w-full h-full object-cover" />
          ) : (
            <div className={`w-full h-full flex items-center justify-center ${darkMode ? 'bg-gray-800' : 'bg-gray-100'}`}>
              <Camera className={`w-8 h-8 ${darkMode ? 'text-gray-600' : 'text-gray-400'}`} />
            </div>
          )}
        </div>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handlePictureUpload}
          className="hidden"
        />
        <Button
          variant="outline"
          size="sm"
          onClick={() => fileInputRef.current?.click()}
          disabled={uploading}
          className="w-full max-w-xs"
        >
          {uploading ? 'Uploading...' : 'Upload Picture'}
        </Button>
      </div>

      {/* Basic Information */}
      <div className="space-y-4">
        <div>
          <Label>Full Name</Label>
          <Input
            value={basics.full_name || ''}
            onChange={(e) => handleBasicChange('full_name', e.target.value)}
            placeholder="John Doe"
            className={darkMode ? 'bg-gray-800 border-gray-700' : ''}
          />
        </div>

        <div>
          <Label>Headline</Label>
          <Input
            value={basics.headline || ''}
            onChange={(e) => handleBasicChange('headline', e.target.value)}
            placeholder="Senior Software Engineer"
            className={darkMode ? 'bg-gray-800 border-gray-700' : ''}
          />
        </div>

        <div>
          <Label>Email</Label>
          <Input
            type="email"
            value={basics.email || ''}
            onChange={(e) => handleBasicChange('email', e.target.value)}
            placeholder="john@example.com"
            className={darkMode ? 'bg-gray-800 border-gray-700' : ''}
          />
        </div>

        <div>
          <Label>Phone</Label>
          <Input
            value={basics.phone || ''}
            onChange={(e) => handleBasicChange('phone', e.target.value)}
            placeholder="+1 (555) 123-4567"
            className={darkMode ? 'bg-gray-800 border-gray-700' : ''}
          />
        </div>

        <div>
          <Label>Website</Label>
          <Input
            value={basics.website || ''}
            onChange={(e) => handleBasicChange('website', e.target.value)}
            placeholder="www.johndoe.com"
            className={darkMode ? 'bg-gray-800 border-gray-700' : ''}
          />
        </div>

        <div>
          <Label>Location</Label>
          <Input
            value={basics.location || ''}
            onChange={(e) => handleBasicChange('location', e.target.value)}
            placeholder="San Francisco, CA"
            className={darkMode ? 'bg-gray-800 border-gray-700' : ''}
          />
        </div>
      </div>

      {/* Custom Fields */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <Label>Custom Fields</Label>
          <Button variant="outline" size="sm" onClick={addCustomField}>
            <Plus className="w-4 h-4 mr-1" /> Add Field
          </Button>
        </div>
        {(basics.custom_fields || []).map((field, index) => (
          <div key={index} className="flex gap-2">
            <Input
              value={field.label}
              onChange={(e) => updateCustomField(index, 'label', e.target.value)}
              placeholder="Label"
              className={`flex-1 ${darkMode ? 'bg-gray-800 border-gray-700' : ''}`}
            />
            <Input
              value={field.value}
              onChange={(e) => updateCustomField(index, 'value', e.target.value)}
              placeholder="Value"
              className={`flex-1 ${darkMode ? 'bg-gray-800 border-gray-700' : ''}`}
            />
            <Button variant="ghost" size="icon" onClick={() => removeCustomField(index)}>
              <X className="w-4 h-4" />
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
}