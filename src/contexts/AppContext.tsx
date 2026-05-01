import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
  IdentifiedPlant,
  CareReminder,
  PlantCollection,
  CommunityPost,
  AppPage,
  DailyTip,
} from '../types';
import {
  getIdentifiedPlants,
  saveIdentifiedPlant,
  updateIdentifiedPlant,
  removeIdentifiedPlant,
  getReminders,
  saveReminder,
  removeReminder as removeReminderStorage,
  getCollections,
  saveCollection,
  removeCollection as removeCollectionStorage,
  getCommunityPosts,
  saveCommunityPosts,
  getLastTipDate,
  setLastTipDate,
  getLastTipId,
  setLastTipId,
  generateId,
} from '../utils/offlineStorage';
import { dailyTips } from '../data/tips';

interface AppState {
  currentPage: AppPage;
  setCurrentPage: (page: AppPage) => void;
  identifiedPlants: IdentifiedPlant[];
  addIdentifiedPlant: (plant: IdentifiedPlant) => void;
  editIdentifiedPlant: (plant: IdentifiedPlant) => void;
  deleteIdentifiedPlant: (id: string) => void;
  reminders: CareReminder[];
  addReminder: (reminder: CareReminder) => void;
  editReminder: (reminder: CareReminder) => void;
  deleteReminder: (id: string) => void;
  markReminderDone: (id: string) => void;
  collections: PlantCollection[];
  addCollection: (collection: PlantCollection) => void;
  editCollection: (collection: PlantCollection) => void;
  deleteCollection: (id: string) => void;
  communityPosts: CommunityPost[];
  addCommunityPost: (post: CommunityPost) => void;
  toggleLike: (postId: string) => void;
  addComment: (postId: string, author: string, content: string) => void;
  dailyTip: DailyTip;
  dueReminders: CareReminder[];
  isOnline: boolean;
}

const AppContext = createContext<AppState | null>(null);

function getDailyTip(): DailyTip {
  const today = new Date().toDateString();
  const lastDate = getLastTipDate();

  if (lastDate === today) {
    const lastId = getLastTipId();
    const tip = dailyTips.find(t => t.id === lastId);
    if (tip) return tip;
  }

  const dayIndex = Math.floor(Date.now() / 86400000) % dailyTips.length;
  const tip = dailyTips[dayIndex];
  setLastTipDate(today);
  setLastTipId(tip.id);
  return tip;
}

function getDueReminders(reminders: CareReminder[]): CareReminder[] {
  const now = new Date();
  return reminders.filter(r => {
    if (!r.enabled) return false;
    const due = new Date(r.nextDue);
    return due <= now;
  });
}

