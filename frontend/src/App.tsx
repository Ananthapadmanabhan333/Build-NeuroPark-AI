import { useState } from 'react';
import { Activity, Mic, Video, Edit3, HeartPulse, BrainCircuit, ActivitySquare } from 'lucide-react';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-neuro-primary to-neuro-accent">
              Neurological Digital Twin Dashboard
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <StatCard title="Overall Health Score" value="92/100" icon={<Activity className="text-neuro-accent w-8 h-8" />} trend="+2%" />
              <StatCard title="Motor Function" value="Stable" icon={<ActivitySquare className="text-neuro-primary w-8 h-8" />} />
              <StatCard title="Cognitive Status" value="Normal" icon={<BrainCircuit className="text-purple-400 w-8 h-8" />} />
              <StatCard title="Disease Probability" value="Low" icon={<HeartPulse className="text-neuro-danger w-8 h-8" />} trend="-1.5%" />
            </div>
            
            <div className="glass-panel mt-8">
              <h3 className="text-xl font-semibold mb-4">Progression Forecast</h3>
              <div className="h-64 flex items-center justify-center border border-white/5 rounded-xl bg-white/5">
                <p className="text-gray-400 italic">Trajectory Visualization Chart Placeholder</p>
              </div>
            </div>
          </div>
        );
      case 'voice':
        return <ModalityViewer title="Voice Biomarker Analysis" icon={<Mic className="w-6 h-6 mr-2 text-neuro-primary"/>} />;
      case 'gait':
        return <ModalityViewer title="Gait Analysis Viewer" icon={<Video className="w-6 h-6 mr-2 text-neuro-primary"/>} />;
      case 'handwriting':
        return <ModalityViewer title="Handwriting Intelligence" icon={<Edit3 className="w-6 h-6 mr-2 text-neuro-primary"/>} />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="glass-panel rounded-none border-b border-t-0 border-x-0 sticky top-0 z-50 flex items-center justify-between py-4">
        <div className="flex items-center space-x-3">
          <BrainCircuit className="w-8 h-8 text-neuro-primary" />
          <h1 className="text-2xl font-bold tracking-tight">NeuroPark <span className="text-neuro-accent">AI</span></h1>
        </div>
        <div className="flex space-x-4">
          <button className="btn-primary text-sm">Upload Patient Data</button>
          <button className="bg-neuro-surface border border-white/10 hover:bg-white/5 text-white font-medium py-2 px-4 rounded-lg transition-all duration-300">
            Clinical Report
          </button>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <aside className="w-64 glass-panel rounded-none border-r border-t-0 border-y-0 border-l-0 overflow-y-auto">
          <nav className="space-y-2 mt-4">
            <NavItem active={activeTab === 'dashboard'} onClick={() => setActiveTab('dashboard')} icon={<ActivitySquare />} label="Dashboard" />
            <NavItem active={activeTab === 'voice'} onClick={() => setActiveTab('voice')} icon={<Mic />} label="Voice Analysis" />
            <NavItem active={activeTab === 'gait'} onClick={() => setActiveTab('gait')} icon={<Video />} label="Gait Analysis" />
            <NavItem active={activeTab === 'handwriting'} onClick={() => setActiveTab('handwriting')} icon={<Edit3 />} label="Handwriting" />
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-8 overflow-y-auto">
          {renderContent()}
        </main>
      </div>
    </div>
  );
}

function StatCard({ title, value, icon, trend }: any) {
  return (
    <div className="glass-panel flex flex-col justify-between transition-transform hover:-translate-y-1">
      <div className="flex justify-between items-start mb-4">
        {icon}
        {trend && (
          <span className={`text-sm font-semibold ${trend.startsWith('+') ? 'text-neuro-accent' : 'text-neuro-accent'}`}>
            {trend}
          </span>
        )}
      </div>
      <div>
        <h4 className="text-gray-400 text-sm font-medium">{title}</h4>
        <p className="text-2xl font-bold mt-1">{value}</p>
      </div>
    </div>
  );
}

function ModalityViewer({ title, icon }: any) {
  return (
    <div className="space-y-6">
      <div className="flex items-center mb-6">
        {icon}
        <h2 className="text-3xl font-bold text-white">{title}</h2>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 glass-panel h-96 flex flex-col items-center justify-center">
          <p className="text-gray-400 mb-4">Upload raw data for processing</p>
          <button className="btn-primary">Select File</button>
        </div>
        <div className="glass-panel space-y-4">
          <h3 className="text-xl font-semibold border-b border-white/10 pb-2">Analysis Results</h3>
          <div className="space-y-3 pt-2">
            <div className="flex justify-between">
              <span className="text-gray-400">Confidence Score</span>
              <span className="font-semibold text-neuro-accent">--</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Biomarker Detected</span>
              <span className="font-semibold">None</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function NavItem({ active, onClick, icon, label }: any) {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 ${
        active 
          ? 'bg-neuro-primary/20 text-neuro-primary border border-neuro-primary/30' 
          : 'text-gray-400 hover:bg-white/5 hover:text-white'
      }`}
    >
      {icon && <span className="w-5 h-5">{icon}</span>}
      <span className="font-medium">{label}</span>
    </button>
  );
}

export default App;
