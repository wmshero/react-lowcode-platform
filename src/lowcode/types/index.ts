export interface ComponentSchema {
  id: string;
  type: string;
  props: Record<string, any>;
  children?: ComponentSchema[];
}

export interface ComponentMeta {
  displayName: string;
  propsSchema: Record<string, any>;
}

export interface PageSchema {
  id: string;
  components: ComponentSchema[];
}

export type Maybe<T> = T | undefined | null;
