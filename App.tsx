import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { SafetyTipsDisplay } from './components/SafetyTipsDisplay';
import { DISASTER_DATA } from './constants/disasterData';
import type { Disaster } from './types';

type LanguageCode = 'en' | 'hi' | 'gu' | 'mr';

const uiText = {
  en: {
    headerTitle: 'Disaster Safety Guide',
    selectHazard: 'Select a Hazard',
    footer: 'Stay Safe, Stay Informed. Information provided for public awareness.',
    home: 'Home',
    dos: "Do's",
    donts: "Don'ts",
    ifIndoor: 'If Indoors',
    ifOutdoor: 'If Outdoors',
  },
  hi: {
    headerTitle: 'आपदा सुरक्षा गाइड',
    selectHazard: 'एक खतरा चुनें',
    footer: 'सुरक्षित रहें, सूचित रहें। जन जागरूकता के लिए जानकारी प्रदान की गई।',
    home: 'होम',
    dos: "क्या करें",
    donts: "क्या न करें",
    ifIndoor: 'यदि घर के अंदर हैं',
    ifOutdoor: 'यदि बाहर हैं',
  },
  gu: {
    headerTitle: 'આપત્તિ સુરક્ષા માર્ગદર્શિકા',
    selectHazard: 'એક સંકટ પસંદ કરો',
    footer: 'સુરક્ષિત રહો, માહિતગાર રહો। જાહેર જાગૃતિ માટે માહિતી આપવામાં આવી છે।',
    home: 'ઘર',
    dos: "શું કરવું",
    donts: "શું ન કરવું",
    ifIndoor: 'જો ઘરની અંદર હોવ',
    ifOutdoor: 'જો બહાર હોવ',
  },
  mr: {
    headerTitle: 'आपत्ती सुरक्षा मार्गदर्शक',
    selectHazard: 'एक धोका निवडा',
    footer: 'सुरक्षित रहा, माहिती ठेवा। सार्वजनिक जागरूकतेसाठी प्रदान केलेली माहिती।',
    home: 'मुख्यपृष्ठ',
    dos: "काय करावे",
    donts: "काय करू नये",
    ifIndoor: 'घरामध्ये असल्यास',
    ifOutdoor: 'बाहेर असल्यास',
  },
};

const languages: { code: LanguageCode, name: string }[] = [
  { code: 'en', name: 'English' },
  { code: 'hi', name: 'हिन्दी' },
  { code: 'gu', name: 'ગુજરાતી' },
  { code: 'mr', name: 'मराठी' },
];

const App: React.FC = () => {
  const [selectedDisaster, setSelectedDisaster] = useState<Disaster>(DISASTER_DATA[0]);
  const [language, setLanguage] = useState<LanguageCode>('en');

  const handleSelectDisaster = useCallback((id: string) => {
    const disaster = DISASTER_DATA.find(d => d.id === id);
    if (disaster) {
      setSelectedDisaster(disaster);
    }
  }, []);

  const currentTranslations = uiText[language];
  const selectedDisasterContent = selectedDisaster.translations[language];

  return (
    <div className="min-h-screen bg-slate-900 font-sans text-slate-200">
      <Header title={currentTranslations.headerTitle} homeText={currentTranslations.home} />
      <main className="container mx-auto p-4 md:p-8">
        
        <section className="mb-6">
           <div className="flex justify-center items-center gap-2 mb-6 flex-wrap">
             {languages.map(({ code, name }) => (
                <button
                  key={code}
                  onClick={() => setLanguage(code)}
                  className={`px-4 py-2 text-sm font-medium rounded-full transition-colors duration-200 ${
                    language === code
                      ? 'bg-blue-600 text-white shadow'
                      : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                  }`}
                  aria-pressed={language === code}
                >
                  {name}
                </button>
              ))}
           </div>
          <h2 className="text-2xl md:text-3xl font-bold text-slate-100 mb-4 text-center">{currentTranslations.selectHazard}</h2>
          <div className="flex overflow-x-auto space-x-2 pb-4 -mx-4 px-4">
            {DISASTER_DATA.map((disaster) => (
              <button
                key={disaster.id}
                onClick={() => handleSelectDisaster(disaster.id)}
                className={`px-4 py-2 whitespace-nowrap rounded-full font-semibold transition-all duration-300 ease-in-out ${
                  selectedDisaster.id === disaster.id
                    ? 'bg-blue-600 text-white shadow-md'
                    : 'bg-slate-800 text-slate-200 hover:bg-slate-700'
                }`}
                role="tab"
                aria-selected={selectedDisaster.id === disaster.id}
              >
                {disaster.translations[language].name}
              </button>
            ))}
          </div>
        </section>
        
        <section>
          {selectedDisasterContent && (
            <SafetyTipsDisplay
              key={`${selectedDisaster.id}-${language}`}
              disasterName={selectedDisasterContent.name}
              dos={selectedDisasterContent.dos}
              donts={selectedDisasterContent.donts}
              dosHeader={currentTranslations.dos}
              dontsHeader={currentTranslations.donts}
              duringTitle={selectedDisasterContent.duringTitle}
              ifIndoorHeader={currentTranslations.ifIndoor}
              ifOutdoorHeader={currentTranslations.ifOutdoor}
              indoorTips={selectedDisasterContent.indoorTips}
              outdoorTips={selectedDisasterContent.outdoorTips}
            />
          )}
        </section>
      </main>
      <footer className="text-center py-4 mt-8 text-sm text-slate-400 border-t border-slate-700">
        <p>{currentTranslations.footer}</p>
      </footer>
    </div>
  );
};

export default App;