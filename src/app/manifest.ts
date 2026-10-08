import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Eastern Star Missionary Baptist Church · Louisville, KY",
    short_name: "Eastern Star",
    start_url: "/",
    display: "standalone",
    background_color: "#151e42",
    theme_color: "#151e42",
    icons: [{ src: "/icon.png", sizes: "512x512", type: "image/png" }],
  };
}