function getDefaultCommunityPosts(): CommunityPost[] {
  return [
    {
      id: 'cp1',
      author: 'Maria Silva',
      avatar: '👩‍🌾',
      content: 'Minha Costela-de-Adão está com folhas novas lindas! O segredo foi trocar o vaso para um maior e adicionar musgo no suporte. Super feliz!',
      plantName: 'Costela-de-Adão',
      likes: 24,
      comments: [
        { id: 'cc1', author: 'João Santos', avatar: '👨‍🌾', content: 'Que linda! Qual o tamanho do vaso novo?', createdAt: '2026-04-30T10:00:00' },
        { id: 'cc2', author: 'Maria Silva', avatar: '👩‍🌾', content: 'Usei um de 30cm de diâmetro!', createdAt: '2026-04-30T11:00:00' }
      ],
      createdAt: '2026-04-30T09:00:00',
      liked: false
    },
    {
      id: 'cp2',
      author: 'Pedro Oliveira',
      avatar: '🧑‍🔬',
      content: 'Dica: Para quem tem problemas com pulgões, uma solução de água + sabão de coco funciona muito bem! Pulverizem a cada 3 dias.',
      likes: 42,
      comments: [
        { id: 'cc3', author: 'Ana Costa', avatar: '👩', content: 'Funciona mesmo! Salvou minha horta!', createdAt: '2026-04-29T15:00:00' }
      ],
      createdAt: '2026-04-29T14:00:00',
      liked: false
    },
    {
      id: 'cp3',
      author: 'Ana Costa',
      avatar: '👩',
      content: 'Começando minha coleção de suculentas! Já tenho 15 espécies diferentes. Alguém tem dicas para propagação por folha?',
      plantName: 'Suculentas',
      likes: 18,
      comments: [
        { id: 'cc4', author: 'Carlos Lima', avatar: '👨', content: 'Deixe a folha secar 2 dias antes de colocar no substrato. Funciona super bem!', createdAt: '2026-04-28T12:00:00' }
      ],
      createdAt: '2026-04-28T10:00:00',
      liked: false
    },
    {
      id: 'cp4',
      author: 'Carlos Lima',
      avatar: '👨',
      content: 'Minha orquídea floresceu pela primeira vez em 2 anos! A chave foi o choque térmico noturno de 10°C de diferença. Não desistam!',
      plantName: 'Orquídea',
      likes: 56,
      comments: [],
      createdAt: '2026-04-27T16:00:00',
      liked: false
    },
    {
      id: 'cp5',
      author: 'Fernanda Reis',
      avatar: '👩‍🎓',
      content: 'Comecei a fazer compostagem em casa e já estou usando o composto nas minhas plantas. A diferença no crescimento é impressionante!',
      likes: 31,
      comments: [
        { id: 'cc5', author: 'Pedro Oliveira', avatar: '🧑‍🔬', content: 'Compostagem é vida! Recomendo demais.', createdAt: '2026-04-26T09:00:00' }
      ],
      createdAt: '2026-04-26T08:00:00',
      liked: false
    }
  ];
}

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentPage, setCurrentPage] = useState<AppPage>('home');
  const [identifiedPlants, setIdentifiedPlants] = useState<IdentifiedPlant[]>(getIdentifiedPlants);
  const [reminders, setReminders] = useState<CareReminder[]>(getReminders);
  const [collections, setCollections] = useState<PlantCollection[]>(getCollections);
  const [communityPosts, setCommunityPosts] = useState<CommunityPost[]>(() => {
    const stored = getCommunityPosts();
    return stored.length > 0 ? stored : getDefaultCommunityPosts();
  });
  const [dailyTip] = useState<DailyTip>(getDailyTip);
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const addIdentifiedPlant = useCallback((plant: IdentifiedPlant) => {
    saveIdentifiedPlant(plant);
    setIdentifiedPlants(prev => [plant, ...prev]);
  }, []);

  const editIdentifiedPlant = useCallback((plant: IdentifiedPlant) => {
    updateIdentifiedPlant(plant);
    setIdentifiedPlants(prev => prev.map(p => p.id === plant.id ? plant : p));
  }, []);

  const deleteIdentifiedPlant = useCallback((id: string) => {
    removeIdentifiedPlant(id);
    setIdentifiedPlants(prev => prev.filter(p => p.id !== id));
  }, []);

  const addReminder = useCallback((reminder: CareReminder) => {
    saveReminder(reminder);
    setReminders(prev => [...prev, reminder]);
  }, []);

  const editReminder = useCallback((reminder: CareReminder) => {
    saveReminder(reminder);
    setReminders(prev => prev.map(r => r.id === reminder.id ? reminder : r));
  }, []);

  const deleteReminder = useCallback((id: string) => {
    removeReminderStorage(id);
    setReminders(prev => prev.filter(r => r.id !== id));
  }, []);

  const markReminderDone = useCallback((id: string) => {
    setReminders(prev => {
      const updated = prev.map(r => {
        if (r.id !== id) return r;
        const now = new Date();
        const next = new Date(now.getTime() + r.frequency * 86400000);
        const updatedReminder = {
          ...r,
          lastDone: now.toISOString(),
          nextDue: next.toISOString()
        };
        saveReminder(updatedReminder);
        return updatedReminder;
      });
      return updated;
    });
  }, []);

  const addCollection = useCallback((collection: PlantCollection) => {
    saveCollection(collection);
    setCollections(prev => [...prev, collection]);
  }, []);

  const editCollection = useCallback((collection: PlantCollection) => {
    saveCollection(collection);
    setCollections(prev => prev.map(c => c.id === collection.id ? collection : c));
  }, []);

  const deleteCollection = useCallback((id: string) => {
    removeCollectionStorage(id);
    setCollections(prev => prev.filter(c => c.id !== id));
  }, []);

  const addCommunityPost = useCallback((post: CommunityPost) => {
    setCommunityPosts(prev => {
      const updated = [post, ...prev];
      saveCommunityPosts(updated);
      return updated;
    });
  }, []);

  const toggleLike = useCallback((postId: string) => {
    setCommunityPosts(prev => {
      const updated = prev.map(p => {
        if (p.id !== postId) return p;
        return { ...p, liked: !p.liked, likes: p.liked ? p.likes - 1 : p.likes + 1 };
      });
      saveCommunityPosts(updated);
      return updated;
    });
  }, []);

  const addComment = useCallback((postId: string, author: string, content: string) => {
    setCommunityPosts(prev => {
      const updated = prev.map(p => {
        if (p.id !== postId) return p;
        return {
          ...p,
          comments: [
            ...p.comments,
            { id: generateId(), author, avatar: '🌱', content, createdAt: new Date().toISOString() }
          ]
        };
      });
      saveCommunityPosts(updated);
      return updated;
    });
  }, []);

  const dueReminders = getDueReminders(reminders);

  return (
    <AppContext.Provider value={{
      currentPage, setCurrentPage,
      identifiedPlants, addIdentifiedPlant, editIdentifiedPlant, deleteIdentifiedPlant,
      reminders, addReminder, editReminder, deleteReminder, markReminderDone,
      collections, addCollection, editCollection, deleteCollection,
      communityPosts, addCommunityPost, toggleLike, addComment,
      dailyTip, dueReminders, isOnline,
    }}>
      {children}
    </AppContext.Provider>
  );
};

export function useApp(): AppState {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
