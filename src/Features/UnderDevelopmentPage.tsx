import { assets } from "../assets/assets";

export default function UnderDevelopmentPage() {
  return (
    <div className="flex-grow flex justify-center px-6 mt-5">
      <div className="text-center max-w-2xl">
        <h2 className="text-3xl font-bold text-gray-800 mb-6">
          Our Website Is Under Construction
        </h2>

        <img src={assets.constructionPhoto} alt="Site Construction Photo" />

        <p className="text-lg text-black font-semibold mb-8 mt-5">
          We are preparing a smarter way to plan retirement — using Cost Escape™
          strategies, global cost insights, and practical decision tools. The
          site is fully operational while we refine and strengthen the
          experience.
        </p>
      </div>
    </div>
  );
}
