import GROK_DATASET from './grok-dataset.json';

// Main dataset - Grok dataset (185 examples)
export const TEMP_DATASET = GROK_DATASET;

// Function to get a random example from the dataset
export function getRandomExample(dataset) {
  const randomIndex = Math.floor(Math.random() * dataset.length);
  return dataset[randomIndex];
}
