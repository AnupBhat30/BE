import { ImageGallery } from "@/components/ui/image-gallery";
import { COMP_KHOPCHA_PROFILE_URL, compKhopchaImages } from "@/lib/instagram-gallery";

export default function DemoOne() {
  return (
    <ImageGallery
      images={compKhopchaImages}
      profileUrl={COMP_KHOPCHA_PROFILE_URL}
      title="Comp Khopcha"
      subtitle="Pinned here in a scrapbook grid so the batch page feels lived in."
    />
  );
}
