import React from 'react';
import { Footer, Header, PageContainer } from '../Shared';

export const indexItems = [
  'initial sketches',
  'Objectives and general findings',
  'Drivetrain Engineering',
  'Chassis design and engineering',
  'Wing Design and Engineering',
  'Testing process and evaluation',
  'Manufacturing',
  'Wind tunnel design and testing',
  'Renders',
];

export const IndexPage: React.FC<{ pageNumber: number }> = ({ pageNumber }) => (
  <PageContainer>
    <Header title="Index" pageNumber={pageNumber} />
    <div className="flex flex-1 items-center justify-center p-12">
      <div className="w-[68%] bg-black-900 border border-gold-400/70 p-8 shadow-[0_0_60px_rgba(212,175,55,0.08)]">
        <div className="text-gold-400 text-[13px] font-bold uppercase tracking-[0.28em] mb-6 border-b border-gold-400/30 pb-3">
          Portfolio Index
        </div>
        <div className="space-y-4">
          {indexItems.map((item, index) => (
            <div key={item} className="flex items-center gap-5 border-b border-gold-400/10 pb-3 last:border-b-0">
              <span className="w-10 text-gold-400 font-mono text-[15px]">{String(index + 1).padStart(2, '0')}</span>
              <span className="text-white text-[24px] font-bold tracking-[-0.02em]">{item}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
    <Footer pageNumber={pageNumber} />
  </PageContainer>
);

export const BlankSectionPage: React.FC<{ title: string; pageNumber: number }> = ({ title, pageNumber }) => (
  <PageContainer>
    <Header title={title} pageNumber={pageNumber} />
    <div className="flex-1" />
    <Footer pageNumber={pageNumber} />
  </PageContainer>
);
