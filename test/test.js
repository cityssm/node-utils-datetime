/* eslint-disable no-await-in-loop */
/* eslint-disable @typescript-eslint/no-magic-numbers */
/* eslint-disable node-test/no-async-describe */
/* eslint-disable unicorn/no-null, unicorn/numeric-separators-style */
import assert from 'node:assert';
import { describe, it } from 'node:test';
import dateTimeFunctions from '../index.js';
const testInvalidString = 'invalid string';
const testDate = new Date(1970, 2 - 1, 1);
const testDateString = '1970-02-01';
const testDateNumber = 19700201;
const testInvalidDateStrings = [
    '19700101',
    '010101',
    '2024-00-01',
    '2024-13-01',
    '2024-01-00',
    '2024-04-31',
    '2025-02-29',
    '1900-02-29',
    'abcd',
    undefined,
    null,
    0,
    {}
];
const testInvalidDateNumbers = [
    -20230101,
    5,
    20230101.5,
    20240001,
    20241301,
    20240100,
    20240431,
    20250229,
    19000229,
    100000101,
    '010101',
    'abcd',
    undefined,
    null,
    {}
];
const testTimeDate = new Date(1970, 2 - 1, 1, 4, 56);
const testValidTimeStrings = ['04:56', '12:01', '23:59'];
const testTimeString = '04:56';
const testTimePeriodString = '4:56 a.m.';
const testTimeNumber = 456;
const testInvalidTimeStrings = [
    '456',
    'abcd',
    undefined,
    null,
    0,
    {},
    '25:00',
    '12:69'
];
const testInvalidTimeNumbers = [
    -45,
    60,
    1269,
    2299,
    3000,
    'abcd',
    undefined,
    null,
    {}
];
await describe('dateTimeFns', async () => {
    await describe('#isSameDay', async () => {
        await it('Returns true for same day', () => {
            const date1 = new Date(2024, 5, 15, 9);
            const date2 = new Date(2024, 5, 15);
            assert.ok(dateTimeFunctions.isSameDay(date1, date2));
        });
        await it('Returns false for different days', () => {
            const date1 = new Date(2024, 5, 15, 9);
            const date2 = new Date(2024, 5, 16);
            assert.ok(!dateTimeFunctions.isSameDay(date1, date2));
        });
    });
    await describe('#isValidDateString', async () => {
        await it(`Returns true for "${testDateString}"`, () => {
            assert.ok(dateTimeFunctions.isValidDateString(testDateString));
        });
        for (const invalidDateString of testInvalidDateStrings) {
            // eslint-disable-next-line @typescript-eslint/no-base-to-string
            await it(`Returns false for "${invalidDateString?.toString()}"`, () => {
                assert.ok(!dateTimeFunctions.isValidDateString(invalidDateString));
            });
        }
    });
    await describe('#isValidDateInteger', async () => {
        await it(`Returns true for ${testDateNumber}`, () => {
            assert.ok(dateTimeFunctions.isValidDateInteger(testDateNumber));
        });
        for (const testInvalidDateNumber of testInvalidDateNumbers) {
            // eslint-disable-next-line @typescript-eslint/restrict-template-expressions
            await it(`Returns false for "${testInvalidDateNumber}"`, () => {
                assert.ok(!dateTimeFunctions.isValidDateInteger(testInvalidDateNumber));
            });
        }
    });
    for (const [date, value] of [
        ['0000-01-01', 101],
        ['0000-02-29', 229],
        ['2000-02-29', 20000229],
        ['2024-02-29', 20240229],
        ['9999-12-31', 99991231]
    ]) {
        await it(`Accepts both representations of ${date}`, () => {
            assert.ok(dateTimeFunctions.isValidDateString(date));
            assert.ok(dateTimeFunctions.isValidDateInteger(value));
        });
    }
    await describe('#dateToInteger()', async () => {
        await it(`Converts Date to ${testDateNumber}`, () => {
            const evaluatedNumber = dateTimeFunctions.dateToInteger(testDate);
            assert.ok(dateTimeFunctions.isValidDateInteger(evaluatedNumber));
            assert.strictEqual(evaluatedNumber, testDateNumber);
        });
        await it('Converts undefined to undefined', () => {
            assert.strictEqual(
            // eslint-disable-next-line @typescript-eslint/no-confusing-void-expression
            dateTimeFunctions.dateToInteger(undefined), undefined);
        });
    });
    await describe('#dateToString()', async () => {
        await it(`Converts "${testDate.toLocaleString()}" to "${testDateString}"`, () => {
            const evaluatedString = dateTimeFunctions.dateToString(testDate);
            assert.ok(dateTimeFunctions.isValidDateString(evaluatedString));
            assert.strictEqual(evaluatedString, testDateString);
        });
        await it('Converts undefined to ""', () => {
            assert.strictEqual(
            // eslint-disable-next-line unicorn/no-useless-undefined
            dateTimeFunctions.dateToString(undefined), '');
        });
    });
    await describe('#dateIntegerToString()', async () => {
        await it('Rejects April 31 instead of returning May 1', () => {
            assert.strictEqual(dateTimeFunctions.dateIntegerToString(20240431), '');
        });
        await it(`Converts ${testDateNumber} to "${testDateString}"`, () => {
            const evaluatedString = dateTimeFunctions.dateIntegerToString(testDateNumber);
            assert.ok(dateTimeFunctions.isValidDateString(evaluatedString));
            assert.strictEqual(evaluatedString, testDateString);
        });
        await it('Converts null to ""', () => {
            assert.strictEqual(dateTimeFunctions.dateIntegerToString(null), '');
        });
    });
    await describe('#dateIntegerToDate()', async () => {
        await it(`Converts ${testDateNumber} to "${testDate.toLocaleString()}"`, () => {
            const evaluatedDate = dateTimeFunctions.dateIntegerToDate(testDateNumber);
            assert.ok(evaluatedDate);
            assert.strictEqual(evaluatedDate.getTime(), testDate.getTime());
        });
        await it('Converts null to undefined', () => {
            // eslint-disable-next-line @typescript-eslint/no-confusing-void-expression
            assert.strictEqual(dateTimeFunctions.dateIntegerToDate(null), undefined);
        });
        await it('Converts 0 to null', () => {
            assert.strictEqual(dateTimeFunctions.dateIntegerToDate(0), undefined);
        });
    });
    await describe('#dateStringToDate()', async () => {
        await it(`Converts "${testDateString}" to "${testDate.toLocaleString()}"`, () => {
            const evaluatedDate = dateTimeFunctions.dateStringToDate(testDateString);
            assert.ok(evaluatedDate instanceof Date);
            assert.strictEqual(evaluatedDate.getTime(), testDate.getTime());
        });
        await it(`Converts "${testDateString} ${testTimeString}" to "${testTimeDate.toLocaleString()}"`, () => {
            const evaluatedDate = dateTimeFunctions.dateStringToDate(testDateString, testTimeString);
            assert.ok(evaluatedDate instanceof Date);
            assert.strictEqual(evaluatedDate.getTime(), testTimeDate.getTime());
        });
        await it(`Converts "${testInvalidString}" to undefined`, () => {
            assert.strictEqual(dateTimeFunctions.dateStringToDate(testInvalidString), undefined);
        });
    });
    await describe('#dateStringToInteger()', async () => {
        await it('Rejects a non-leap February 29 instead of returning March 1', () => {
            assert.strictEqual(dateTimeFunctions.dateStringToInteger('2025-02-29'), undefined);
        });
        await it(`Converts "${testDateString}" to ${testDateNumber}`, () => {
            const evaluatedNumber = dateTimeFunctions.dateStringToInteger(testDateString);
            assert.ok(dateTimeFunctions.isValidDateInteger(evaluatedNumber));
            assert.strictEqual(evaluatedNumber, testDateNumber);
        });
        await it(`Converts "${testInvalidString}" to undefined`, () => {
            assert.strictEqual(dateTimeFunctions.dateStringToInteger(testInvalidString), undefined);
        });
        await it('Converts undefined to undefined', () => {
            assert.strictEqual(dateTimeFunctions.dateStringToInteger(undefined), undefined);
        });
    });
    await describe('#isValidTimeString', async () => {
        for (const testValidTimeString of testValidTimeStrings) {
            await it(`Returns true for "${testValidTimeString}"`, () => {
                assert.ok(dateTimeFunctions.isValidTimeString(testValidTimeString));
            });
        }
        for (const invalidTimeString of testInvalidTimeStrings) {
            // eslint-disable-next-line @typescript-eslint/restrict-template-expressions
            await it(`Returns false for "${invalidTimeString}"`, () => {
                assert.ok(!dateTimeFunctions.isValidTimeString(invalidTimeString));
            });
        }
    });
    await describe('#isValidTimeInteger', async () => {
        for (const validTimeNumber of [0, 59, 100, testTimeNumber, 2359]) {
            await it(`Returns true for ${validTimeNumber}`, () => {
                assert.ok(dateTimeFunctions.isValidTimeInteger(validTimeNumber));
            });
        }
        for (const testInvalidTimeNumber of testInvalidTimeNumbers) {
            // eslint-disable-next-line @typescript-eslint/restrict-template-expressions
            await it(`Returns false for "${testInvalidTimeNumber}"`, () => {
                assert.ok(!dateTimeFunctions.isValidTimeInteger(testInvalidTimeNumber));
            });
        }
    });
    await describe('#dateToTimeInteger()', async () => {
        await it(`Converts "${testTimeDate.toLocaleString()}" to ${testTimeNumber}`, () => {
            const evaluatedNumber = dateTimeFunctions.dateToTimeInteger(testTimeDate);
            assert.ok(dateTimeFunctions.isValidTimeInteger(evaluatedNumber));
            assert.strictEqual(evaluatedNumber, testTimeNumber);
        });
        await it('Converts undefined to undefined', () => {
            assert.strictEqual(dateTimeFunctions.dateToTimeInteger(undefined), undefined);
        });
    });
    await describe('#dateToTimeString()', async () => {
        await it(`Converts "${testTimeDate.toLocaleString()}" to "${testTimeString}"`, () => {
            const evaluatedString = dateTimeFunctions.dateToTimeString(testTimeDate);
            assert.ok(dateTimeFunctions.isValidTimeString(evaluatedString));
            assert.strictEqual(evaluatedString, testTimeString);
        });
        await it('Converts a midnight Date to "00:00"', () => {
            const midnightDate = new Date('2024-01-01T00:00:00');
            const evaluatedString = dateTimeFunctions.dateToTimeString(midnightDate);
            assert.ok(dateTimeFunctions.isValidTimeString(evaluatedString));
            assert.strictEqual(evaluatedString, '00:00');
        });
        await it('Converts undefined to ""', () => {
            assert.strictEqual(dateTimeFunctions.dateToTimeString(undefined), '');
        });
    });
    await describe('#dateToTimePeriodString()', async () => {
        await it(`Converts "${testTimeDate.toLocaleString()}" to "${testTimePeriodString}"`, () => {
            assert.strictEqual(dateTimeFunctions.dateToTimePeriodString(testTimeDate), testTimePeriodString);
        });
        await it('Converts undefined to ""', () => {
            assert.strictEqual(dateTimeFunctions.dateToTimePeriodString(undefined), '');
        });
    });
    await describe('#timeIntegerToString()', async () => {
        await it(`Converts ${testTimeNumber} to "${testTimeString}"`, () => {
            const evaluatedString = dateTimeFunctions.timeIntegerToString(testTimeNumber);
            assert.ok(dateTimeFunctions.isValidTimeString(evaluatedString));
            assert.strictEqual(evaluatedString, testTimeString);
        });
        await it('Converts 0 to "00:00"', () => {
            assert.strictEqual(dateTimeFunctions.timeIntegerToString(0), '00:00');
        });
        await it('Converts undefined to "00:00"', () => {
            assert.strictEqual(dateTimeFunctions.timeIntegerToString(undefined), '00:00');
        });
    });
    await describe('#timeIntegerToPeriodString()', async () => {
        await it(`Converts ${testTimeNumber} to "${testTimePeriodString}"`, () => {
            assert.strictEqual(dateTimeFunctions.timeIntegerToPeriodString(testTimeNumber), testTimePeriodString);
        });
        await it('Converts 0 to "12:00 a.m."', () => {
            assert.strictEqual(dateTimeFunctions.timeIntegerToPeriodString(0), '12:00 a.m.');
        });
        await it('Converts null to ""', () => {
            assert.strictEqual(dateTimeFunctions.timeIntegerToPeriodString(null), '');
        });
        await it('Converts undefined to ""', () => {
            assert.strictEqual(dateTimeFunctions.timeIntegerToPeriodString(undefined), '');
        });
    });
    await describe('#timeStringToInteger()', async () => {
        await it(`Converts "${testTimeString}" to ${testTimeNumber}`, () => {
            const evaluatedNumber = dateTimeFunctions.timeStringToInteger(testTimeString);
            assert.ok(dateTimeFunctions.isValidTimeInteger(evaluatedNumber));
            assert.strictEqual(evaluatedNumber, testTimeNumber);
        });
        await it(`Converts "${testInvalidString}" to undefined`, () => {
            assert.strictEqual(dateTimeFunctions.timeStringToInteger(testInvalidString), undefined);
        });
    });
});
