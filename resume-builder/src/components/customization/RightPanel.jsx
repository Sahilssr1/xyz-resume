import { base44 } from '@/api/base44Client';
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Download, Moon, Sparkles, Sun, Upload } from 'lucide-react';
import React, { useRef } from 'react';

const templates = [
  { id: 'modern', name: 'Modern', image: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=400' },
  { id: 'classic', name: 'Classic', image: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=400' },
  { id: 'minimal', name: 'Minimal', image: 'https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?w=400' },
  { id: 'creative', name: 'Creative', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400' }
];

const colorPresets = [
  { primary: '#4f46e5', accent: '#0ea5e9', name: 'Indigo Sky' },
  { primary: '#7c3aed', accent: '#ec4899', name: 'Purple Pink' },
  { primary: '#059669', accent: '#10b981', name: 'Emerald' },
  { primary: '#dc2626', accent: '#f97316', name: 'Red Orange' },
  { primary: '#0891b2', accent: '#06b6d4', name: 'Cyan' },
  { primary: '#ea580c', accent: '#f59e0b', name: 'Orange' }
];

export default function RightPanel({ data, updateData, darkMode, toggleDarkMode, onSave, onExport }) {
  const fileInputRef = useRef(null);
  const [exporting, setExporting] = React.useState(false);
  const [importing, setImporting] = React.useState(false);

  const handleTemplateChange = (templateId) => {
    updateData({ ...data, template: templateId });
  };

  const handleThemeChange = (preset) => {
    updateData({
      ...data,
      theme: { primary_color: preset.primary, accent_color: preset.accent }
    });
  };

  const handleExport = async (format) => {
    setExporting(true);
    try {
      await onExport(format);
    } catch (error) {
      console.error('Export failed:', error);
    }
    setExporting(false);
  };

  const handleImportFile = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setImporting(true);
    try {
      const { file_url } = await base44.integrations.Core.UploadFile({ file });
      const response = await fetch(file_url);
      const jsonData = await response.json();
      updateData({ ...data, ...jsonData });
    } catch (error) {
      console.error('Import failed:', error);
    }
    setImporting(false);
  };

  return (
    <Card className={`h-full border-0 shadow-xl ${darkMode ? 'bg-gray-900' : 'bg-white'}`}>
      <div className={`border-b px-6 py-4 ${darkMode ? 'border-gray-800' : 'border-gray-100'}`}>
        <div className="flex items-center justify-between mb-4">
          <h2 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>Customize</h2>
          <Button variant="ghost" size="icon" onClick={toggleDarkMode}>
            {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </Button>
        </div>
      </div>

      <ScrollArea className="h-[calc(100%-160px)]">
        <div className="p-6">
          <Tabs defaultValue="templates">
            <TabsList className={`grid grid-cols-2 mb-6 ${darkMode ? 'bg-gray-800' : 'bg-gray-50'}`}>
              <TabsTrigger value="templates">Templates</TabsTrigger>
              <TabsTrigger value="colors">Colors</TabsTrigger>
            </TabsList>

            <TabsContent value="templates" className="space-y-4">
              <Label className={`text-lg font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                Select Template
              </Label>
              <div className="grid grid-cols-1 gap-4">
                {templates.map((template) => (
                  <div
                    key={template.id}
                    onClick={() => handleTemplateChange(template.id)}
                    className={`cursor-pointer rounded-lg overflow-hidden border-2 transition-all ${
                      data.template === template.id
                        ? 'border-indigo-500 shadow-lg'
                        : darkMode ? 'border-gray-700 hover:border-gray-600' : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <img src={template.image} alt={template.name} className="w-full h-32 object-cover" />
                    <div className={`p-3 text-center font-semibold ${darkMode ? 'bg-gray-800 text-white' : 'bg-gray-50'}`}>
                      {template.name}
                    </div>
                  </div>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="colors" className="space-y-4">
              <Label className={`text-lg font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                Color Themes
              </Label>
              <div className="grid grid-cols-2 gap-3">
                {colorPresets.map((preset, index) => (
                  <div
                    key={index}
                    onClick={() => handleThemeChange(preset)}
                    className={`cursor-pointer rounded-lg p-4 border-2 transition-all ${
                      data.theme?.primary_color === preset.primary
                        ? 'border-indigo-500 shadow-lg'
                        : darkMode ? 'border-gray-700 hover:border-gray-600' : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="flex gap-2 mb-2">
                      <div className="w-8 h-8 rounded-full" style={{ backgroundColor: preset.primary }} />
                      <div className="w-8 h-8 rounded-full" style={{ backgroundColor: preset.accent }} />
                    </div>
                    <p className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>{preset.name}</p>
                  </div>
                ))}
              </div>
            </TabsContent>
          </Tabs>

          {/* Import/Export Section */}
          <div className="mt-8 space-y-3">
            <Label className={`text-lg font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              Import & Export
            </Label>
            <input
              ref={fileInputRef}
              type="file"
              accept=".json"
              onChange={handleImportFile}
              className="hidden"
            />
            <Button
              variant="outline"
              className="w-full"
              onClick={() => fileInputRef.current?.click()}
              disabled={importing}
            >
              <Upload className="w-4 h-4 mr-2" />
              {importing ? 'Importing...' : 'Import from JSON'}
            </Button>
            <div className="grid grid-cols-3 gap-2">
              <Button onClick={() => handleExport('pdf')} disabled={exporting} size="sm">
                <Download className="w-3 h-3 mr-1" /> PDF
              </Button>
              <Button onClick={() => handleExport('docx')} disabled={exporting} size="sm" variant="outline">
                <Download className="w-3 h-3 mr-1" /> DOCX
              </Button>
              <Button onClick={() => handleExport('txt')} disabled={exporting} size="sm" variant="outline">
                <Download className="w-3 h-3 mr-1" /> TXT
              </Button>
            </div>
          </div>
        </div>
      </ScrollArea>

      <div className={`border-t p-4 ${darkMode ? 'border-gray-800' : 'border-gray-100'}`}>
        <Button onClick={onSave} className="w-full bg-indigo-600 hover:bg-indigo-700">
          <Sparkles className="w-4 h-4 mr-2" />
          Save Resume
        </Button>
      </div>
    </Card>
  );
}