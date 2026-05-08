// lib/structures/HashTable.ts

class HashNode<K, V> {
  key: K;
  value: V;
  next: HashNode<K, V> | null = null;

  constructor(key: K, value: V) {
    this.key = key;
    this.value = value;
  }
}

export class HashTable<K, V> {
  private buckets: (HashNode<K, V> | null)[];
  private size: number;

  constructor(capacity: number = 50) {
    this.buckets = new Array(capacity).fill(null);
    this.size = capacity;
  }

  // Função Hash simples para transformar a chave em índice
  private hash(key: string): number {
    let total = 0;
    for (let i = 0; i < key.length; i++) {
      total += key.charCodeAt(i);
    }
    return total % this.size;
  }

  // Inserir ou Atualizar (Put)
  put(key: K, value: V): void {
    const index = this.hash(String(key));
    const newNode = new HashNode(key, value);

    if (!this.buckets[index]) {
      this.buckets[index] = newNode;
    } else {
      let current = this.buckets[index];
      while (current) {
        if (current.key === key) {
          current.value = value;
          return;
        }
        if (!current.next) break;
        current = current.next;
      }
      current!.next = newNode;
    }
  }

  // Buscar (Get) - É aqui que a mágica do O(1) acontece
  get(key: K): V | null {
    const index = this.hash(String(key));
    let current = this.buckets[index];

    while (current) {
      if (current.key === key) return current.value;
      current = current.next;
    }
    return null;
  }
}