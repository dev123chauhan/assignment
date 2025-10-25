import AboutMeWidget from "./components/AboutMe/AboutMeWidget";
import GalleryWidget from "./components/Gallery/GalleryWidget";
export default function App() {
  return (
    <div className="min-h-screen gradientBg flex">
      <div className="w-1/2 hidden lg:block"></div>
      <div className="w-full lg:w-1/2 p-6 lg:p-12 flex flex-col gap-6">
        <AboutMeWidget />
        <GalleryWidget />
      </div>
    </div>
  )
}
