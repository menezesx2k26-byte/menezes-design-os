import type { Preview } from "@storybook/react-vite";
import "@menezes-design/tokens/themes.css";
import "@menezes-design/ui/styles.css";
import "@menezes-design/blocks/styles.css";
const preview: Preview = { decorators: [Story => <div data-design-theme="orbit" style={{background:"var(--ds-bg)", color:"var(--ds-fg)", padding:32, minHeight:350}}><Story /></div>] };
export default preview;

