import { getFirestore } from 'firebase/firestore';

import firebaseApp from '@/config/firebase';

const firestore = firebaseApp ? getFirestore(firebaseApp) : null;

export default firestore;
