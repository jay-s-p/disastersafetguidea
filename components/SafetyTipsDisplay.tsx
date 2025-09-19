import React from 'react';
import { CheckCircleIcon, XCircleIcon } from './Icons';

interface SafetyTipsDisplayProps {
  disasterName: string;
  dos: string[];
  donts: string[];
  dosHeader: string;
  dontsHeader: string;
  duringTitle: string;
  ifIndoorHeader: string;
  ifOutdoorHeader: string;
  indoorTips: string[];
  outdoorTips: string[];
}

const TipItem: React.FC<{ tip: string }> = ({ tip }) => (
  <li className="flex items-start">
    <span className="mr-3 text-slate-500 mt-1 flex-shrink-0">■</span>
    <span>{tip}</span>
  </li>
);

export const SafetyTipsDisplay: React.FC<SafetyTipsDisplayProps> = ({
  disasterName,
  dos,
  donts,
  dosHeader,
  dontsHeader,
  duringTitle,
  ifIndoorHeader,
  ifOutdoorHeader,
  indoorTips,
  outdoorTips,
}) => {
  return (
    <div className="animate-fade-in">
      {/* Do's and Don'ts Card */}
      <div className="bg-slate-800 rounded-xl shadow-lg border border-slate-700 overflow-hidden mb-8">
        <div className="p-4 sm:p-6 bg-slate-900/50 border-b border-slate-700">
          <h3 className="text-center text-xl sm:text-2xl font-bold uppercase tracking-wider text-slate-100">
            {disasterName}
          </h3>
        </div>
        <div className="grid md:grid-cols-2">
          {/* Do's Column */}
          <div className="p-4 sm:p-6 md:border-r md:border-slate-700">
            <div className="flex items-center mb-4">
              <CheckCircleIcon className="h-8 w-8 text-green-400 mr-3 flex-shrink-0" />
              <h4 className="font-bold text-xl text-green-400">{dosHeader}</h4>
            </div>
            <ul className="space-y-2 text-slate-300">
              {dos.map((tip, index) => (
                <TipItem key={`do-${index}`} tip={tip} />
              ))}
            </ul>
          </div>

          {/* Don'ts Column */}
          <div className="p-4 sm:p-6">
            <div className="flex items-center mb-4">
              <XCircleIcon className="h-8 w-8 text-red-400 mr-3 flex-shrink-0" />
              <h4 className="font-bold text-xl text-red-400">{dontsHeader}</h4>
            </div>
            <ul className="space-y-2 text-slate-300">
              {donts.map((tip, index) => (
                <TipItem key={`dont-${index}`} tip={tip} />
              ))}
              {donts.length === 0 && <p className="text-slate-500">None specified.</p>}
            </ul>
          </div>
        </div>
      </div>

      {/* During Disaster Card */}
      <div className="bg-slate-800 rounded-xl shadow-lg border border-slate-700 overflow-hidden">
        <div className="p-4 sm:p-6 bg-slate-900/50 border-b border-slate-700">
          <h3 className="text-center text-xl sm:text-2xl font-bold uppercase tracking-wider text-slate-100">
            {duringTitle}
          </h3>
        </div>
        <div className="grid md:grid-cols-2">
          {/* If Indoors Column */}
          <div className="p-4 sm:p-6 md:border-r md:border-slate-700">
            <h4 className="font-bold text-xl text-slate-100 mb-4">{ifIndoorHeader}</h4>
            <ul className="space-y-2 text-slate-300">
              {indoorTips.map((tip, index) => (
                <TipItem key={`indoor-${index}`} tip={tip} />
              ))}
            </ul>
          </div>

          {/* If Outdoors Column */}
          <div className="p-4 sm:p-6">
            <h4 className="font-bold text-xl text-slate-100 mb-4">{ifOutdoorHeader}</h4>
            <ul className="space-y-2 text-slate-300">
              {outdoorTips.map((tip, index) => (
                <TipItem key={`outdoor-${index}`} tip={tip} />
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};