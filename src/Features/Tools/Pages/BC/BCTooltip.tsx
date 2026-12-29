import { Icon } from "@iconify/react/dist/iconify.js";
import { Tooltip } from "antd";

export default function BCTooltip({ content }: { content: string }) {
  return (
    <Tooltip title={content} placement="top">
      <Icon
        className="ml-3 text-gray-600 hover:text-gray-900 duration-300"
        icon="mdi:information-outline"
        width={20}
        height={20}
      />
    </Tooltip>
  );
}
