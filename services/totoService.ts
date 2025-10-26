
import { Draw, FrequencyData } from '../types';

const TOTO_MIN = 1;
const TOTO_MAX = 49;
const NUMBERS_TO_PICK = 6;

// Generates a single random number between min and max (inclusive)
const getRandomInt = (min: number, max: number): number => {
    return Math.floor(Math.random() * (max - min + 1)) + min;
};

// Generates a single mock TOTO draw
const generateSingleDraw = (): Draw => {
    const numbers = new Set<number>();
    while (numbers.size < NUMBERS_TO_PICK + 1) { // 6 winning + 1 additional
        numbers.add(getRandomInt(TOTO_MIN, TOTO_MAX));
    }
    const allNumbers = Array.from(numbers);
    const additionalNumber = allNumbers.pop()!;
    return {
        winningNumbers: allNumbers,
        additionalNumber,
    };
};


// Generates a specified number of mock historical draws
export const generateMockData = (count: number): Draw[] => {
    return Array.from({ length: count }, generateSingleDraw);
};


// Calculates the frequency of each number from a set of draws
export const calculateFrequency = (draws: Draw[]): FrequencyData[] => {
    const frequencyMap = new Map<number, number>();

    for (let i = TOTO_MIN; i <= TOTO_MAX; i++) {
        frequencyMap.set(i, 0);
    }

    draws.forEach(draw => {
        draw.winningNumbers.forEach(num => {
            frequencyMap.set(num, (frequencyMap.get(num) || 0) + 1);
        });
        frequencyMap.set(draw.additionalNumber, (frequencyMap.get(draw.additionalNumber) || 0) + 1);
    });
    
    return Array.from(frequencyMap.entries()).map(([number, count]) => ({
        number,
        count,
    })).sort((a,b) => a.number - b.number);
};

// Generates 6 unique numbers based on weighted frequencies
export const generateWeightedNumbers = (frequencyData: FrequencyData[]): number[] => {
    const population = frequencyData.map(item => item.number);
    const weights = frequencyData.map(item => item.count);
    
    const results: number[] = [];

    if (population.length === 0) return [];
    
    while (results.length < NUMBERS_TO_PICK && population.length > 0) {
        const totalWeight = weights.reduce((sum, weight) => sum + weight, 0);
        let random = Math.random() * totalWeight;
        let chosenIndex = -1;
        
        for (let i = 0; i < population.length; i++) {
            random -= weights[i];
            if (random < 0) {
                chosenIndex = i;
                break;
            }
        }

        if(chosenIndex === -1){
            // Fallback in case of floating point inaccuracies
            chosenIndex = population.length - 1;
        }

        const chosenNumber = population[chosenIndex];
        results.push(chosenNumber);
        
        // Remove the chosen number and its weight to ensure uniqueness
        population.splice(chosenIndex, 1);
        weights.splice(chosenIndex, 1);
    }
    
    return results.sort((a, b) => a - b);
};
