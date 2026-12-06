import { fileURLToPath } from 'node:url';
import dataStore from 'data-store';
import enquirer from 'enquirer';

class Input extends enquirer.Input {
    async close() {
        try {
            await super.close();
        } catch (error) {
            // Ctrl+C can close Node's readline before Enquirer pauses it.
            if (!this.state.cancelled || error.code !== 'ERR_USE_AFTER_CLOSE') throw error;
        }
    }
}

export async function ask({ name, message, hint, initial, validate, remember = false }) {
    const history = remember ? {
        autosave: true,
        store: new dataStore.Store({
            path: fileURLToPath(new URL(`../.history/${name}.json`, import.meta.url)),
        }),
    } : undefined;
    const prompt = new Input({ name, message, hint, initial, validate, history });

    try {
        return await prompt.run();
    } catch (error) {
        if (!prompt.state.cancelled) throw error;
        throw new CancelledPrompt();
    }
}

export class CancelledPrompt extends Error {}
