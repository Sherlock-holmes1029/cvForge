import { ResumeInfoContext } from '@/context/ResumeInfoContext';
import React, { useContext, useEffect } from 'react';
import PersonalDetailPreview from './preview/PersonalDetailPreview';
import SummeryPreview from './preview/SummeryPreview';
import ExperiencePreview from './preview/ExperiencePreview';
import EducationalPreview from './preview/EducationalPreview';
import SkillsPreview from './preview/SkillsPreview';

function ResumePreview() {
  const { resumeInfo } = useContext(ResumeInfoContext);

  useEffect(() => {
    if (!resumeInfo?.themeColor) return;

    const color = resumeInfo.themeColor;
    const style = document.createElement('style');
    style.media = 'print';
    style.innerHTML = `
      .print-skill-bar {
        background-color: ${color} !important;
      }
    `;
    document.head.appendChild(style);

    return () => {
      document.head.removeChild(style);
    };
  }, [resumeInfo?.themeColor]);

  return (
    <div
      className='h-full border-t-[20px]'
      style={{
        borderColor: resumeInfo?.themeColor,
      }}
    >
      <PersonalDetailPreview resumeInfo={resumeInfo} />
      <SummeryPreview resumeInfo={resumeInfo} />
      {resumeInfo?.Experience?.length > 0 && <ExperiencePreview resumeInfo={resumeInfo} />}
      {resumeInfo?.education?.length > 0 && <EducationalPreview resumeInfo={resumeInfo} />}
      {resumeInfo?.skills?.length > 0 && <SkillsPreview resumeInfo={resumeInfo} />}
    </div>
  );
}

export default ResumePreview;
