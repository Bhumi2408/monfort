import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import post from "@/data/blog";

export const metadata = {
  title: "Blog | Monfort",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  return (
    <main className="flex-1 bg-[#f7f9f9]">
      <header className="bg-gradient-to-br from-[#0f2431] via-[#142A3D] to-[#173751] px-5 py-14 text-center text-white sm:py-20">
        <h1 className="text-4xl font-bold sm:text-5xl">Blog</h1>
        <div className="mx-auto mt-5 h-[3px] w-16 rounded-full bg-[#67cdd0]" />
      </header>

      <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-16">
        <article className="overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm transition-shadow hover:shadow-lg">
          <Link
            href={post.path}
            className="group grid items-center focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#258F94] md:grid-cols-[1.1fr_1fr]"
          >
            <div className="relative aspect-video overflow-hidden bg-[#142A3D] md:h-full md:min-h-72">
              <Image
                src={post.image}
                alt=""
                fill
                sizes="(max-width: 767px) 100vw, 560px"
                className="object-cover transition-transform duration-500 motion-safe:group-hover:scale-105"
              />
            </div>
            <div className="p-6 sm:p-10">
              <h2 className="text-2xl font-bold leading-snug text-[#142A3D] sm:text-3xl">
                {post.title}
              </h2>
              <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#197277]">
                Read article <ArrowUpRight size={16} aria-hidden="true" />
              </span>
            </div>
          </Link>
        </article>
      </div>
    </main>
  );
}
