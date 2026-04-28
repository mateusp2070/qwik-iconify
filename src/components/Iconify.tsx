import { component$, CSSProperties, type Size } from "@builder.io/qwik";
import type { ExtendedIconifyIcon, IconifyJSON } from "@iconify/types";

export interface IconifyProps {
  iconSet: IconifyJSON;
  iconName: string;
  /**
   * @default "1em"
   */
  size?: Size;
  style?:
    | string
    | (CSSProperties & {
        "--icon-fill-color"?: string;
        "--icon-stroke-color"?: string;
      });
  /**
   * @default "var(--icon-fill-color, none)"
   */
  fill?: string;
  /**
   * @default "var(--icon-stroke-color, currentColor)"
   */
  stroke?: string;
  /**
   * @default "1px"
   */
  "stroke-width"?: string | number;
}

export const Iconify = component$<IconifyProps>((props) => {
  const icon = props.iconSet.icons[props.iconName] as ExtendedIconifyIcon;

  if (!icon)
    throw new Error(
      `Icon "${props.iconName}" not found in the provided iconset.`,
    );

  const fill = props.fill || "var(--icon-fill-color, none)";
  const stroke = props.stroke || "var(--icon-stroke-color, currentColor)";
  const strokeWidth = props["stroke-width"] || "1px";

  const html = icon.body
    .replaceAll(/fill=".*?"/g, `fill="${fill}"`)
    .replaceAll(/stroke=".*?"/g, `stroke="${stroke}"`)
    .replaceAll(/stroke-width=".*?"/g, `stroke-width="${strokeWidth}"`);

  return (
    <svg
      viewBox={`0 0 ${icon.width || "24"} ${icon.height || "24"}`}
      height={props.size || "1em"}
      width={props.size || "1em"}
      xmlns="http://www.w3.org/2000/svg"
      style={props.style}
      stroke={stroke}
      fill={fill}
      stroke-width={strokeWidth}
      dangerouslySetInnerHTML={html}
    ></svg>
  );
});
