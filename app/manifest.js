import { APP_DESCRIPTION, APP_NAME } from "@/lib/config";

export default function manifest() {
  return {
    name: `${APP_NAME} - Multi View Stream Player`,
    short_name: APP_NAME,
    description: APP_DESCRIPTION,
    start_url: "/multi-view",
    scope: "/",
    display: "standalone",
    orientation: "any",
    background_color: "#13111C",
    theme_color: "#13111C",
    categories: ["entertainment", "utilities"],
    icons: [
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
    ],
    shortcuts: [
      {
        name: "Multi View Workspace",
        short_name: "Multi View",
        description: "Open the multi-stream player workspace",
        url: "/multi-view",
        icons: [
          {
            src: "/icon-192.png",
            sizes: "192x192",
            type: "image/png",
          },
        ],
      },
      {
        name: "Discover Live Streams",
        short_name: "Discover",
        description: "Browse live Kick streams and community tags",
        url: "/",
        icons: [
          {
            src: "/icon-192.png",
            sizes: "192x192",
            type: "image/png",
          },
        ],
      },
    ],
  };
}
