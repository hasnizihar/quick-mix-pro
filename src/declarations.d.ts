declare module '*.jsx' {
  const component: any;
  export default component;
  export * from component;
}

declare module '*.js' {
  const content: any;
  export default content;
  export * from content;
}
