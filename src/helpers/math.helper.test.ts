import { describe, expect, test } from 'vitest';
import { add, multiply, subtract } from './math.helper';

describe('add', () => {

    test('should add two positive numbers', () => {
        // Arrange
        const a = 5;
        const b = 3;
        // Act
        const result = add(a, b);
        // Assert
        expect(result).toBe( a + b );
    });

    test('should add a positive and a negative number', () => {
        const a = -5;
        const b = -3;
        // Act
        const result = add(a, b);
        // Assert
        expect(result).toBe( a + b );
    });

});

describe('subtract', () => {

    test('should add two positive numbers', () => {
        const a = 5;
        const b = 3;
        
        const result = subtract(a, b);

        expect(result).toBe( a - b );
    });

    test('should add a positive and a negative number', () => {
        const a = -5;
        const b = -3;
        
        const result = subtract(a, b);

        expect(result).toBe( a - b );
    });

});

describe('multiply', () => {

    test('should multiply two positive numbers', () => {
        const a = 5;
        const b = 3;
        
        const result = multiply(a, b);

        expect(result).toBe( a * b );
    });

    test('should multiply a positive and a negative number', () => {
        const a = -5;
        const b = -3;
        
        const result = multiply(a, b);

        expect(result).toBe( a * b );
    });
});
