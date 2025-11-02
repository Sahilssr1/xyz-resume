import { format } from 'date-fns';
import { Globe, Mail, MapPin, Phone } from 'lucide-react';

export default function ModernTemplate({ data }) {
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
    <div className="h-full bg-white text-gray-900 p-12">
      {/* Header */}
      <div className="flex items-start gap-8 mb-8 pb-6 border-b-4" style={{ borderColor: theme.primary_color }}>
        {basics.picture_url && (
          <img src={basics.picture_url} alt={basics.full_name} className="w-32 h-32 rounded-full object-cover border-4" style={{ borderColor: theme.primary_color }} />
        )}
        <div className="flex-1">
          <h1 className="text-5xl font-bold mb-2" style={{ color: theme.primary_color }}>{basics.full_name || 'Your Name'}</h1>
          <p className="text-xl text-gray-600 mb-4">{basics.headline || 'Your Professional Title'}</p>
          <div className="flex flex-wrap gap-4 text-sm text-gray-600">
            {basics.email && (
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4" style={{ color: theme.accent_color }} />
                <span>{basics.email}</span>
              </div>
            )}
            {basics.phone && (
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4" style={{ color: theme.accent_color }} />
                <span>{basics.phone}</span>
              </div>
            )}
            {basics.website && (
              <div className="flex items-center gap-2">
                <Globe className="w-4 h-4" style={{ color: theme.accent_color }} />
                <span>{basics.website}</span>
              </div>
            )}
            {basics.location && (
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4" style={{ color: theme.accent_color }} />
                <span>{basics.location}</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Summary */}
      {data.summary && (
        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-3" style={{ color: theme.primary_color }}>Professional Summary</h2>
          <div className="text-gray-700 leading-relaxed" dangerouslySetInnerHTML={{ __html: data.summary }} />
        </div>
      )}

      {/* Experience */}
      {data.experience && data.experience.length > 0 && (
        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-4" style={{ color: theme.primary_color }}>Experience</h2>
          <div className="space-y-6">
            {data.experience.map((exp, index) => (
              <div key={index}>
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="text-lg font-bold">{exp.position}</h3>
                    <p className="text-gray-600" style={{ color: theme.accent_color }}>{exp.company}</p>
                  </div>
                  <span className="text-sm text-gray-500">
                    {formatDate(exp.start_date)} - {exp.current ? 'Present' : formatDate(exp.end_date)}
                  </span>
                </div>
                {exp.description && (
                  <div className="text-gray-700 text-sm leading-relaxed" dangerouslySetInnerHTML={{ __html: exp.description }} />
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Education */}
      {data.education && data.education.length > 0 && (
        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-4" style={{ color: theme.primary_color }}>Education</h2>
          <div className="space-y-4">
            {data.education.map((edu, index) => (
              <div key={index}>
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="text-lg font-bold">{edu.degree} in {edu.field}</h3>
                    <p className="text-gray-600" style={{ color: theme.accent_color }}>{edu.institution}</p>
                  </div>
                  <span className="text-sm text-gray-500">
                    {formatDate(edu.start_date)} - {formatDate(edu.end_date)}
                  </span>
                </div>
                {edu.description && (
                  <div className="text-gray-700 text-sm" dangerouslySetInnerHTML={{ __html: edu.description }} />
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Skills */}
      {data.skills && data.skills.length > 0 && (
        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-4" style={{ color: theme.primary_color }}>Skills</h2>
          <div className="flex flex-wrap gap-2">
            {data.skills.map((skill, index) => (
              <span key={index} className="px-4 py-2 rounded-full text-sm font-medium text-white" style={{ backgroundColor: theme.accent_color }}>
                {skill.name}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Languages */}
      {data.languages && data.languages.length > 0 && (
        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-4" style={{ color: theme.primary_color }}>Languages</h2>
          <div className="grid grid-cols-2 gap-4">
            {data.languages.map((lang, index) => (
              <div key={index}>
                <span className="font-semibold">{lang.name}</span>
                <span className="text-gray-600"> - {lang.proficiency}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}