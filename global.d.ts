declare module '*.svg' {
  const content: string;
  export default content;
}
declare namespace NodeJS {
  interface ProcessEnv {
    SERVICE_ID: string;
    TEMPLATE_ID: string;
    PUBLIC_KEY: string;
    USER_ID: string;
    MAILTO: string;
  }
}
