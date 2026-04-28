import { component$ } from "@builder.io/qwik";
import type { ExtendedIconifyIcon, IconifyJSON } from "@iconify/types";

export interface IconifyProps {
  iconSet: IconifyJSON;
  iconName: string;
}

export const Iconify = component$<IconifyProps>(
  ({ iconSet: iconset, iconName }) => {
    const icon = iconset.icons[iconName] as ExtendedIconifyIcon;

    if (!icon)
      throw new Error(`Icon "${iconName}" not found in the provided iconset.`);

    return (
      <svg
        viewBox={`0 0 ${icon.width || "24"} ${icon.height || "24"}`}
        height="1em"
        width="1em"
        xmlns="http://www.w3.org/2000/svg"
        dangerouslySetInnerHTML={icon.body}
      ></svg>
    );
  },
);
