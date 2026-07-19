/**
 * 🧪 Testing API backend
 * @module backend/_shared/FS
 * @version 0.0.1
 * @date 2026-09-18
 * @license MIT
 * @author Robert Willemelis <github.com/willi84>
 */

import { FS } from '@robert.tools/fs';
import { generateAPI } from './index';
import mock from 'mock-fs';

const _ = (obj: any) => JSON.stringify(obj);

describe('with mock-fs', () => {
    beforeEach(() => {
        mock.restore();
        mock({});
    });
    afterEach(() => {
        mock.restore();
        jest.clearAllMocks();
        // readline.cursorTo(process.stdout, 0);
    });
    describe('generateAPI()', () => {
        const FN = generateAPI;
        const TARGET_PATH = 'dist';
        const TARGET_FILE = 'dist/index.html';
        const JSON_FILE = 'api.json';
        const TARGET_JSON = `dist/${JSON_FILE}`;
        const RESULT_INDEX = `<a href="./${JSON_FILE}">./${JSON_FILE}</a>\n`;
        let oVersion = '2.0.0';
        let version = '3.0.0';
        it('should generated the index file', () => {
            mock({});
            expect(FS.exists(TARGET_FILE)).toEqual(false);
            expect(FN(TARGET_PATH)).toEqual(true);
            expect(FS.exists(TARGET_FILE)).toEqual(true);
            expect(FS.readFile(TARGET_FILE)).toEqual(RESULT_INDEX);
            expect(FS.readFile(TARGET_JSON)).toEqual(_({ version }));
        });
        it('should overwrite the index file', () => {
            mock({
                dist: {
                    'api.json': '{"version":"2.0.0"}',
                    'index.html': 'Old Hello World',
                },
            });
            expect(FS.exists(TARGET_FILE)).toEqual(true);
            expect(FS.readFile(TARGET_FILE)).toEqual('Old Hello World');
            expect(FS.readFile(TARGET_JSON)).toEqual(_({ version: oVersion }));
            expect(FN(TARGET_PATH)).toEqual(true);
            expect(FS.exists(TARGET_FILE)).toEqual(true);
            expect(FS.readFile(TARGET_FILE)).toEqual(RESULT_INDEX);
            expect(FS.readFile(TARGET_JSON)).toEqual(_({ version }));
        });
    });
});
