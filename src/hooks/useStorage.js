import { useState, useEffect, useCallback } from 'react';

const memoryStore = {};

async function readFile(filename, fallback) {
  if (window.sibiAPI?.readStorage) {
    return window.sibiAPI.readStorage(filename, fallback);
  }
  const key = `sibi_${filename}`;
  const raw = localStorage.getItem(key);
  if (raw) {
    try {
      return JSON.parse(raw);
    } catch {
      return fallback;
    }
  }
  return memoryStore[filename] ?? fallback;
}

async function writeFile(filename, data) {
  if (window.sibiAPI?.writeStorage) {
    return window.sibiAPI.writeStorage(filename, data);
  }
  const key = `sibi_${filename}`;
  localStorage.setItem(key, JSON.stringify(data));
  memoryStore[filename] = data;
  return data;
}

export function useStorage(filename, defaultValue) {
  const [data, setData] = useState(defaultValue);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let active = true;
    readFile(filename, defaultValue).then((result) => {
      if (active) {
        setData(result);
        setLoaded(true);
      }
    });
    return () => { active = false; };
  }, [filename]);

  const save = useCallback(async (newData) => {
    const merged = typeof newData === 'function' ? newData(data) : newData;
    setData(merged);
    await writeFile(filename, merged);
    return merged;
  }, [filename, data]);

  const reload = useCallback(async () => {
    const result = await readFile(filename, defaultValue);
    setData(result);
    return result;
  }, [filename, defaultValue]);

  return { data, save, loaded, reload };
}
