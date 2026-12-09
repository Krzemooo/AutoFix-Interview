import { loadSampleData } from './sampleData';

// Today is read once, at app start; screens take their own `today` for status logic.
export const { vehicle, maintenance, visits, tips, costs } = loadSampleData(new Date());
