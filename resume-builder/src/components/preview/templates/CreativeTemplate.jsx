import { format } from 'date-fns';

export default function CreativeTemplate({ data }) {
  const basics = data.basics || {};
  const theme = data.theme || { primary_color: '#4f46e5', accent_color: '#0ea5e9' };

  const formatDate = (dateStr) => {
    if (!dateStr) return '';
    try {
      return format(new Date(dateStr), 'MMM yyyy');
    } catch {
      return dateStr;
    }
  };

  return (
    <div className="h-full flex">
      {/* Left Sidebar */}
      <div className="w-1/3 text-white p-8" style={{ backgroundColor: theme.primary_color }}>
        {basics.picture_url && (
          <img src={basics.picture_url} alt={basics.full_name} className="w-32 h-32 rounded-full object-cover mx-auto mb-6 border-4 border-white" />
        )}
        
        <div className="mb-8">
          <h3 className="text-sm font-bold uppercase tracking-wider mb-3 opacity-80">Contact</h3>
          <div className="space-y-2 text-sm">
            {basics.email && <p className="break-words">{basics.email}</p>}
            {basics.phone && <p>{basics.phone}</p>}
            {basics.location && <p>{basics.location}</p>}
            {basics.website && <p className="break-words">{basics.website}</p>}
          </div>
        </div>

        {data.skills && data.skills.length > 0 && (
          <div className="mb-8">
            <h3 className="text-sm font-bold uppercase tracking-wider mb-3 opacity-80">Skills</h3>
            <div className="space-y-2">
              {data.skills.map((skill, index) => (
                <div key={index} className="text-sm">
                  <p>{skill.name}</p>
                  <div className="w-full bg-white bg-opacity-20 rounded-full h-1.5 mt-1">
                    <div
                      className="bg-white h-1.5 rounded-full"
                      style={{ width: skill.level === 'expert' ? '100%' : skill.level === 'advanced' ? '75%' : skill.level === 'intermediate' ? '50%' : '25%' }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {data.languages && data.languages.length > 0 && (
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider mb-3 opacity-80">Languages</h3>
            <div className="space-y-1 text-sm">
              {data.languages.map((lang, index) => (
                <p key={index}>{lang.name} - {lang.proficiency}</p>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Right Content */}
      <div className="flex-1 bg-white p-10">
        <div className="mb-8">
          <h1 className="text-5xl font-bold mb-2">{basics.full_name || 'Your Name'}</h1>
          <p className="text-xl" style={{ color: theme.accent_color }}>{basics.headline || 'Your Professional Title'}</p>
        </div>

        {data.summary && (
          <div className="mb-8">
            <h2 className="text-sm font-bold uppercase tracking-wider mb-3" style={{ color: theme.primary_color }}>About Me</h2>
            <div className="text-gray-700 text-sm leading-relaxed" dangerouslySetInnerHTML={{ __html: data.summary }} />
          </div>
        )}

        {data.experience && data.experience.length > 0 && (
          <div className="mb-8">
            <h2 className="text-sm font-bold uppercase tracking-wider mb-4" style={{ color: theme.primary_color }}>Experience</h2>
            <div className="space-y-6">
              {data.experience.map((exp, index) => (
                <div key={index}>
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="text-lg font-bold">{exp.position}</h3>
                      <p className="font-semibold" style={{ color: theme.accent_color }}>{exp.company}</p>
                    </div>
                    <span className="text-xs text-gray-500 whitespace-nowrap">
                      {formatDate(exp.start_date)} - {exp.current ? 'Present' : formatDate(exp.end_date)}
                    </span>
                  </div>
                  {exp.description && (
                    <div className="text-gray-700 text-sm" dangerouslySetInnerHTML={{ __html: exp.description }} />
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {data.education && data.education.length > 0 && (
          <div>
            <h2 className="text-sm font-bold uppercase tracking-wider mb-4" style={{ color: theme.primary_color }}>Education</h2>
            <div className="space-y-4">
              {data.education.map((edu, index) => (
                <div key={index}>
                  <div className="flex justify-between">
                    <div>
                      <h3 className="font-bold">{edu.degree} in {edu.field}</h3>
                      <p style={{ color: theme.accent_color }}>{edu.institution}</p>
                    </div>
                    <span className="text-xs text-gray-500 whitespace-nowrap">
                      {formatDate(edu.start_date)} - {formatDate(edu.end_date)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}