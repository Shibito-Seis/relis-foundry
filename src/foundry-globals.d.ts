declare const CONFIG: Record<string, any>;
declare const Hooks: {
  once(name: string, callback: (...args: any[]) => unknown): number;
  on(name: string, callback: (...args: any[]) => unknown): number;
};
declare const foundry: Record<string, any>;
declare const game: Record<string, any>;
declare const ui: Record<string, any>;
declare function fromUuid(uuid: string): Promise<any>;

declare class Actor {
  flags: Record<string, any>;
  static implementation: {
    create(
      data: Record<string, unknown>,
      options?: Record<string, unknown>,
    ): Promise<Actor>;
  };
  name: string;
  type: string;
  system: any;
  items: any;
  effects: any;
  uuid: string;
  isOwner: boolean;
  sheet: { render(force?: boolean): unknown };
  update(data: Record<string, unknown>): Promise<Actor>;
  createEmbeddedDocuments(
    documentName: string,
    data: Record<string, unknown>[],
    options?: Record<string, unknown>,
  ): Promise<any[]>;
  updateEmbeddedDocuments(
    documentName: string,
    data: Record<string, unknown>[],
    options?: Record<string, unknown>,
  ): Promise<any[]>;
  deleteEmbeddedDocuments(
    documentName: string,
    ids: string[],
    options?: Record<string, unknown>,
  ): Promise<any[]>;
  delete(options?: Record<string, unknown>): Promise<Actor>;
}

declare class ActiveEffect {
  id: string;
  name: string;
  type: string;
  img: string;
  origin: string;
  duration: any;
  system: any;
  update(data: Record<string, unknown>): Promise<ActiveEffect>;
}

declare class Item {
  static implementation: {
    create(data: Record<string, unknown>): Promise<Item>;
  };
  id: string;
  name: string;
  img: string;
  type: string;
  system: any;
  parent: Actor | null;
  documentName: string;
  pack: string | null;
  flags?: Record<string, any>;
  sheet: { render(force?: boolean): unknown };
  uuid: string;
  isOwner: boolean;
  prepareDerivedData(): void;
  toObject(source?: boolean): Record<string, any>;
  updateSource(data: Record<string, unknown>): void;
  update(
    data: Record<string, unknown>,
    options?: Record<string, unknown>,
  ): Promise<Item>;
}

declare class Roll {
  constructor(formula: string, data?: Record<string, number>);
  total: number | null;
  dice: Array<{ total: number | null }>;
  evaluate(): Promise<Roll>;
}

declare const ChatMessage: {
  implementation: { create(data: Record<string, unknown>): Promise<unknown> };
  getSpeaker(data: Record<string, unknown>): Record<string, unknown>;
};
