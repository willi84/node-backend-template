/**
 * 🎯 Creating API backend
 * @version 0.0.1
 * @date 2026-07-19
 * @license MIT
 * @author Robert Willemelis <github.com/willi84>
 */

import { LOG } from '@robert.tools/log';
import { FS } from '@robert.tools/fs';

export const generateAPI = (path: string): boolean => {
    const API_JSON_FILE = 'api.json';
    const INDEX_FILE = 'index.html';
    const PATH = path.indexOf('./') === 0 ? path : `./${path}`;
    const folder = FS.getFolder(PATH).replace(/^\.\/+/, '');
    FS.writeFile(`${PATH}/${API_JSON_FILE}`, '{"version":"3.0.0"}');
    const files = FS.list(PATH).filter(
        (file) => file.indexOf(INDEX_FILE) === -1
    );
    let html = ``;
    for (const file of files) {
        const filePath = `${file.replace(folder, '.')}`;
        html += `<a href="${filePath}">${filePath}</a>\n`;
    }
    FS.writeFile(`${PATH}/${INDEX_FILE}`, html);
    LOG.OK(`API backend generated at: ${path}`);
    return true;
};
