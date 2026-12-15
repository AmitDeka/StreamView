import { MultiViewProvider } from "@/components/multiview/multiview-context";
import { MultiViewWorkspace } from "@/components/multiview/multiview-workspace";

export const metadata = {
  title: "Multi View — Watch Up to 6 Kick & YouTube Streams",
  description: "Open StreamView Multi View to watch up to 6 Kick and YouTube live streams side-by-side. Free Stage View, Equal Grid, Solo Audio & instant stream swap.",
  keywords: [
    "kick multiview",
    "multi kick stream",
    "Kick multi view workspace",
    "watch Kick and YouTube together",
    "YouTube live multi view",
    "watch multiple Kick streams",
    "Yatra RP multistream",
    "Kick multistream",
    "multi stream Kick and YouTube",
    "dual stream player",
    "Stage View streaming",
  ],
  alternates: {
    canonical: "/multi-view",
  },
  openGraph: {
    title: "Multi View — Watch Up to 6 Kick & YouTube Streams | StreamView",
    description: "Watch up to 6 Kick live streams and YouTube broadcasts simultaneously with Stage View, 1-click Solo Audio, and official embed players.",
    url: "/multi-view",
    type: "website",
  },
};

export default function MultiViewPage() {
  return (
    <MultiViewProvider>
      <MultiViewWorkspace />
    </MultiViewProvider>
  );
}
