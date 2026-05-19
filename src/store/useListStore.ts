import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { v4 as uuidv4 } from 'uuid';

export interface ListItem {
  id: string;
  name: string;
  quantity: number;
  unit: string;
  category: string;
  price?: number;
  notes?: string;
  completed: boolean;
  completedBy?: string;
  completedAt?: string;
}

export interface List {
  id: string;
  name: string;
  description?: string;
  color: number;
  ownerId: string;
  archived: boolean;
  collaborators: string[];
  items: ListItem[];
  createdAt: string;
}

interface ListState {
  lists: List[];
  addList: (list: Omit<List, 'id' | 'items' | 'archived' | 'createdAt'>) => void;
  addItem: (listId: string, item: Omit<ListItem, 'id' | 'completed'>) => void;
  toggleItem: (listId: string, itemId: string) => void;
  archiveList: (listId: string) => void;
}

export const useListStore = create<ListState>()(
  persist(
    (set) => ({
      lists: [
        {
          id: '1',
          name: 'Churrasco de Domingo',
          description: 'Comida para 10 pessoas',
          color: 1,
          ownerId: '1',
          archived: false,
          collaborators: [],
          createdAt: new Date().toISOString(),
          items: [
            { id: '101', name: 'Picanha', quantity: 2, unit: 'Quilograma', category: 'Carnes', completed: false },
            { id: '102', name: 'Cerveja', quantity: 30, unit: 'Unidade', category: 'Bebidas', completed: true, completedAt: new Date().toISOString() },
          ]
        },
        {
          id: '2',
          name: 'Compras do Mês',
          description: 'Supermercado',
          color: 4,
          ownerId: '1',
          archived: false,
          collaborators: ['maria'],
          createdAt: new Date().toISOString(),
          items: []
        }
      ],
      addList: (list) => set((state) => ({
        lists: [...state.lists, { ...list, id: uuidv4(), items: [], archived: false, createdAt: new Date().toISOString() }]
      })),
      addItem: (listId, item) => set((state) => ({
        lists: state.lists.map(l => l.id === listId ? {
          ...l,
          items: [...l.items, { ...item, id: uuidv4(), completed: false }]
        } : l)
      })),
      toggleItem: (listId, itemId) => set((state) => ({
        lists: state.lists.map(l => l.id === listId ? {
          ...l,
          items: l.items.map(i => i.id === itemId ? { ...i, completed: !i.completed, completedAt: !i.completed ? new Date().toISOString() : undefined } : i)
        } : l)
      })),
      archiveList: (listId) => set((state) => ({
        lists: state.lists.map(l => l.id === listId ? { ...l, archived: !l.archived } : l)
      }))
    }),
    { name: 'list-storage' }
  )
);
