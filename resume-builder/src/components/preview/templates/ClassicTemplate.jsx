import { format } from 'date-fns';

export default function ClassicTemplate({ data }) {
  const basics = data.basics || {};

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
      <div className="text-center mb-8 pb-6 border-b-2 border-gray-300">
        {basics.picture_url && (
          <img src={basics.picture_url} alt={basics.full_name} className="w-24 h-24 rounded-full object-cover mx-auto mb-4 border-2 border-gray-300" />
        )}
        <h1 className="text-4xl font-serif font-bold mb-2">{basics.full_name || 'Your Name'}</h1>
        <p className="text-lg text-gray-600 mb-3">{basics.headline || 'Your Professional Title'}</p>
        <div className="text-sm text-gray-600 space-x-3">
          {basics.email && <span>{basics.email}</span>}
          {basics.phone && <span>• {basics.phone}</span>}
          {basics.location && <span>• {basics.location}</span>}
        </div>
      </div>

      {/* Summary */}
      {data.summary && (
        <div className="mb-6">
          <h2 className="text-xl font-serif font-bold mb-2 uppercase border-b border-gray-300 pb-1">Summary</h2>
          <div className="text-gray-700 text-sm leading-relaxed" dangerouslySetInnerHTML={{ __html: data.summary }} />
        </div>
      )}

      {/* Experience */}
      {data.experience && data.experience.length > 0 && (
        <div className="mb-6">
          <h2 className="text-xl font-serif font-bold mb-3 uppercase border-b border-gray-300 pb-1">Professional Experience</h2>
          <div className="space-y-4">
            {data.experience.map((exp, index) => (
              <div key={index}>
                <div className="flex justify-between mb-1">
                  <h3 className="font-bold">{exp.position}</h3>
                  <span className="text-sm text-gray-600">{formatDate(exp.start_date)} - {exp.current ? 'Present' : formatDate(exp.end_date)}</span>
                </div>
                <p className="text-gray-600 italic mb-2">{exp.company}</p>
                {exp.description && (
                  <div className="text-gray-700 text-sm" dangerouslySetInnerHTML={{ __html: exp.description }} />
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Education */}
      {data.education && data.education.length > 0 && (
        <div className="mb-6">
          <h2 className="text-xl font-serif font-bold mb-3 uppercase border-b border-gray-300 pb-1">Education</h2>
          <div className="space-y-3">
            {data.education.map((edu, index) => (
              <div key={index}>
                <div className="flex justify-between">
                  <h3 className="font-bold">{edu.degree} in {edu.field}</h3>
                  <span className="text-sm text-gray-600">{formatDate(edu.start_date)} - {formatDate(edu.end_date)}</span>
                </div>
                <p className="text-gray-600 italic">{edu.institution}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Skills */}
      {data.skills && data.skills.length > 0 && (
        <div className="mb-6">
          <h2 className="text-xl font-serif font-bold mb-2 uppercase border-b border-gray-300 pb-1">Skills</h2>
          <p className="text-sm">{data.skills.map(s => s.name).join(' • ')}</p>
        </div>
      )}
    </div>
  );
}