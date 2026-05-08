import { bootApp } from './App';

const root = document.getElementById('app');
if (!root) throw new Error('Missing #app');
bootApp(root);
