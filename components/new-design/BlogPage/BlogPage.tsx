// app/blog/page.tsx (Next.js 13+ App Router)
import blogImg1 from "@/public/assets/images/raster/blog-1.jpg";
import blogImg2 from "@/public/assets/images/raster/blog-2.jpg";
import blogImg3 from "@/public/assets/images/raster/blog-3.jpg";
import blogImg4 from "@/public/assets/images/raster/blog-4.jpg";

import Image from "next/image";

const posts = [
  {
    id: 1,
    title: "Jak zacząć swoją przygodę z biznesem online?",
    image: blogImg1,
    excerpt:
      "Dowiedz się, jak postawić pierwsze kroki w świecie biznesu online. Proste wskazówki dla początkujących.",
  },
  {
    id: 2,
    title: "5 sposobów na zwiększenie sprzedaży w sklepie internetowym",
    image: blogImg2,
    excerpt:
      "Praktyczne pomysły, które pomogą Ci rozwinąć Twój e-commerce i przyciągnąć więcej klientów.",
  },
  {
    id: 3,
    title: "Dlaczego warto budować markę osobistą?",
    image: blogImg3,
    excerpt:
      "Twoja marka osobista to nie tylko CV, ale też najlepsza wizytówka w biznesie i social media.",
  },
  {
    id: 4,
    title: "Dlaczego warto budować markę osobistą?",
    image: blogImg4,
    excerpt:
      "Second Twoja marka osobista to nie tylko CV, ale też najlepsza wizytówka w biznesie i social media.",
  },
  {
    id: 5,
    title: "Dlaczego warto budować markę osobistą?",
    image: blogImg1,
    excerpt:
      "Second Twoja marka osobista to nie tylko CV, ale też najlepsza wizytówka w biznesie i social media.",
  },
];

export default function BlogPage() {
  const mainPost = posts[0];
  const sidePosts = posts.slice(1);

  return (
    <div className="max-w-6xl mx-auto p-6 mt-6 grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Główny artykuł */}
      <div className="lg:col-span-2 bg-white rounded-sm shadow border border-gray-100 p-6">
        <h1 className="text-2xl font-bold text-gray-800 mb-4">
          {mainPost.title}
        </h1>
        <div className="relative w-full h-64 mb-4">
          <Image
            src={mainPost.image}
            alt={mainPost.title}
            fill
            className="object-cover rounded-sm"
          />
        </div>
        <p className="text-gray-700 leading-relaxed">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Maecenas
          tristique, justo eget maximus mattis, eros lectus facilisis orci, at
          malesuada nunc nunc eget sapien. Integer vehicula, est vel faucibus
          fringilla, mauris mi blandit lorem, ut laoreet massa velit eget arcu.
          Sed nec nisi vel turpis ultrices egestas. Vivamus luctus quam quis
          lorem ultricies, ut euismod felis fermentum.
        </p>
      </div>

      {/* Sidebar */}
      <aside className="space-y-4">
        <h2 className="text-lg font-semibold text-gray-800">Inne posty</h2>
        {sidePosts.map((post) => (
          <div
            key={post.id}
            className="bg-white rounded-sm shadow border border-gray-100 p-4 flex gap-4 hover:shadow-md transition"
          >
            <div className="relative w-24 h-16 flex-shrink-0">
              <Image
                src={post.image}
                alt={post.title}
                fill
                className="object-cover rounded-sm"
              />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-gray-700">
                {post.title}
              </h3>
              <p className="text-xs text-gray-500 line-clamp-2">
                {post.excerpt}
              </p>
            </div>
          </div>
        ))}
      </aside>
    </div>
  );
}
