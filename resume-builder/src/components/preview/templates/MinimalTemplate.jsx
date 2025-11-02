import { format } from 'date-fns';

export default function MinimalTemplate({ data }) {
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
      <div className="mb-10">
        <h1 className="text-6xl font-light mb-1">{basics.full_name || 'Your Name'}</h1>
        <p className="text-xl text-gray-500 mb-6">{basics.headline || 'Your Professional Title'}</p>
        <div className="flex gap-6 text-xs text-gray-600">
          {basics.email && <span>{basics.email}</span>}
          {basics.phone && <span>{basics.phone}</span>}
          {basics.location && <span>{basics.location}</span>}
        </div>
      </div>

      {/* Summary */}
      {data.summary && (
        <div className="mb-10">
          <div className="text-gray-700 text-sm leading-loose" dangerouslySetInnerHTML={{ __html: data.summary }} />
        </div>
      )}

      {/* Experience */}
      {data.experience && data.experience.length > 0 && (
        <div className="mb-10">
          <h2 className="text-xs font-bold uppercase tracking-widest mb-6 text-gray-500">Experience</h2>
          <div className="space-y-8">
            {data.experience.map((exp, index) => (
              <div key={index}>
                <div className="flex justify-between mb-2">
                  <div>
                    <h3 className="text-lg font-medium">{exp.position}</h3>
                    <p className="text-gray-600 text-sm">{exp.company}</p>
                  </div>
                  <span className="text-xs text-gray-500 whitespace-nowrap ml-4">
                    {formatDate(exp.start_date)} — {exp.current ? 'Present' : formatDate(exp.end_date)}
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
        <div className="mb-10">
          <h2 className="text-xs font-bold uppercase tracking-widest mb-6 text-gray-500">Education</h2>
          <div className="space-y-4">
            {data.education.map((edu, index) => (
              <div key={index} className="flex justify-between">
                <div>
                  <h3 className="text-lg font-medium">{edu.degree}</h3>
                  <p className="text-gray-600 text-sm">{edu.institution}</p>
                </div>
                <span className="text-xs text-gray-500 whitespace-nowrap ml-4">
                  {formatDate(edu.start_date)} — {formatDate(edu.end_date)}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Skills */}
      {data.skills && data.skills.length > 0 && (
        <div>
          <h2 className="text-xs font-bold uppercase tracking-widest mb-4 text-gray-500">Skills</h2>
          <div className="flex flex-wrap gap-3">
            {data.skills.map((skill, index) => (
              <span key={index} className="text-sm text-gray-700">{skill.name}</span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}