/// <reference types="vite/client" />
declare module "*.html?raw" {
  const content: string;
  export default content;
}
interface Window {
  trimiteInscrierea?: (d: Record<string, string>) => Promise<boolean>;
}
