// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const fetchJson = async (url: string): Promise<any> => {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP ${res.status}: ${res.statusText}`);
    return res.json();
};
