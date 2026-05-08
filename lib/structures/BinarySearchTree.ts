class TreeNode<T> {
  value: T;
  key: number; // No nosso caso, o Score
  left: TreeNode<T> | null = null;
  right: TreeNode<T> | null = null;

  constructor(key: number, value: T) {
    this.key = key;
    this.value = value;
  }
}

export class BinarySearchTree<T> {
  private root: TreeNode<T> | null = null;

  insert(key: number, value: T): void {
    const newNode = new TreeNode(key, value);
    if (!this.root) {
      this.root = newNode;
    } else {
      this.insertNode(this.root, newNode);
    }
  }

  private insertNode(node: TreeNode<T>, newNode: TreeNode<T>): void {
    if (newNode.key < node.key) {
      if (!node.left) node.left = newNode;
      else this.insertNode(node.left, newNode);
    } else {
      if (!node.right) node.right = newNode;
      else this.insertNode(node.right, newNode);
    }
  }

  // Percurso Em-Ordem para retornar os clientes do menor para o maior Score
  getInOrder(): T[] {
    const result: T[] = [];
    this.inOrderTraverse(this.root, result);
    return result;
  }

  private inOrderTraverse(node: TreeNode<T> | null, result: T[]): void {
    if (node) {
      this.inOrderTraverse(node.left, result);
      result.push(node.value);
      this.inOrderTraverse(node.right, result);
    }
  }
}