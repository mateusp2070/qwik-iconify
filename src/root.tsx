import { Iconify } from "./components/Iconify";
import { icons as lucide } from "@iconify-json/lucide";

export default () => {
  return (
    <>
      <head>
        <meta charset="utf-8" />
        <title>Qwik Blank App</title>
      </head>
      <body
        style={{
          width: "100vw",
          height: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexDirection: "column",
          gap: "1rem",
          color: "cyan",
        }}
      >
        <Iconify
          iconSet={lucide}
          iconName="heart"
          size="500px"
          stroke-width="2"
          fill="red"
          stroke="magenta"
        />
        <strong style={{ fontSize: "75px" }}>Qwik Iconify</strong>
        <Iconify
          iconSet={lucide}
          iconName="heart"
          size="500px"
          style={{
            "--icon-stroke-color": "green",
            "--icon-fill-color": "gray",
          }}
        />
        <strong style={{ fontSize: "75px" }}>Qwik Iconify</strong>
        <Iconify iconSet={lucide} iconName="heart" size="500px" />
      </body>
    </>
  );
};
