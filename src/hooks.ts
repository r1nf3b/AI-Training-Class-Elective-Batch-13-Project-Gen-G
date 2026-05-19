import React from 'react';
import { Medicine, Mutation, Budget, Procurement } from './types';
import { collection, onSnapshot, query, orderBy, limit as fsLimit } from 'firebase/firestore';
import { initFirebase } from './lib/firebase';

export function usePharmaData() {
  const [medicines, setMedicines] = React.useState<Medicine[]>([]);
  const [mutations, setMutations] = React.useState<Mutation[]>([]);
  const [budgets, setBudgets] = React.useState<Budget[]>([]);
  const [procurements, setProcurements] = React.useState<Procurement[]>([]);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    let active = true;
    let unsubscribes: (() => void)[] = [];

    async function setup() {
      const { db } = await initFirebase();
      if (!db) {
        if (active) setLoading(false);
        return;
      }
      if (!active) return;

      const unsubMedicines = onSnapshot(collection(db, 'medicines'), (snapshot) => {
        setMedicines(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Medicine)));
      });

      const unsubMutations = onSnapshot(query(collection(db, 'mutations'), orderBy('timestamp', 'desc'), fsLimit(50)), (snapshot) => {
        setMutations(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Mutation)));
      });

      const unsubBudgets = onSnapshot(collection(db, 'budgets'), (snapshot) => {
        setBudgets(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Budget)));
      });

      const unsubProcurements = onSnapshot(collection(db, 'procurements'), (snapshot) => {
        setProcurements(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Procurement)));
        setLoading(false);
      });

      unsubscribes = [unsubMedicines, unsubMutations, unsubBudgets, unsubProcurements];
    }

    setup();

    return () => {
      active = false;
      unsubscribes.forEach(unsub => unsub());
    };
  }, []);

  return { medicines, mutations, budgets, procurements, loading };
}

export async function getForecasting(medicineName: string, history: any[]) {
  const res = await fetch('/api/forecast', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ medicineName, history })
  });
  return res.json();
}
