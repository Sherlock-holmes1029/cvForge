import React from 'react';

function SkillsPreview({ resumeInfo }) {
  return (
    <div className="my-6">
      <h2
        className="text-center font-bold text-sm mb-2"
        style={{
          color: resumeInfo?.themeColor,
        }}
      >
        Skills
      </h2>
      <hr
        style={{
          borderColor: resumeInfo?.themeColor,
        }}
      />

      <div className="grid grid-cols-2 gap-3 my-4">
        {resumeInfo?.skills.map((skill, index) => (
          <div key={index} className="flex items-center justify-between">
            <h2 className="text-xs">{skill.name}</h2>
            <svg width="120" height="8" className="overflow-visible">
              <rect
                width="120"
                height="8"
                fill="#e5e7eb"
                rx="2"
              />
              <rect
                width={(skill?.rating * 120) / 5}
                height="8"
                fill={resumeInfo?.themeColor}
                rx="2"
              />
            </svg>
          </div>
        ))}
      </div>
    </div>
  );
}

export default SkillsPreview;
