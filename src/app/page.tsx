import { AtlasViewer } from "@/components/atlas";
import { getAtlasData } from "@/lib/services/atlas.service";

export default async function Home() {
  const data = await getAtlasData();
  return <AtlasViewer {...data} />;
}
