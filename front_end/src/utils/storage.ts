export function save<T>(
key: string,
value: T
): void {

localStorage.setItem(
key,
JSON.stringify(value)
);
}

export function load<T>(
key: string
): T | null {

const data = localStorage.getItem(key);

if (!data) {
return null;
}

return JSON.parse(data);
}

export function remove(
key: string
): void {

localStorage.removeItem(key);
}
