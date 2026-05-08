// lib/structures/Graph.ts

export class Graph {
  // Map onde a chave é o nome do banco e o valor é uma lista de conexões
  private adjacencyList: Map<string, Set<string>>;

  constructor() {
    this.adjacencyList = new Map();
  }

  // Adicionar um novo banco ao ecossistema
  addBank(bankName: string): void {
    if (!this.adjacencyList.has(bankName)) {
      this.adjacencyList.set(bankName, new Set());
    }
  }

  // Criar uma conexão de compartilhamento (Open Finance)
  connect(fromBank: string, toBank: string): void {
    if (!this.adjacencyList.has(fromBank)) this.addBank(fromBank);
    if (!this.adjacencyList.has(toBank)) this.addBank(toBank);
    
    this.adjacencyList.get(fromBank)?.add(toBank);
  }

  // Retorna todos os bancos conectados a um banco específico
  getConnections(bankName: string): string[] {
    const connections = this.adjacencyList.get(bankName);
    return connections ? Array.from(connections) : [];
  }

  // Retorna todos os bancos do sistema para o Dashboard
  getAllBanks(): string[] {
    return Array.from(this.adjacencyList.keys());
  }
}