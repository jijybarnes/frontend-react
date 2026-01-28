import { useState, useEffect } from 'react';
import Cookies from 'js-cookie';

export function usePersistedState<T>(key: string, defaultValue: T) {
    const [state, setState] = useState<T>(() => {
        try {
            const cookieValue = Cookies.get(key);
            if (cookieValue && cookieValue !== "undefined") {
                return JSON.parse(cookieValue);
            }
        } catch (error) {
            console.error(`peut pas lire le cookie ;(  ${key}:`, error);
        }
        return defaultValue;
    });

    useEffect(() => {
        try {
            const valueToStore = JSON.stringify(state);
            Cookies.set(key, valueToStore, { 
                expires: 7, 
                sameSite: 'strict',
                path: '/'
            });
        } catch (error) {
            console.error(`peut pas lire le cookie ;( ${key}:`, error);
        }
    }, [key, state]);

    return [state, setState] as const;
}