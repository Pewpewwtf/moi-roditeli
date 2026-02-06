import { useState, useEffect } from 'react';
import { RoleSelection } from './components/RoleSelection';
import { ParentDashboard } from './components/ParentDashboard';
import { ChildDashboard } from './components/ChildDashboard';

export type UserRole = 'parent' | 'child' | null;

export type MoodStatus = 'great' | 'good' | 'okay' | 'sick' | 'bad';

export interface Medication {
  id: string;
  name: string;
  type: 'pill' | 'capsule' | 'drops' | 'other';
  time: string;
  period: 'morning' | 'afternoon' | 'evening';
  taken: boolean;
  takenAt?: string;
}

export interface MoodEntry {
  id: string;
  status: MoodStatus;
  timestamp: string;
  note?: string;
}

export interface SOSAlert {
  id: string;
  timestamp: string;
  acknowledged: boolean;
}

export interface AppData {
  medications: Medication[];
  moodHistory: MoodEntry[];
  currentMood: MoodStatus;
  sosAlerts: SOSAlert[];
}

function App() {
  const [role, setRole] = useState<UserRole>(null);
  const [appData, setAppData] = useState<AppData>({
    medications: [],
    moodHistory: [],
    currentMood: 'good',
    sosAlerts: []
  });

  // Set mobile viewport meta tag
  useEffect(() => {
    const meta = document.querySelector('meta[name="viewport"]');
    if (!meta) {
      const newMeta = document.createElement('meta');
      newMeta.name = 'viewport';
      newMeta.content = 'width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no, viewport-fit=cover';
      document.head.appendChild(newMeta);
    }
  }, []);

  // Load data from localStorage
  useEffect(() => {
    const savedData = localStorage.getItem('myParentsData');
    if (savedData) {
      setAppData(JSON.parse(savedData));
    } else {
      // Initialize with sample data
      const initialData: AppData = {
        medications: [
          {
            id: '1',
            name: 'Лекарство от давления',
            type: 'pill',
            time: '09:00',
            period: 'morning',
            taken: true,
            takenAt: new Date().toISOString()
          },
          {
            id: '2',
            name: 'Витамин D',
            type: 'capsule',
            time: '14:00',
            period: 'afternoon',
            taken: false
          },
          {
            id: '3',
            name: 'Для сердца',
            type: 'pill',
            time: '20:00',
            period: 'evening',
            taken: false
          }
        ],
        moodHistory: [
          {
            id: '1',
            status: 'great',
            timestamp: new Date(Date.now() - 86400000).toISOString(),
            note: 'Feeling wonderful today'
          },
          {
            id: '2',
            status: 'good',
            timestamp: new Date(Date.now() - 172800000).toISOString()
          }
        ],
        currentMood: 'good',
        sosAlerts: []
      };
      setAppData(initialData);
      localStorage.setItem('myParentsData', JSON.stringify(initialData));
    }
  }, []);

  // Save data to localStorage whenever it changes
  useEffect(() => {
    if (appData.medications.length > 0 || appData.moodHistory.length > 0) {
      localStorage.setItem('myParentsData', JSON.stringify(appData));
    }
  }, [appData]);

  const updateMood = (mood: MoodStatus) => {
    const newMoodEntry: MoodEntry = {
      id: Date.now().toString(),
      status: mood,
      timestamp: new Date().toISOString()
    };
    setAppData(prev => ({
      ...prev,
      currentMood: mood,
      moodHistory: [newMoodEntry, ...prev.moodHistory]
    }));
  };

  const toggleMedication = (id: string) => {
    setAppData(prev => ({
      ...prev,
      medications: prev.medications.map(med =>
        med.id === id
          ? {
              ...med,
              taken: !med.taken,
              takenAt: !med.taken ? new Date().toISOString() : undefined
            }
          : med
      )
    }));
  };

  const addMedication = (medication: Omit<Medication, 'id' | 'taken'>) => {
    const newMed: Medication = {
      ...medication,
      id: Date.now().toString(),
      taken: false
    };
    setAppData(prev => ({
      ...prev,
      medications: [...prev.medications, newMed]
    }));
  };

  const deleteMedication = (id: string) => {
    setAppData(prev => ({
      ...prev,
      medications: prev.medications.filter(med => med.id !== id)
    }));
  };

  const triggerSOS = () => {
    const newSOS: SOSAlert = {
      id: Date.now().toString(),
      timestamp: new Date().toISOString(),
      acknowledged: false
    };
    setAppData(prev => ({
      ...prev,
      sosAlerts: [newSOS, ...prev.sosAlerts]
    }));
  };

  const acknowledgeSOS = (id: string) => {
    setAppData(prev => ({
      ...prev,
      sosAlerts: prev.sosAlerts.map(alert =>
        alert.id === id ? { ...alert, acknowledged: true } : alert
      )
    }));
  };

  if (!role) {
    return <RoleSelection onSelectRole={setRole} />;
  }

  if (role === 'parent') {
    return (
      <ParentDashboard
        medications={appData.medications}
        currentMood={appData.currentMood}
        onToggleMedication={toggleMedication}
        onUpdateMood={updateMood}
        onAddMedication={addMedication}
        onDeleteMedication={deleteMedication}
        onTriggerSOS={triggerSOS}
        onBack={() => setRole(null)}
      />
    );
  }

  return (
    <ChildDashboard
      medications={appData.medications}
      currentMood={appData.currentMood}
      moodHistory={appData.moodHistory}
      sosAlerts={appData.sosAlerts}
      onAcknowledgeSOS={acknowledgeSOS}
      onBack={() => setRole(null)}
    />
  );
}

export default App;