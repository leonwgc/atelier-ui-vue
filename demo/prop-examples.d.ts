declare module 'virtual:atelier-props/index' {
  interface PropertyExample {
    name: string;
    source: string;
    component: import('vue').Component;
  }
  const groups: Record<string, () => Promise<{ default: PropertyExample[] }>>;
  export default groups;
}
