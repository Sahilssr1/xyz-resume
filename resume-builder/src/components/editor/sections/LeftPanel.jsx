import { Card } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Award, Briefcase, FileText, User } from 'lucide-react';
import AwardsSection from './AwardsSection';
import BasicsSection from './BasicsSection';
import EducationSection from './EducationSection';
import ExperienceSection from './ExperienceSection';
import LanguagesSection from './LanguagesSection';
import ReferencesSection from './ReferencesSection';
import SkillsSection from './SkillsSection';
import SummarySection from './SummarySection';
import VolunteeringSection from './VolunteeringSection';

export default function LeftPanel({ data, updateData, darkMode }) {
  return (
    <Card className={`h-full border-0 shadow-xl ${darkMode ? 'bg-gray-900' : 'bg-white'}`}>
      <Tabs defaultValue="basics" className="h-full flex flex-col">
        <div className={`border-b px-6 py-4 ${darkMode ? 'border-gray-800' : 'border-gray-100'}`}>
          <h2 className={`text-2xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>Edit Resume</h2>
          <TabsList className={`grid grid-cols-4 gap-2 ${darkMode ? 'bg-gray-800' : 'bg-gray-50'} p-1`}>
            <TabsTrigger value="basics" className="flex items-center gap-1 text-xs">
              <User className="w-3 h-3" />
              <span className="hidden sm:inline">Basics</span>
            </TabsTrigger>
            <TabsTrigger value="content" className="flex items-center gap-1 text-xs">
              <FileText className="w-3 h-3" />
              <span className="hidden sm:inline">Content</span>
            </TabsTrigger>
            <TabsTrigger value="experience" className="flex items-center gap-1 text-xs">
              <Briefcase className="w-3 h-3" />
              <span className="hidden sm:inline">Work</span>
            </TabsTrigger>
            <TabsTrigger value="more" className="flex items-center gap-1 text-xs">
              <Award className="w-3 h-3" />
              <span className="hidden sm:inline">More</span>
            </TabsTrigger>
          </TabsList>
        </div>

        <ScrollArea className="flex-1">
          <div className="p-6">
            <TabsContent value="basics" className="mt-0">
              <BasicsSection data={data} updateData={updateData} darkMode={darkMode} />
            </TabsContent>

            <TabsContent value="content" className="mt-0 space-y-6">
              <SummarySection data={data} updateData={updateData} darkMode={darkMode} />
              <SkillsSection data={data} updateData={updateData} darkMode={darkMode} />
              <LanguagesSection data={data} updateData={updateData} darkMode={darkMode} />
            </TabsContent>

            <TabsContent value="experience" className="mt-0 space-y-6">
              <ExperienceSection data={data} updateData={updateData} darkMode={darkMode} />
              <EducationSection data={data} updateData={updateData} darkMode={darkMode} />
              <VolunteeringSection data={data} updateData={updateData} darkMode={darkMode} />
            </TabsContent>

            <TabsContent value="more" className="mt-0 space-y-6">
              <AwardsSection data={data} updateData={updateData} darkMode={darkMode} />
              <ReferencesSection data={data} updateData={updateData} darkMode={darkMode} />
            </TabsContent>
          </div>
        </ScrollArea>
      </Tabs>
    </Card>
  );
}