import type { Meta, StoryObj } from "@storybook/react-vite";
import { DesignButton } from "@menezes-design/ui";
const meta = { title: "Primitives/DesignButton", component: DesignButton, args: { children: "Continuar" } } satisfies Meta<typeof DesignButton>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Primary: Story = { args: { intent: "primary" } };
export const Secondary: Story = { args: { intent: "secondary" } };
export const Disabled: Story = { args: { disabled: true } };

